"""Check frame timing and full-resolution luma in a rendered MP4."""
import json, sys, subprocess as sp
from pathlib import Path
import numpy as np

movie=Path(sys.argv[1])
def probe(*args):
    return json.loads(sp.check_output(['ffprobe','-v','error','-of','json',*args,str(movie)]))
streams=probe('-show_streams')['streams']
v=next(a for a in streams if a['codec_type']=='video')
w,h=int(v['width']),int(v['height'])
pts=np.array([float(f['best_effort_timestamp_time']) for f in probe('-select_streams','v:0','-show_entries','frame=best_effort_timestamp_time')['frames']])
diffs=np.diff(pts)
raw=sp.Popen(['ffmpeg','-v','error','-i',str(movie),'-an','-vf','extractplanes=y','-pix_fmt','gray','-f','rawvideo','-'],stdout=sp.PIPE)
values=[]; duplicate=[]; black=[]; changes=[]; previous=None
while True:
    data=raw.stdout.read(w*h)
    if not data:break
    if len(data)!=w*h:raise ValueError('Incomplete video frame')
    plane=np.frombuffer(data,dtype=np.uint8).reshape(h,w)
    if previous is not None:
        if data==previous:duplicate.append(len(values))
        prev=np.frombuffer(previous,dtype=np.uint8).reshape(h,w)
        changes.append(float(np.mean(np.abs(plane[::4,::4].astype(np.int16)-prev[::4,::4]))))
    if plane.max()<35 or plane.mean()<15:black.append(len(values))
    values.append(float(plane.mean()));previous=data
if raw.wait():raise ValueError('Decode failed')
info={'width':w,'height':h,'fps':v['avg_frame_rate'],'frames':len(values),'video_seconds':float(v['duration']),
      'audio_seconds':[float(a['duration']) for a in streams if a['codec_type']=='audio'],
      'interval_ms':[round(1000*x,4) for x in [diffs.min(),diffs.max()]],
      'timing_errors':int(np.count_nonzero(abs(diffs-1/60)>.00002)),
      'identical_luma':duplicate,'black':black,'min_luma':round(min(values),2),
      'largest_changes':sorted((int(i)+1,round(changes[i],2)) for i in np.argsort(changes)[-10:]),
      'luma_change_p05_p50_p95':[round(x,4) for x in np.percentile(changes,[5,50,95])]}
print(json.dumps(info,ensure_ascii=False))
if len(pts)!=len(values) or info['timing_errors'] or duplicate or black or (w,h)!=(1920,1080):raise SystemExit(1)
