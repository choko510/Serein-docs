#!/usr/bin/env python3
"""Additional client-core boundary audit; independent of the R07-B broad candidate.
No changes to upstream, and no claim of product-wide parity."""
import importlib.util, os, pathlib, sys
sys.dont_write_bytecode=True
spec=importlib.util.spec_from_file_location("focused",pathlib.Path(__file__).with_name("focused.py"))
f=importlib.util.module_from_spec(spec);spec.loader.exec_module(f)
v=f.v
TEST="resident::tests::lru_and_aggregate_row_budget_evict_whole_windows"
P="crates/client-core/src/resident.rs"
def main():
    os.environ["RUST_BACKTRACE"]="1";os.environ["CARGO_TARGET_DIR"]=str(v.ROOT/"core-target")
    v.clone();stack=v.make_stack();a=v.replay(stack,v.B,v.A);h=v.replay(a,v.A,v.H)
    v.checkout(v.H)
    good=f.checked("core-baseline",["cargo","test","--locked","-p","client-core","--lib"],0,["test result: ok"])
    v.checkout(h[-1])
    good=f.checked("core-off",["cargo","test","--locked","-p","client-core","--lib"],0,["test result: ok"]) and good
    cmd=["cargo","test","--locked","-p","client-core","-p","session-cache","--features","session-cache/r07-low-cache","--lib",TEST,"--","--exact"]
    # Confirm the static hypothesis; unexpected success/failure is not accepted.
    good=f.checked("core-existing-capacity-fixture-reproduction",cmd,101,["test "+TEST+" ... FAILED","left: 450","right: 500","stack backtrace:"]) and good
    # Separately evaluate a minimal fixture correction without changing core behavior.
    v.replace(P,'''			for channel in 1..=3 {
				load(&mut state, channel);
				state
					.timeline
					.seed_cache(
						(1..=500)''','''			let cap = session_cache::MAX_MESSAGES;
			let full_windows = MAX_ROWS / cap;
			for channel in 1..=(full_windows + 1) as u64 {
				load(&mut state, channel);
				state
					.timeline
					.seed_cache(
						(1..=cap as u64)''')
    v.replace(P,'''assert_eq!(state.timeline.row_count(), 500);
			assert_eq!(state.resident_window_count(), 1);
			assert_eq!(state.resident_history_rows(), 1000);''','''assert_eq!(state.timeline.row_count(), cap);
			assert_eq!(state.resident_window_count(), full_windows - 1);
			assert_eq!(state.resident_history_rows(), full_windows * cap);''')
    fixture=v.commit("R07 additional core aggregate-cap fixture only")
    for mode,args in [("off",["cargo","test","--locked","-p","client-core","--lib"]),("on",["cargo","test","--locked","-p","client-core","-p","session-cache","--features","session-cache/r07-low-cache","--lib"])]:
        good=f.checked("core-fixture-adjusted-"+mode,args,0,["test "+TEST+" ... ok","test result: ok"]) and good
    v.record(gate="core-scope",status="PASS" if good else "FAIL",candidate=h[-1],fixture_candidate=fixture,scope="Linux current H only; not incorporated into broad stack")
    v.checkout(v.H);assert not v.get("status","--porcelain")
    if not good:raise RuntimeError("core boundary probe did not pass")
if __name__=="__main__":
    try:main()
    except Exception as e:v.record(gate="core-execution",status="FAIL",reason=str(e));sys.exit(1)
    v.record(gate="core-execution",status="PASS")
