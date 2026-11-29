#!/usr/bin/env python3
"""Read-only lexical inventory of pinned public Rust repositories (never execute source)."""
import argparse
import collections
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

PINS = {
    "Serein": ("ViceVerse-cz/Serein", "6d1fa13f776545492a0250ca3973c54890d8a286"),
    "NuSerein": ("MCShotty/NuSerein", "d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3"),
    "Nivra": ("vitorhubdev/Nivra", "53f89bf4f7e2a64f3d57093ab505716ac163ae37"),
    "dsrp": ("projecthorizon993/dsrp", "f5a8dfec0dfbfd345ad94dac980251783d90ac61"),
    "YapFast": ("yapfast/yapfast", "cfa11e7cad4849dd4b29307ef862ac4216deb6c7"),
}
# Deliberately broad lexical candidates; comments/tests/macros may be included.
PATTERNS = {
    "translate_literal_id": re.compile(r'\b(?:translate|translate_args|translate_count|try_translate_args|translate_if_key)\s*\(\s*"([A-Za-z][A-Za-z0-9_-]*)"'),
    "translation_api": re.compile(r'\b(?:translate|translate_args|translate_count|try_translate_args|translate_if_key|tr|tr_ui|tr_ctx|tr_str)\s*(?:!?\s*)\('),
    "hardcoded_ui_candidate": re.compile(r'\b(?:label|button|heading|checkbox|small_button|on_hover_text|hint_text|placeholder|tooltip|text|Text|Label|Button|RichText|text_input|text_editor)\s*(?:::new\s*)?\(\s*"([^"\n]{1,160})"'),
    "normalization": re.compile(r'\b(?:unicode_normalization|UnicodeNormalization|nfc|nfkc|nfd|nfkd|case_fold|casefold|to_lowercase|to_ascii_lowercase)\b'),
    "grapheme": re.compile(r'\b(?:UnicodeSegmentation|graphemes|grapheme_indices|unicode_segmentation|grapheme_clusters)\b'),
    "local_search": re.compile(r'\b(?:fts[345]?|tantivy|meilisearch|search_index|local_search|full_text_search|fulltext|search_local|history_search|search_history|search_messages|search_query|normalized_query|query_history)\b', re.I),
    "ime": re.compile(r'\b(?:ImeEvent|Ime::(?:Enabled|Disabled|Preedit|Commit)|set_ime_allowed|set_ime_cursor_area|composer_ime|ime_active|ime_enter|preedit|ime_this_frame)\b'),
    "font": re.compile(r'\b(?:FontData|FontDefinitions|fontdb|cosmic_text|glyph_atlas|system_fonts|font_fallback|fontconfig|NotoSansCJK|load_font|font_system)\b'),
    "accessibility": re.compile(r'\b(?:accesskit|AccessKit|accessibility|screen_reader|screenreader)\b', re.I),
}
EXCLUDED = {"vendor", "third_party", "third-party", "target", "node_modules"}
def git(repo_dir, *args, data=None):
    return subprocess.run(["git", "-C", str(repo_dir), *args], input=data, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, check=True).stdout

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--client", choices=PINS, required=True)
    p.add_argument("--repo-dir", type=Path, required=True)
    p.add_argument("--out", type=Path, required=True)
    a = p.parse_args()
    name, pin = PINS[a.client]
    if git(a.repo_dir, "rev-parse", pin).decode().strip() != pin:
        raise SystemExit("pin mismatch")
    a.out.mkdir(parents=True, exist_ok=True)
    tree = []
    for line in git(a.repo_dir, "ls-tree", "-rz", "--full-tree", pin).split(b"\0"):
        if not line:
            continue
        meta, path = line.split(b"\t", 1)
        mode, typ, sha = meta.decode().split()
        path = os.fsdecode(path)
        if typ == "blob":
            tree.append((path, sha, mode))
    locale = [p for p,s,m in tree if re.search(r"(?:^|/)(?:locales?|i18n|l10n|translations?|ja(?:-JP|_JP)?)(?:/|\.|$)|\.(?:ftl|po|mo|arb)$", p, re.I)]
    rust_all = [(p,s,m) for p,s,m in tree if p.endswith(".rs")]
    rust = [(p,s,m) for p,s,m in rust_all if not (set(p.split("/")) & EXCLUDED) and m != "120000"]
    by_sha = {}
    wanted = sorted({s for p,s,m in rust})
    raw = git(a.repo_dir, "cat-file", "--batch", data=("\n".join(wanted)+"\n").encode())
    cursor = 0
    for expected in wanted:
        stop = raw.index(b"\n", cursor)
        sha, typ, size = raw[cursor:stop].decode().split()
        n = int(size)
        body = raw[stop+1:stop+1+n]
        cursor = stop+1+n+1
        if sha != expected or typ != "blob" or hashlib.sha1(b"blob "+str(n).encode()+b"\0"+body).hexdigest() != expected:
            raise SystemExit("blob mismatch: "+expected)
        by_sha[sha] = body
    if cursor != len(raw):
        raise SystemExit("batch size mismatch")
    counts = collections.Counter()
    paths = collections.defaultdict(set)
    ids = set()
    all_hits = []
    decode_errors = []
    loc_catalogs = {}
    for lang in ("en-US", "ja"):
        suffix = f"crates/ui/locales/{lang}/main.ftl"
        matches = [s for p,s,m in tree if p == suffix]
        if matches:
            data = git(a.repo_dir, "cat-file", "blob", matches[0])
            loc_catalogs[lang] = set(re.findall(r"^([A-Za-z][A-Za-z0-9_-]*)\s*=", data.decode("utf-8"), re.M))
    with (a.out/"rust-inventory.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f); w.writerow(["path", "blob", "mode", "included"])
        selected = {(p,s) for p,s,m in rust}
        w.writerows((p,s,m,(p,s) in selected) for p,s,m in rust_all)
    for path,sha,mode in rust:
        try:
            source = by_sha[sha].decode("utf-8")
        except UnicodeDecodeError:
            decode_errors.append(path)
            continue
        # Match multiline calls; compute line numbers without repeatedly scanning full file.
        import bisect
        starts = [0] + [m.end() for m in re.finditer("\n", source)]
        lines = source.splitlines()
        for category, rx in PATTERNS.items():
            for hit in rx.finditer(source):
                line = bisect.bisect_right(starts, hit.start())
                value = hit.group(1) if hit.lastindex else hit.group(0)
                counts[category] += 1
                paths[category].add(path)
                if category == "translate_literal_id":
                    ids.add(value)
                excerpt = lines[line-1].strip()[:220] if line <= len(lines) else ""
                all_hits.append((category,path,sha,line,value,excerpt))
    with (a.out/"lexical-candidates.csv").open("w", encoding="utf-8", newline="") as f:
        w=csv.writer(f);w.writerow(["category","path","blob","line","match","excerpt"]);w.writerows(all_hits)
    summary = {
        "client": a.client, "repository": name, "source_pin": pin, "docs_sha": os.environ.get("GITHUB_SHA"),
        "run_id": os.environ.get("GITHUB_RUN_ID"), "tree_blobs": len(tree), "rust_all": len(rust_all),
        "rust_scanned": len(rust), "rust_excluded": len(rust_all)-len(rust), "unique_rust_blobs_verified": len(wanted),
        "decode_errors": decode_errors, "locale_path_candidates": locale,
        "category_hits": dict(counts), "category_file_counts": {k:len(v) for k,v in paths.items()},
        "literal_ids": len(ids), "literal_ids_missing_en": sorted(ids-loc_catalogs["en-US"]) if "en-US" in loc_catalogs else None,
        "literal_ids_missing_ja": sorted(ids-loc_catalogs["ja"]) if "ja" in loc_catalogs else None,
        "normalization_non_lowercase": [list(h[:5]) for h in all_hits if h[0]=="normalization" and h[4] not in {"to_lowercase","to_ascii_lowercase"}],
        "normalization_files": sorted(paths["normalization"]),
        "local_search_files": sorted(paths["local_search"]),
        "scope": "lexical candidate census, not Rust AST, not call-graph or runtime semantics; first-party Rust excludes vendor/third_party/third-party/target/node_modules and symlinks; matches can be comments, tests, non-UI text, or non-translation same-named calls",
    }
    (a.out/"summary.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(summary,ensure_ascii=False,indent=2))
    if decode_errors:
        raise SystemExit("UTF-8 decode errors: "+str(decode_errors))
if __name__ == "__main__":
    main()
