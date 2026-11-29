"""Offline X11 preview sampling, advisory only, not a common R08 fixture.
One independent profile/display per trial, no live account. Helpers excluded from client tree.
"""
import argparse, hashlib, json, os, platform, statistics, subprocess, time
from pathlib import Path
import psutil
from PIL import Image

def cmd(args,env,timeout=5):
    return subprocess.check_output(args,env=env,text=True,stderr=subprocess.DEVNULL,timeout=timeout).strip()

def snapshot(root):
    rows=[]; missing=0
    try: processes=[root]+root.children(recursive=True)
    except psutil.Error: return {'rows':[], 'missing':1,'rss':None,'pss':None,'uss':None}
    for p in processes:
        try:
            ident=(p.pid,p.create_time()); m=p.memory_full_info(); c=p.cpu_times()
            rows.append(dict(pid=ident[0],created=ident[1],rss=m.rss,pss=getattr(m,'pss',None),uss=getattr(m,'uss',None),cpu_seconds=c.user+c.system,threads=p.num_threads()))
        except psutil.Error: missing+=1
    return dict(rows=rows,missing=missing,**{k:sum(r[k] for r in rows) if rows and not missing and all(r[k] is not None for r in rows) else None for k in ('rss','pss','uss')})

def stop(p):
    if p is None:return
    if p.poll() is None:
        p.terminate()
        try:p.wait(5)
        except subprocess.TimeoutExpired:p.kill();p.wait(5)

def trial(args,d):
    d.mkdir(); home=d/'home'; home.mkdir(); runtime=d/'runtime'; runtime.mkdir(mode=0o700)
    env=dict(os.environ, HOME=str(home), XDG_CONFIG_HOME=str(home/'config'), XDG_CACHE_HOME=str(home/'cache'), XDG_DATA_HOME=str(home/'data'), XDG_RUNTIME_DIR=str(runtime), LIBGL_ALWAYS_SOFTWARE='1', WGPU_BACKEND='vulkan', LANG='C.UTF-8', GDK_BACKEND='x11', WINIT_UNIX_BACKEND='x11')
    env.pop('WAYLAND_DISPLAY',None); env.pop('DBUS_SESSION_BUS_ADDRESS',None)
    x=wm=app=bus=None; samples=[]; seen={}; result=dict(status='failed',functional_status='unverified',gpu='software request; actual backend unverified',teardown='not_run')
    with (d/'display.log').open('wb') as xlog,(d/'app.log').open('wb') as log:
        try:
            # X server allocates unused display number; no TCP listening.
            with (d/'display-number').open('wb') as fd:
                x=subprocess.Popen(['Xvfb','-displayfd',str(fd.fileno()),'-screen','0','1120x760x24','-nolisten','tcp','-ac'],pass_fds=(fd.fileno(),),stdout=xlog,stderr=xlog,env=env)
                until=time.monotonic()+15
                while not (d/'display-number').stat().st_size and x.poll() is None and time.monotonic()<until:time.sleep(.1)
            env['DISPLAY']=':'+ (d/'display-number').read_text().strip()
            # No host session bus or audio device access. Private bus socket in runtime.
            bus=subprocess.Popen(['dbus-daemon','--session','--nofork','--address=unix:path='+str(runtime/'bus')],env=env,stdout=xlog,stderr=xlog)
            env['DBUS_SESSION_BUS_ADDRESS']='unix:path='+str(runtime/'bus')
            wm=subprocess.Popen(['openbox'],env=env,stdout=xlog,stderr=xlog)
            time.sleep(1)
            flags=['--preview','--renderer','software','--data-dir',str(home/'preview')] if args.client=='YapFast' else ['--demo']
            start=time.monotonic()
            app=subprocess.Popen([str(args.binary),*flags],env=env,stdout=log,stderr=log)
            root=psutil.Process(app.pid); wid=None; deadline=start+60
            while time.monotonic()<deadline and app.poll() is None:
                try:
                    found=cmd(['xdotool','search','--onlyvisible','--pid',str(app.pid)],env).splitlines()
                    if found:wid=found[-1];break
                except (subprocess.CalledProcessError,subprocess.TimeoutExpired): pass
                time.sleep(.25)
            if not wid:raise RuntimeError('no visible client window')
            result['window_first_seen_s']=time.monotonic()-start
            result['window_geometry']=cmd(['xdotool','getwindowgeometry','--shell',wid],env)
            # Window existence and pixels are only mechanical assertions.
            warm=time.monotonic()+15
            while time.monotonic()<warm:
                if app.poll() is not None:raise RuntimeError('client exited during warmup')
                time.sleep(.25)
            until=time.monotonic()+20
            while time.monotonic()<until:
                if app.poll() is not None:raise RuntimeError('client exited during sample')
                s=snapshot(root);s['monotonic_s']=time.monotonic()-start;samples.append(s)
                for row in s['rows']:seen[(row['pid'],row['created'])]=True
                time.sleep(.25)
            shot=d/'window.png'
            subprocess.run(['import','-window',wid,str(shot)],env=env,check=True,timeout=15,stderr=xlog)
            with Image.open(shot) as im:
                result['image_size']=im.size; extrema=im.convert('RGB').getextrema()
                if not any(lo<hi for lo,hi in extrema):raise RuntimeError('uniform window image')
            result['screenshot_sha256']=hashlib.sha256(shot.read_bytes()).hexdigest()
            result['status']='advisory_window_sampled'
            result['functional_status']='visible_nonuniform_window_only; semantic content unverified'
            try:
                subprocess.run(['wmctrl','-ic',hex(int(wid))],env=env,timeout=5,check=True)
                app.wait(10);result['teardown']='window_close_exit_'+str(app.returncode)
            except (subprocess.SubprocessError,ValueError):result['teardown']='forced_cleanup_required'
        except Exception as e:result['error']=repr(e)
        finally:
            stop(app)
            for pid,created in seen:
                try:
                    p=psutil.Process(pid)
                    if p.create_time()==created and p.is_running():p.kill()
                except psutil.Error:pass
            stop(wm);stop(bus);stop(x)
    result['samples']=samples
    result['sample_count']=len(samples)
    for k in ('rss','pss','uss'):
        values=[s[k] for s in samples if s[k] is not None]
        result[k+'_peak']=max(values) if values else None
        result[k+'_steady']=statistics.median(values) if values else None
    # Only same identity deltas between adjacent snapshots; final exits not accounted.
    cpu=0.0; elapsed=0.0
    for a,b in zip(samples,samples[1:]):
        prev={(p['pid'],p['created']):p['cpu_seconds'] for p in a['rows']}
        cur={(p['pid'],p['created']):p['cpu_seconds'] for p in b['rows']}
        cpu+=sum(max(0,cur[k]-prev[k]) for k in prev.keys()&cur.keys());elapsed+=b['monotonic_s']-a['monotonic_s']
    result['sampled_cpu_one_core_pct']=100*cpu/elapsed if elapsed else None
    result['process_tree_complete']=False;result['final_cpu_complete']=False
    (d/'samples.json').write_text(json.dumps(result))
    # No profile files in uploaded artifact.
    import shutil
    shutil.rmtree(home,ignore_errors=True);shutil.rmtree(runtime,ignore_errors=True)
    return {k:v for k,v in result.items() if k!='samples'}

def main():
    p=argparse.ArgumentParser();p.add_argument('--client',required=True);p.add_argument('--binary',required=True,type=Path);p.add_argument('--out',required=True,type=Path);p.add_argument('--runs',type=int,default=5);a=p.parse_args()
    if a.runs<5:raise ValueError('five minimum')
    a.binary=a.binary.resolve();a.out=a.out.resolve();a.out.mkdir(parents=True)
    rows=[trial(a,a.out/str(i+1)) for i in range(a.runs)]
    summary=dict(scope='offline visible preview, 15s warm/20s sample, not R08 S03; fixture differs by client',client=a.client,binary_sha256=hashlib.sha256(a.binary.read_bytes()).hexdigest(),platform=platform.platform(),python=platform.python_version(),psutil=psutil.__version__,pillow=Image.__version__,rows=rows)
    (a.out/'summary.json').write_text(json.dumps(summary,indent=2))
    if any(r['status']!='advisory_window_sampled' for r in rows):raise SystemExit(1)
if __name__=='__main__':main()
