# Fabrique les sons des boutons « Écouter » (audio/<langue>/<clé>.mp3) et audio/index.json. Voix libres et gratuites, hors ligne (sherpa-onnx).
# python3 tools/voix.py textes.json <dossier Supertonic 3> <dossier Kokoro v1>   ; textes.json vient de tools/voix-textes.cjs. Ce qui existe déjà est gardé.
import json, os, re, subprocess, sys, tempfile
import numpy as np, sherpa_onnx as s, soundfile as sf
src, S, K = sys.argv[1], sys.argv[2].rstrip('/') + '/', sys.argv[3].rstrip('/') + '/'
PAS = int(os.environ.get('PAS', 12)); NT = int(os.environ.get('NT', 2)); _t = {}
def sup():
    if 's' not in _t:
        m = s.OfflineTtsSupertonicModelConfig(duration_predictor=S+'duration_predictor.int8.onnx', text_encoder=S+'text_encoder.int8.onnx', vector_estimator=S+'vector_estimator.int8.onnx', vocoder=S+'vocoder.int8.onnx', tts_json=S+'tts.json', unicode_indexer=S+'unicode_indexer.bin', voice_style=S+'voice.bin')
        _t['s'] = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=m, num_threads=NT)))
    return _t['s']
def kok():
    if 'k' not in _t:
        m = s.OfflineTtsKokoroModelConfig(model=K+'model.onnx', voices=K+'voices.bin', tokens=K+'tokens.txt', data_dir=K+'espeak-ng-data', lexicon=K+'lexicon-gb-en.txt', lang='en-gb')
        _t['k'] = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=m, num_threads=NT)))
    return _t['k']
FRR = [(r'\bII\b', 'deux'), (r'\bIII\b', 'trois'), (r'\bIV\b', 'quatre'), (r'\bXXXIV\b', 'trente-quatre'), (r'\bIer\b', 'premier'), (r'\bacte I\b', 'acte un'), (r'\bH([123])\b', r'hache \1'), (r'\s*→\s*', ', '), (r'\s*⇒\s*', ' donc '), (r'\s*=\s*', ' égale '), (r'\s*≈\s*', ' environ '), (r'(\d)\s*%', r'\1 pour cent'), (r'(\d)\s*€', r'\1 euros'), (r'\bch\. ?', 'chapitre '), (r'\bp\. ?(\d)', r'page \1'), (r'\bex\. ', 'exemple '), (r'\bcf\. ', 'voir '), (r'(\d) h (\d)', r'\1 heures \2'), (r'×', ' fois '), (r'≠', ' différent de '), (r'\b1re\b', 'première'), (r'\b1er\b', 'premier'), (r'\b(\d+)e\b', r'\1ième'), (r'\bXIXe\b', 'dix-neuvième'), (r'\bXXe\b', 'vingtième'), (r'\bXXIe\b', 'vingt et unième'), (r'\bXVIIIe\b', 'dix-huitième'), (r'\bXVIIe\b', 'dix-septième'), (r'\bXVIe\b', 'seizième')]
# Maths, physique, chimie : dire les signes au lieu de les sauter
EXP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', '0123456789-+'); IND = str.maketrans('₀₁₂₃₄₅₆₇₈₉₋₊', '0123456789-+')
def puiss(m):
    x = m.group(0).translate(EXP)
    return {'2': ' au carré', '3': ' au cube', '+': ' plus', '-': ' moins'}.get(x) or (' ' + x[:-1] + (' plus' if x[-1] == '+' else ' moins') if x[-1] in '+-' else ' puissance ' + x.replace('-', 'moins '))
SIG = [('≤', 'inférieur ou égal à'), ('≥', 'supérieur ou égal à'), ('<', 'inférieur à'), ('>', 'supérieur à'), ('√', 'racine de'), ('∞', 'l\'infini'), ('′', 'prime'), ('∩', 'inter'), ('∪', 'union'), ('∈', 'appartient à'), ('∉', 'n\'appartient pas à'), ('∫', 'intégrale'), ('⇔', 'équivaut à'), ('⇌', 'en équilibre avec'), ('⊂', 'est inclus dans'), ('∅', 'ensemble vide'), ('↦', 'donne'), ('∘', 'rond'), ('±', 'plus ou moins'), ('‰', 'pour mille'), ('÷', 'divisé par'), ('−', 'moins'), ('↑', 'hausse'), ('↓', 'baisse'), ('↗', 'croissante'), ('↘', 'décroissante'), ('⊙', 'scalaire'), ('·', ' '), ('≃', 'environ'), ('°C', 'degrés Celsius'), ('⁄', 'sur'), ('|', ' '), ('‖', ' '), ('{', ' '), ('}', ' '), ('*', ' '), ('#', ' '), ('✓', ' ')]
GREC = dict(zip('αβγδεηθλμπρστφωΔΣΩΦΨ', 'alpha,bêta,gamma,delta,epsilone,êta,thêta,lambda,mu,pi,rho,sigma,tau,phi,oméga,delta,somme,oméga,phi,psi'.split(',')))
UNI = [('km/h', 'kilomètres par heure'), ('m/s', 'mètres par seconde'), ('km', 'kilomètres'), ('kg', 'kilogrammes'), ('cm', 'centimètres'), ('mm', 'millimètres'), ('[µμ]m', 'micromètres'), ('nm', 'nanomètres'), ('mL', 'millilitres'), ('mg', 'milligrammes'), ('kWh', 'kilowattheures'), ('hPa', 'hectopascals'), ('Hz', 'hertz')]
def signes(t):
    for u, m in UNI: t = re.sub(r'(?<=\d)\s*' + u + r'(?![\w⁻²³·/])', ' ' + m, t)
    t = re.sub('[αβγδεηθλμπρστφωΔΣΩΦΨ]', lambda m: f' {GREC[m.group(0)]} ', t)
    t = re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+', puiss, t); t = re.sub('[₀₁₂₃₄₅₆₇₈₉₋₊]+', lambda m: ' ' + m.group(0).translate(IND), t)
    for x, y in SIG: t = t.replace(x, f' {y} ')
    return re.sub(r'(?<=[\w)]) \+ (?=[\w(])', ' plus ', t)
def dit(t, lang):
    if lang == 'fr':  # moins, sur, puissance : seulement entre des morceaux courts, pour ne pas toucher aux phrases
        t = re.sub(r'(?<![^\s(=])([^\s(]{1,4}\)?) [–-] (?=\(?[^\s]{1,5}(?:[\s,.;)]|$))', r'\1 moins ', t); t = re.sub(r'(?<=[(=] )[–-] ?(?=[\wλ])|(?<=\()[–-] ?(?=[\wλ])', 'moins ', t)
        t = re.sub(r'(?<!\w)(?!et/)(\w{1,3})/(?!h\b|s\b)(\w{1,3})(?!\w)', r'\1 sur \2', t).replace('^', ' puissance ').replace('ℝ', 'R').replace('ℕ', 'N').replace('ℤ', 'Z')
    t = re.sub(r'(?<![,;:.!?…])\v', ', ', t).replace('\v', ' ').replace('\n', ' ')
    t = re.sub(r'[«»“”"\[\]]', '', t); t = re.sub(r'\s[–—]\s|^[–—]\s*', ', ', t)
    if lang == 'fr':
        t = signes(t)
        for a, b in FRR: t = re.sub(a, b, t)
    else: t = t.replace(' / ', ', ')
    return re.sub(r'\s+', ' ', re.sub(r'^[\s,]+', '', t)).strip()
ORD = re.compile(r'^(e|er|re|ère|ème|nd|nde|r|s|d|ᵉ|o|os)$')
def expos(e):  # remet les exposants et les indices de la page dans le texte à dire, phrase par phrase
    t = re.sub('(?<=[a-zA-Z\u20d7])·(?=[a-zA-Z])', '⊙', e['t']) if 'scalaire' in e.get('page', '') else e['t']; H = {a: (b, v) for a, b, v in e.get('e', [])}
    def tranche(a, b):
        o, i, b = '', a, min(b, len(t))
        while i < b:
            if i in H and H[i][0] <= b:
                f, v = H[i]; x = t[i:f].strip()
                if ORD.match(x) and v == 1: o += x
                elif v == 1: y = x.replace('−', '-'); o += ''.join('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'['0123456789-+'.index(c)] for c in y) if y and all(c in '0123456789-+' for c in y) else f' puissance {x} '
                else: o += f' {x}' + ('' if t[f:f+1] in ' ,;.)' else ' ')
                i = f
            else: o += t[i]; i += 1
        return o
    return tranche
def morceaux(t, n=240):
    if len(t) <= n: return [t]
    c = [m.end() for m in re.finditer(r'[;:,]\s', t) if 60 < m.end() < len(t) - 40]
    if not c: return [t]
    k = min(c, key=lambda x: abs(x - len(t) / 2)); return morceaux(t[:k], n) + morceaux(t[k:], n)
# Français : une voix par page. Œuvre : femme si l'autrice est une femme, homme sinon ; ailleurs, les deux voix alternent d'un chapitre à l'autre.
def qui(p):
    if p.startswith('oeuvres--'): return 0 if re.search('dorion|graffigny|schwarz|sarraute', p) else 8
    if 'fr-commentaire' in p: return 0
    if 'fr-oral' in p: return 8
    return 0 if sum(map(ord, p)) % 2 else 8
def voix(t, lang, k, page=''):
    if lang == 'en': a = kok().generate(t, sid=(21 if int(k[:2], 36) % 2 else 26), speed=.93)
    else:
        g = s.GenerationConfig(); g.sid = qui(page) if lang == 'fr' else (5 if int(k[:2], 36) % 2 else 0); g.speed = .95 if lang == 'fr' else .92; g.num_steps = PAS; g.extra = {'lang': lang}; a = sup().generate(t, g)
    x = np.array(a.samples, dtype='float32'); o = np.where(np.abs(x) > .008)[0]
    return (x[max(0, o[0] - 800):o[-1] + 1600] if len(o) else x), a.sample_rate
I = json.load(open('audio/index.json')) if os.path.exists('audio/index.json') else {}
PART = [int(x) for x in os.environ.get('PART', '0/1').split('/')]; N = {}  # PART=2/8 : le 3e lot sur 8
L = json.load(open(src))[PART[0]::PART[1]]; tot = 0; OUT = os.environ.get('INDEX', 'audio/index.json')
for n, e in enumerate(L):
    f = f"audio/{e['lang']}/{e['k']}.mp3"
    if e['k'] in I and os.path.exists(f): continue
    X, D, sr, d = [], [], 44100, 0.0
    for a, b in e['p']:
        p = dit(expos(e)(a, b), e['lang'])
        if not re.search(r'\w', p): continue
        D += [a, b, round(d, 2)]
        for m in morceaux(p):
            x, sr = voix(m, e['lang'], e['k'], e.get('page', '')); q = np.zeros(int(sr * (.42 if '\n' in e['t'][a:b] else .24)), 'float32'); X += [x, q]; d += (len(x) + len(q)) / sr
    if not X: continue
    os.makedirs(os.path.dirname(f), exist_ok=True); w = tempfile.mktemp('.wav'); sf.write(w, np.concatenate(X), sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '32000' if sr > 30000 else '24000', '-ac', '1', '-b:a', '40k', f], check=True); os.remove(w); I[e['k']] = N[e['k']] = D; tot += d
    json.dump(I if OUT == 'audio/index.json' else N, open(OUT, 'w'), separators=(',', ':'))
print(len(L), 'textes ;', round(tot / 60, 1), 'minutes fabriquées')
