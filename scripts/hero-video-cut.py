import subprocess
S='aciton_sale-Action____Action_CEO-webcam-00h_00m_01s_008ms-StreamYard.mp4'
SQ=0.92
FIGHT='eq=gamma=0.85:brightness=-0.03,'
INT='eq=gamma=0.80:brightness=-0.05,'
# (file, in, dur, phone crop center start, end, grade)
DESK=[('IMG_1012.MOV',0.0,2.4,0,0,''),('IMG_1764.MOV',18.0,2.4,0,0,FIGHT),('IMG_2390.MOV',0.3,2.8,0,0,INT),(S,14.0,2.4,0,0,''),('IMG_1011.MOV',13.0,2.6,0,0,''),('IMG_1012.MOV',0.0,0.6,0,0,'')]
PHONE=[('IMG_1012.MOV',0.0,2.0,.74,.70,''),('IMG_1764.MOV',18.7,2.0,.67,.77,FIGHT),('IMG_2390.MOV',0.3,2.8,.44,.44,INT),(S,14.0,2.4,.50,.50,''),('IMG_1011.MOV',13.0,2.6,.72,.56,''),('IMG_1012.MOV',0.0,0.6,.74,.73,'')]
X=0.25
def geo(phone,c0,c1,d):
    sq=f"scale=trunc(iw*{SQ}/2)*2:ih,setsar=1,"
    if phone:
        cx=f"({c0}+({c1}-{c0})*t/{d})"
        return sq+f"scale=-2:960,crop=720:960:x='min(max({cx}*iw-360\\,0)\\,iw-720)':y=0"
    return sq+"scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720"
def run(segs,phone,out,crf):
    args=['ffmpeg','-v','error','-y']
    for f,s,d,*_ in segs: args+=['-ss',str(s),'-t',str(d),'-i',f]
    fl=[]
    for i,(f,s,d,c0,c1,e) in enumerate(segs):
        fl.append(f"[{i}:v]setpts=PTS-STARTPTS,{e}{geo(phone,c0,c1,d)},fps=30,format=yuv420p,setsar=1[v{i}]")
    prev='v0'; off=0
    for i in range(1,len(segs)):
        off+=segs[i-1][2]-X
        fl.append(f"[{prev}][v{i}]xfade=transition=fade:duration={X}:offset={off:.2f}[x{i}]"); prev=f"x{i}"
    total=off+segs[-1][2]
    fl.append(f"[{prev}]trim=start=0.6:end={total:.2f},setpts=PTS-STARTPTS,format=yuv420p[out]")
    args+=['-filter_complex',';'.join(fl),'-map','[out]','-an','-c:v','libx264','-preset','veryfast','-crf',str(crf),'-profile:v','high','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',out]
    subprocess.run(args,check=True)

run(PHONE,True,'/home/claude/hero/hero-stage-phone.mp4',29)
