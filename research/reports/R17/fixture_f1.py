"""R17 neutral synthetic fixture assets; no live API, account or client adapter."""
import argparse, hashlib, json, math, os, platform, struct, subprocess, sys, wave
from array import array
from datetime import datetime, timedelta, timezone
from pathlib import Path
from PIL import Image, ImageDraw

SEED=20261128
START=datetime(2026,1,1,tzinfo=timezone.utc)

def canonical(obj):return (json.dumps(obj,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n').encode('utf8')
def sha(path):
 h=hashlib.sha256()
 with path.open('rb') as f:
  for block in iter(lambda:f.read(1024*1024),b''):h.update(block)
 return h.hexdigest()
def write_json(path,obj):path.write_bytes(canonical(obj))
class IDs:
 def __init__(self):self.n=1000000
 def next(self):self.n+=1;return str(self.n)
def text_fixture(out,large):
 ids=IDs();guilds=[];channels=[];members=[];dms=[];messages=[]
 for g in range(100 if large else 5):
  guild=ids.next();guilds.append(dict(id=guild,name=f'Synthetic guild {g}'))
  for c in range(200 if large else 20):channels.append(dict(id=ids.next(),guild_id=guild,name=f'channel-{c}',unread=c%3==0))
  for u in range(10000 if large and g==0 else 200):members.append(dict(id=ids.next(),guild_id=guild,name=f'Synthetic member {u}',search_key=f'member-{u:05d}'))
 for i in range(20):dms.append(dict(id=ids.next(),name=f'DM {i}',unread=i%3==0))
 snippets=['Hello synthetic world','日本語の試験です','Emoji 🐈 🎵','مرحبا بالعالم']
 for i in range(2000):
  body=snippets[i%4]+f' #{i:04d}'
  if i%20==0:body+=' 長文long '*150
  messages.append(dict(id=ids.next(),channel_id=channels[0]['id'],author_id=members[i%50]['id'],timestamp=(START+timedelta(seconds=i)).isoformat(),content=body,reply_to=messages[-1]['id'] if i and i%10==0 else None,reactions=[{'emoji':'👍','count':1}] if i%5==0 else []))
 obj=dict(guilds=guilds,channels=channels,members=members,dms=dms,messages=messages,selected_channel=channels[0]['id'])
 all_ids=[r['id'] for k in ['guilds','channels','members','dms','messages'] for r in obj[k]]
 assert len(all_ids)==len(set(all_ids));assert len(messages)==2000 and len({m['author_id'] for m in messages})==50
 write_json(out/'text.json',obj)
 return dict(guilds=len(guilds),channels=len(channels),members=len(members),dms=len(dms),messages=len(messages),authors=50)
def visual(out,gif):
 if gif:
  for i in range(20):
   frames=[]
   for t in range(30):
    im=Image.new('RGB',(480,270),((SEED+i*23)%256,(i*47)%256,70));d=ImageDraw.Draw(im);d.rectangle((t*12,80,t*12+70,155),fill=(255,210,i*11));d.text((8,8),f'GIF {i:02d} frame {t:02d}',fill='white');frames.append(im)
   frames[0].save(out/f'gif-{i:02d}.gif',save_all=True,append_images=frames[1:],duration=[60,70,70]*10,loop=0,optimize=False)
   with Image.open(out/f'gif-{i:02d}.gif') as im:assert im.size==(480,270) and im.n_frames==30
  return dict(assets=20,width=480,height=270,frames_each=30,duration_ms=2000,nominal_fps=15,quantization='60/70/70ms')
 for i in range(100):
  im=Image.new('RGB',(1920,1080));d=ImageDraw.Draw(im)
  for y in range(0,1080,32):
   for x in range(0,1920,32):d.rectangle((x,y,x+31,y+31),fill=((x*13+y*3+i*17+SEED)%256,(x*3+y*7+i*31)%256,(x+y+i*43)%256))
  d.text((20,20),f'Synthetic image {i:03d}',fill='white');im.save(out/f'image-{i:03d}.jpg',format='JPEG',quality=85,subsampling=2,exif=b'')
  with Image.open(out/f'image-{i:03d}.jpg') as check:assert check.size==(1920,1080) and not check.getexif()
 return dict(assets=100,width=1920,height=1080,format='JPEG',quality=85,thumbnail=[320,180],full_size_open_count=10)
def ffmpeg(args):subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-nostdin','-y',*args],check=True)
def ffprobe(path):return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)]))
def audio(out,seconds):
 rate=48000;frame=960;count=seconds*50;amplitude=32767*10**(-18/20)
 for stream in range(4):
  # 100 deterministic periodic 20ms templates, 20% silence. Sequence marker
  # occupies 16 samples in nonsilent frames; silence sequence is in metadata.
  templates=[]
  for f in range(100):
   if f%5==0:templates.append(array('h',[0])*frame);continue
   freq=180+stream*73+f*2
   a=array('h',(int(amplitude*(.7*math.sin(2*math.pi*freq*t/rate)+.3*math.sin(2*math.pi*freq*2*t/rate))) for t in range(frame)));templates.append(a)
  path=out/f'audio-{stream}.wav'
  with wave.open(str(path),'wb') as w:
   w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate)
   for i in range(count):
    a=array('h',templates[i%100]);
    if i%5:
     for b in range(16):a[b]=1200 if i&(1<<b) else -1200
    if sys.byteorder!='little':a.byteswap()
    w.writeframesraw(a.tobytes())
  with wave.open(str(path),'rb') as w:assert (w.getnframes(),w.getframerate(),w.getnchannels())==(seconds*rate,rate,1)
  encoded=out/f'audio-{stream}.ogg';ffmpeg(['-i',str(path),'-map_metadata','-1','-c:a','libopus','-b:a','32k','-vbr','off','-frame_duration','20','-application','voip','-serial_offset',str(stream),str(encoded)])
  probe=ffprobe(encoded);assert probe['streams'][0]['codec_name']=='opus' and probe['streams'][0]['sample_rate']=='48000'
 return dict(streams=4,seconds=seconds,rate=rate,channels=1,pcm_frames_each=count,frame_ms=20,silent_frames_each=count//5,opus_bps=32000,marker='first 16 PCM samples in nonsilent frames encode sequence index; codec may alter markers')
def video(out,seconds,width,height,stream,font):
 path=out/f'video-{stream}-{width}x{height}.mkv';bitrate='8M' if width==1920 else '25M'
 filter=f"drawtext=fontfile={font}:text='stream {stream} frame %{{n}} time %{{pts}}':fontcolor=white:fontsize=32:box=1:boxcolor=black@0.8:x=16:y=16"
 ffmpeg(['-f','lavfi','-i',f'testsrc2=size={width}x{height}:rate=60','-f','lavfi','-i',f'sine=frequency={440+stream*100}:sample_rate=48000','-t',str(seconds),'-vf',filter,'-c:v','libx264','-preset','ultrafast','-threads','2','-pix_fmt','yuv420p','-r','60','-g','120','-keyint_min','120','-sc_threshold','0','-b:v',bitrate,'-minrate',bitrate,'-maxrate',bitrate,'-bufsize',bitrate,'-x264-params','nal-hrd=cbr:force-cfr=1','-c:a','libopus','-b:a','32k','-vbr','off','-map_metadata','-1',str(path)])
 p=ffprobe(path);v=next(s for s in p['streams'] if s['codec_type']=='video');assert (v['codec_name'],v['width'],v['height'],v['pix_fmt'],v['r_frame_rate'])==('h264',width,height,'yuv420p','60/1')
 return dict(width=width,height=height,nominal_fps=60,seconds=seconds,stream=stream,expected_frames=seconds*60,nominal_bitrate=bitrate,codec='h264',audio='opus',font_sha256=sha(Path(font)),note='actual frame count/bitrate/keyframe and quality validation required before acceptance')
def verify(out):
 manifest=json.loads((out/'manifest.json').read_text());expected={x['path']:x for x in manifest['assets']}
 actual={p.name:p for p in out.iterdir() if p.is_file() and p.name!='manifest.json'}
 if set(expected)!=set(actual):raise ValueError('missing/extra assets')
 for name,p in actual.items():
  if p.is_symlink() or sha(p)!=expected[name]['sha256'] or p.stat().st_size!=expected[name]['bytes']:raise ValueError('asset hash/size mismatch '+name)
 if manifest['lane'] in ('image','gif') and len({x['sha256'] for x in expected.values()})!=len(expected):raise ValueError('duplicate visual assets')
 print(json.dumps(dict(lane=manifest['lane'],assets=len(expected),manifest_sha256=sha(out/'manifest.json'),checks='hash,size,inventory'),sort_keys=True))
def main():
 p=argparse.ArgumentParser();p.add_argument('lane',choices=['small','large','image','gif','audio','video','verify']);p.add_argument('--out',type=Path,required=True);p.add_argument('--seconds',type=int);p.add_argument('--width',type=int,choices=[1920,3840],default=1920);p.add_argument('--stream',type=int,choices=[0,1,2],default=0);p.add_argument('--font',default='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf');a=p.parse_args()
 if a.lane=='verify':verify(a.out);return
 a.out.mkdir(parents=True,exist_ok=False)
 if a.lane in ('small','large'):counts=text_fixture(a.out,a.lane=='large')
 elif a.lane in ('image','gif'):counts=visual(a.out,a.lane=='gif')
 elif a.lane=='audio':counts=audio(a.out,a.seconds or 330)
 else:counts=video(a.out,a.seconds or 150,a.width,1080 if a.width==1920 else 2160,a.stream,a.font)
 toolchain=dict(python=platform.python_version(),pillow=Image.__version__,platform=platform.platform(),ffmpeg=subprocess.check_output(['ffmpeg','-version'],text=True).splitlines()[0] if a.lane in ('audio','video') else None)
 assets=[dict(path=x.name,sha256=sha(x),bytes=x.stat().st_size) for x in sorted(a.out.iterdir()) if x.is_file()]
 manifest=dict(schema='r17-neutral-fixture-v1',lane=a.lane,seed=SEED,generated_utc='2026-01-01T00:00:00Z',generator_sha256=sha(Path(__file__)),toolchain=toolchain,counts=counts,assets=assets,license='CC0-1.0 synthetic asset intent; no third party media',scope='neutral offline assets only; client adapter and semantic acceptance not validated')
 write_json(a.out/'manifest.json',manifest);verify(a.out)
if __name__=='__main__':main()
