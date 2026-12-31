# Fabrique les sons d'espagnol (audio/es/*.mp3) avec Supertonic 3, modèle libre et gratuit (paquet sherpa-onnx, modèle « tts-models » sur GitHub).
# python3 tools/voix-espagnol.py <dossier du modèle>   ; liste des phrases : SONS dans js/content/espagnol-bases.js
import json, subprocess, sys, os, tempfile
import sherpa_onnx as s, soundfile as sf
d = sys.argv[1].rstrip('/') + '/'
L = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {SONS} from './js/content/espagnol-bases.js';console.log(JSON.stringify(SONS))"]))
m = s.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx', text_encoder=d+'text_encoder.int8.onnx', vector_estimator=d+'vector_estimator.int8.onnx', vocoder=d+'vocoder.int8.onnx', tts_json=d+'tts.json', unicode_indexer=d+'unicode_indexer.bin', voice_style=d+'voice.bin')
t = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=m, num_threads=4)))
VOIX = [int(v) for v in os.environ.get('VOIX', '5,0').split(',')]
os.makedirs('audio/es', exist_ok=True)
for n, (f, x) in enumerate(L):
    g = s.GenerationConfig(); g.sid = VOIX[n % len(VOIX)]; g.speed = .92; g.num_steps = 16; g.extra = {'lang': 'es'}
    a = t.generate(x.replace('—', '').replace('«', '').replace('»', '').replace(' / ', '. '), g)
    w = tempfile.mktemp('.wav'); sf.write(w, a.samples, a.sample_rate)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '32000', '-ac', '1', '-b:a', '56k', f'audio/es/{f}.mp3'], check=True); os.remove(w)
print(len(L), 'sons')
