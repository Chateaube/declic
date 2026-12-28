import sherpa_onnx as s,soundfile as sf,numpy as np,json,re,difflib,glob
from say import sup
S=[["Examens blancs.","Les consignes à connaître."],
["Dans ton sac, il te faut :","ton passeport de vie scolaire,","une trousse complète, avec deux stylos à bille,","au cas où l'un des deux te lâche,","et une montre simple."],
["Sois devant ta salle, trente minutes avant."],
["Éteins ton téléphone.","Le mode avion ne suffit pas.","Range-le dans ton sac, avec ta montre connectée.","Tous les sacs restent à l'avant de la salle.","Un téléphone dans ta poche, même éteint, c'est une fraude."],
["Avant de lire le sujet, remplis l'en-tête.","Ton nom s'écrit ici,","et nulle part ailleurs."],
["Utilise un stylo bille bleu foncé ou noir.","Jamais de stylo effaçable.","Une erreur ? Barre d'un seul trait."],
["La calculatrice ? Seulement si le sujet l'autorise.","Le mode examen ? Seulement quand on te le demande."],
["Tu as fini ? Relis-toi.","Le français compte pour au moins deux points, dans chaque matière.","Et avec trop de fautes dans une épreuve rédigée, tu peux ne pas avoir la moyenne."],
["On reste dans la salle jusqu'à la fin de l'épreuve."],
["Pense à numéroter toutes tes pages,","même les annexes."],
["Remets ta copie, même si elle est blanche.","Ensuite, signe la feuille d'émargement."],
["Un doute ? Lève la main.","Respire, tu es prêt.","Bonne chance à toutes et à tous !"]]
w=glob.glob('sherpa-onnx-whisper-small/*'); f=lambda a:next(x for x in w if a in x)
r=s.OfflineRecognizer.from_whisper(encoder=f('encoder.int8'),decoder=f('decoder.int8'),tokens=f('tokens'),language='fr',num_threads=2)
t=sup(); n=lambda x:''.join(re.findall(r'[a-zà-ÿ]+',x.lower().replace('30','trente')))
def trim(a,sr):
    e=np.convolve(np.abs(a),np.ones(400)/400,'same'); i=np.where(e>.012)[0]; return a[max(0,i[0]-int(.03*sr)):i[-1]+int(.09*sr)]
out=[]
for i,P in enumerate(S):
    au=[];cue=[];pos=0
    for j,x in enumerate(P):
        best=None
        for k in range(4):
            c=s.GenerationConfig(); c.sid=0; c.num_steps=16; c.speed=1.0; c.extra={'lang':'fr'}; a=t.generate(x,c); sr=a.sample_rate; y=np.array(a.samples,dtype='float32')
            st=r.create_stream(); st.accept_waveform(sr,y); r.decode_stream(st); q=difflib.SequenceMatcher(None,n(x),n(st.result.text)).ratio()
            if best is None or q>best[0]: best=(q,y,st.result.text)
            if q>.97: break
        if best[0]<.95: print(i,j,round(best[0],2),x,'->',best[2])
        y=trim(best[1],sr); y=y/np.sqrt(np.mean(y**2))*.1; cue.append(round(pos,3)); g=.10 if x.endswith((',',':')) else .3; au+=[y,np.zeros(int(g*sr),'float32')]; pos+=len(y)/sr+g
    a=np.concatenate(au[:-1]); sf.write(f'/tmp/film/v/{i:02d}.wav',np.clip(a,-1,1),sr); out.append({'dur':round(len(a)/sr,3),'cue':cue})
json.dump(out,open('/tmp/film/cues.json','w')); print(out,sum(o['dur'] for o in out))
