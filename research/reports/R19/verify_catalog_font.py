"""R19 independent parser and font inventory. Read pinned public files; no client execution."""
import hashlib, io, json, os, sys, urllib.request, importlib.metadata
from pathlib import Path
from fluent.syntax import FluentParser, ast
from fontTools.ttLib import TTCollection
import zstandard

PINS = {
    "Serein": ("ViceVerse-cz/Serein", "6d1fa13f776545492a0250ca3973c54890d8a286", "9a224e149b5377d0c059794eda0b8748f5831119", "c80d266150eb1c794448680c301d239ccc4a1cd1"),
    "NuSerein": ("MCShotty/NuSerein", "d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3", "2167998b2a3b3fdfb4a4437990baaf557c5bb8e0", "2587f23a18ae7f77100a0ce76ead821846f500e7"),
    "dsrp": ("projecthorizon993/dsrp", "f5a8dfec0dfbfd345ad94dac980251783d90ac61", "5687f0b8b7f7bde9f4e761abffc5b35d1309e27f", "e9d7382ada07431cd9692e63f898f6d476a666f6"),
}
def get(repo, sha, path, expected, limit=20_000_000):
    url = f"https://raw.githubusercontent.com/{repo}/{sha}/{path}"
    with urllib.request.urlopen(url, timeout=60) as f:
        b = f.read(limit + 1)
    if len(b)>limit: raise ValueError("size limit")
    blob = hashlib.sha1(f"blob {len(b)}\0".encode() + b).hexdigest()
    if blob != expected: raise ValueError(f"blob mismatch: {path}: {blob}")
    return b

def walk(x):
    if isinstance(x, list):
        for y in x: yield from walk(y)
    elif isinstance(x, ast.BaseNode):
        yield x
        for k,v in vars(x).items():
            if k != "span": yield from walk(v)

def signature(x):
    return {
        "vars": sorted({y.id.name for y in walk(x) if isinstance(y, ast.VariableReference)}),
        "attributes": sorted(y.id.name for y in x.attributes),
        "references": sorted({("-" if isinstance(y, ast.TermReference) else "")+y.id.name+("."+y.attribute.name if y.attribute else "") for y in walk(x) if isinstance(y,(ast.MessageReference,ast.TermReference))}),
    }

def parse(b):
    resource=FluentParser(with_spans=True).parse(b.decode("utf-8"))
    out, junk, dup = {}, [], []
    for x in resource.body:
        if isinstance(x, ast.Junk):
            junk.append({"start":x.span.start,"end":x.span.end,"annotations":[a.code for a in x.annotations]})
        elif isinstance(x,(ast.Message,ast.Term)):
            k=("-" if isinstance(x,ast.Term) else "")+x.id.name
            if k in out: dup.append(k)
            out[k]=signature(x)
    return out,junk,dup

def main():
    dest=Path(sys.argv[1]); dest.mkdir(parents=True,exist_ok=True)
    result={"run":os.getenv("GITHUB_RUN_ID"),"attempt":os.getenv("GITHUB_RUN_ATTEMPT"),"docs_sha":os.getenv("GITHUB_SHA"),"packages":{p:importlib.metadata.version(p) for p in ("fluent.syntax","fonttools","zstandard")},"catalogs":{},"errors":[]}
    for name,(repo,sha,eh,jh) in PINS.items():
        try:
            en,ej,ed=parse(get(repo,sha,"crates/ui/locales/en-US/main.ftl",eh))
            ja,jj,jd=parse(get(repo,sha,"crates/ui/locales/ja/main.ftl",jh))
            common=set(en)&set(ja)
            diff={k:{f:[en[k][f],ja[k][f]] for f in en[k] if en[k][f]!=ja[k][f]} for k in sorted(common) if en[k]!=ja[k]}
            result["catalogs"][name]={"sha":sha,"en_blob":eh,"ja_blob":jh,"en":len(en),"ja":len(ja),"common":len(common),"missing":sorted(set(en)-set(ja)),"extra":sorted(set(ja)-set(en)),"junk_en":ej,"junk_ja":jj,"duplicates_en":ed,"duplicates_ja":jd,"signature_differences":diff}
            if ej or jj or ed or jd: result["errors"].append(name+": parser junk/duplicate")
        except Exception as e: result["errors"].append(name+": "+repr(e))
    try:
        repo,sha,_,_=PINS["Serein"]
        compressed=get(repo,sha,"assets/fonts/NotoSansCJK-Regular.ttc.zst","cce09b1f79423c810522fdebe6ad9dcac70d438e")
        with zstandard.ZstdDecompressor().stream_reader(io.BytesIO(compressed)) as reader:
            data=reader.read(19_484_785)
        if len(data)!=19_484_784: raise ValueError("decoded size mismatch")
        collection=TTCollection(io.BytesIO(data),lazy=True)
        faces=[]
        for i,font in enumerate(collection.fonts):
            cmap=font.getBestCmap()
            faces.append({"index":i,"family":font["name"].getDebugName(1),"subfamily":font["name"].getDebugName(2),"postscript":font["name"].getDebugName(6),"cmap_count":len(cmap),"tables":sorted(font.keys()),"coverage":{f"U+{cp:04X}":cp in cmap for cp in [0x3042,0x30A2,0x65E5,0x672C,0x8A9E,0x3099,0xFF76,0xFF9E,0x3001,0xFF21,0x20BB7,0x1F363]}})
        result["font"]={"blob":"cce09b1f79423c810522fdebe6ad9dcac70d438e","compressed_bytes":len(compressed),"decoded_bytes":len(data),"decoded_sha256":hashlib.sha256(data).hexdigest(),"faces":faces}
        collection.close()
    except Exception as e: result["errors"].append("font: "+repr(e))
    (dest/"result.json").write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"catalogs":{n:{k:v[k] for k in ("en","ja","common")} for n,v in result["catalogs"].items()},"font_faces":len(result.get("font",{}).get("faces",[])),"errors":result["errors"]},ensure_ascii=False))
    return bool(result["errors"])
if __name__=="__main__":
    sys.exit(main())
