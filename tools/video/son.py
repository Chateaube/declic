import numpy as np,soundfile as sf,json,subprocess,scipy.signal as sg
D=json.loads(subprocess.check_output(['node','-e',"import('/tmp/film/scenes.mjs').then(m=>console.log(JSON.stringify([m.DUR,m.LEAD])))"])); DUR,LEAD=D
sr=44100;T=sum(DUR);n=int(T*sr);v=np.zeros(n+sr);t0=0;st=[]
for i,d in enumerate(DUR):
    a,s=sf.read(f'v/{i:02d}.wav');assert s==sr; p=int((t0+LEAD)*sr);v[p:p+len(a)]+=a;st.append(t0);t0+=d
v=v[:n]; b,a=sg.butter(2,75/(sr/2),'high');v=sg.lfilter(b,a,v)
# musique : accords doux, notes pincées, pulsation légère (composition originale)
bpm=104;bt=60/bpm;m=np.zeros((n+4*sr,2));f=lambda k:440*2**((k-69)/12);rg=np.random.default_rng(3)
def add(x,t,g,pan=0):
    p=int(t*sr)
    if p>=n:return
    e=min(len(m),p+len(x));m[p:e,0]+=x[:e-p]*g*(1-pan*.6);m[p:e,1]+=x[:e-p]*g*(1+pan*.6)
def pl(k,d=.9):
    t=np.arange(int(d*sr))/sr;return (np.sin(2*np.pi*f(k)*t)+.35*np.sin(4*np.pi*f(k)*t)*np.exp(-9*t)+.12*np.sin(2*np.pi*f(k)*4*t)*np.exp(-25*t))*np.exp(-5.500*t)*np.minimum(1,t/.004)
def pad(k,d):
    t=np.arange(int(d*sr))/sr;e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5);return sum(np.sin(2*np.pi*f(k)*q*t+p) for q,p in((1,0),(1.003,1),(.997,2)))*e/3
A=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,69]];pat=[0,2,1,3,2,1,3,2]
bar=0;t=0
while t<T:
    c=A[bar%4]
    for k in c:add(pad(k,4*bt+.4),t,.05)
    add(pad(c[0]-12,4*bt+.2),t,.12)
    for j in range(8):
        if bar>0 or j%2==0:add(pl(c[pat[j]]+12+(12 if j==3 and bar%2 else 0)),t+j*bt/2,.13*(1 if j%2==0 else .7),(-1)**j*.6)
    for j in range(4):
        x=np.arange(int(.18*sr))/sr
        if j in(0,2) and bar>0:add(np.sin(2*np.pi*(48*x+22*(1-np.exp(-28*x))/7))*np.exp(-17*x),t+j*bt,.30)
        if j in(1,3) and bar>0:
            y=rg.standard_normal(int(.07*sr))*np.exp(-60*np.arange(int(.07*sr))/sr);add(sg.lfilter(*sg.butter(2,[1500/(sr/2),6000/(sr/2)],'band'),y),t+j*bt,.12)
    t+=4*bt;bar+=1
for s in st[1:]:   # souffle des transitions
    L=int(.55*sr);y=rg.standard_normal(L)*np.hanning(L);add(sg.lfilter(*sg.butter(2,[500/(sr/2),2600/(sr/2)],'band'),y),s-.12,.16)
m=m[:n];env=sg.lfilter(*sg.butter(1,3/(sr/2)),np.abs(v));duck=1-.55*np.clip(env/.045,0,1)
fa=np.ones(n);k=int(1.500*sr);fa[-k:]=np.linspace(1,0,k)**1.5;fa[:int(.05*sr)]=np.linspace(0,1,int(.05*sr))
x=np.stack([v*1.45]*2,1)+m*(duck*fa)[:,None]*.62;sf.write('mix.wav',np.tanh(x*.95),sr);sf.write('voix.wav',v,sr)
on=np.abs(v)>.02;print('voix/musique dB',20*np.log10(np.std(v[on]*1.45)/np.std((m[:,0]*duck*fa*.62)[on])),T)
