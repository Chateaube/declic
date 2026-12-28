import sherpa_onnx as s,soundfile as sf,sys,os,time
L=["Examens blancs. Voici les règles du vrai examen.",
"Dans ton sac : ton passeport de vie scolaire, deux stylos, et une montre simple.",
"Sois devant ta salle trente minutes avant.",
"Téléphone, montre connectée : éteints, et dans le sac. Dans ta poche, même éteint, c'est une fraude.",
"Avant de lire le sujet, remplis l'en-tête. Ton nom va là, et nulle part ailleurs.",
"Écris en bleu foncé ou en noir. Pas de stylo effaçable. Une erreur ? Un seul trait.",
"La calculatrice ? Seulement si le sujet l'autorise. Et le mode examen, seulement quand on te le demande.",
"Tu as fini ? Relis-toi. On reste dans la salle jusqu'à la fin.",
"Numérote toutes tes pages, même les annexes.",
"Rends ta copie, même blanche. Puis signe la liste.",
"Un doute ? Lève la main. Respire, tu es prêt. Bonne chance à toutes et à tous !"]
k='kokoro-multi-lang-v1_0'
def kok():
    c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=f'{k}/model.onnx',voices=f'{k}/voices.bin',tokens=f'{k}/tokens.txt',data_dir=f'{k}/espeak-ng-data',dict_dir=f'{k}/dict',lexicon=f'{k}/lexicon-us-en.txt,{k}/lexicon-zh.txt',lang='fr'),num_threads=2)); return s.OfflineTts(c)
def pip(n):
    d=f'vits-piper-fr_FR-{n}-medium'; c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=f'{d}/fr_FR-{n}-medium.onnx',tokens=f'{d}/tokens.txt',data_dir=f'{d}/espeak-ng-data'),num_threads=2)); return s.OfflineTts(c)
def sup():
    d=[x for x in os.listdir('.') if x.startswith('sherpa-onnx-supertonic') and os.path.isdir(x)][0]; f=lambda a:next(f'{d}/{x}' for x in os.listdir(d) if a in x)
    m=s.OfflineTtsSupertonicModelConfig(duration_predictor=f('duration'),text_encoder=f('text_enc'),vector_estimator=f('vector'),vocoder=f('vocoder'),tts_json=f('tts.json'),unicode_indexer=f('unicode'),voice_style=f('voice')); return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=m,num_threads=2)))
def run(name,t,gen):
    os.makedirs(name,exist_ok=True); tot=0
    for i,x in enumerate(L):
        a=gen(t,x); sf.write(f'{name}/{i:02d}.wav',a.samples,a.sample_rate); tot+=len(a.samples)/a.sample_rate
    print(name,round(tot,1),a.sample_rate)
if __name__=='__main__':
    t0=time.time()
    try: run('kok',kok(),lambda t,x:t.generate(x,sid=30,speed=1.0))
    except Exception as e: print('kok',e)
    try:
        t=sup(); print('spk',t.num_speakers)
        for sid in (0,1,2,5,6):
            def g(t,x,sid=sid):
                c=s.GenerationConfig(); c.sid=sid; c.num_steps=10; c.speed=1.0; c.extra={'lang':'fr'}; return t.generate(x,c)
            run(f'sup{sid}',t,g)
    except Exception as e: print('sup',repr(e)[:600])
    run('siwis',pip('siwis'),lambda t,x:t.generate(x,sid=0,speed=1.0)); print(time.time()-t0)
