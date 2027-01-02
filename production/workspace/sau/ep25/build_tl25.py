"""ep25/build_tl25.py: ep20/build_tl20.py (the series' timeline builder) copied for EP25, with these marked lines (# EP25):
  - the alignment word list adds EP25's words (Srinagar, Kashmir, Chillai Kalan, Dal, Minnesota, Milo, carp, denser, densest, honeycomb,
    cold-blooded, twenty-first, eleven...); the alignment hears the real spelling (the voice step changes only the sounds);
  - captions merge the spoken numbers into the forms in SCRIPT.md section 2: "four degrees Celsius" -> "4 °C", "four degrees" -> "4 °C",
    "zero degrees Celsius" -> "0 °C", "zero degrees" -> "0 °C", "nineteen degrees" -> "19 °C", "the twenty-first of December" ->
    "21 December", "twenty twenty-six" -> "2026", "forty days" -> "40 days", "ten thousand" -> "10,000", "eleven thousand" -> "11,000",
    "one hundred percent" -> "100%";
  - the no-music guard covers EP25's BE THE THING journey: from the countdown to the first scene back on the shore ("shore"), no pad_* there;
    and none under the turn ("whatIf", "lakeBack").
  - 17 Dec 2026 (v2): the journey ends on the scene "fair"; captions never flash and are never too wide (as ep22/build_tl22.py); the new
    spoken numbers: "six degrees" -> "6 °C", "minus ten degrees" -> "−10 °C", "fifty grams" -> "50 g", "seven hundred and eighty" -> "780".
  - 18 Dec 2026 (checker, round 2): the music beds (pad_*) are written to their own track, <V>_music.wav, which amb25.py ducks under the
    voices and lifts between the lines (mixed in flat they sat about 28 dB under the voices, and the cuts read as silence); a bed that
    reaches the turn holds through the cut and fades under the turn's first word, its chunks spaced evenly so the last one ends there.
  Everything else as EP20: sounds on words ("ding", "four" / "word#2" / "word+0.3"), levels ("pad_wonder@-12"), "beds".
    /home/user/heart-tts/venv/bin/python ep25/build_tl25.py ep25/ep25_segments.json ep25/aud ep25/ep25      (from workspace/sau)"""
import json, re, wave, subprocess, os, sys, math, pocketsphinx
from pocketsphinx import Decoder
spec = json.load(open(sys.argv[1])); AUD = sys.argv[2]; OUT = sys.argv[3]
dic = set(l.split()[0].split('(')[0] for l in open(os.path.join(pocketsphinx.get_model_path(), 'en-us', 'cmudict-en-us.dict')))
EXTRA = {"kalimantan": "K AE L IH M AE N T AE N", "sumatra": "S UW M AA T R AH", "micrometres": "M AY K R OW M IY T ER Z",
         "kilometres": "K IH L AA M AH T ER Z", "seabirds": "S IY B ER D Z", "orangutans": "AO R AE NG AH T AE N Z", "windpipe": "W IH N D P AY P", "mucus": "M Y UW K AH S", "myenv": "M AY",
         "hotspots": "HH AA T S P AA T S", "singapore's": "S IH NG AH P AO R Z", "you'll": "Y UW L", "that's": "DH AE T S",
         "here's": "HH IY R Z", "let's": "L EH T S", "i'll": "AY L", "defence": "D IH F EH N S", "twenty-six": "T W EH N T IY S IH K S",
         "twenty-three": "T W EH N T IY TH R IY", "ninety-five": "N AY N T IY F AY V", "south-west": "S AW TH W EH S T",
         "north-east": "N AO R TH IY S T", "senoko": "S EH N OW K OW", "tengeh": "T EH NG EH", "liquefied": "L IH K W AH F AY D",
         "sixty-five": "S IH K S T IY F AY V", "ninety-one": "N AY N T IY W AH N", "ninety-two": "N AY N T IY T UW",
         "ninety-three": "N AY N T IY TH R IY", "twenty-eight": "T W EH N T IY EY T", "thirty-five": "TH ER T IY F AY V",
         "you're": "Y UH R", "it's": "IH T S", "we're": "W IY R", "modular": "M AA JH AH L ER", "co-": "K OW", "natuna": "N AH T UW N AH", "hdb": "EY CH D IY B IY", "vapour": "V EY P ER", "kinetic": "K IH N EH T IH K", "neighbours": "N EY B ER Z", "brr": "B ER", "whee": "W IY", "four-degree": "F AO R D IH G R IY", "same-size": "S EY M S AY Z", "uranium": "Y UH R EY N IY AH M", "condenses": "K AH N D EH N S IH Z", "macritchie": "M AH K R IH CH IY", "ten-cent": "T EH N S EH N T", "pulau": "P UW L AW", "semakau": "S ER M AA K AW", "tuas": "T UW AH S", "waste-to-energy": "W EY S T T UW EH N ER JH IY", "ultra-clean": "AH L T R AH K L IY N", "wholegrain": "HH OW L G R EY N", "finger-like": "F IH NG G ER L AY K", "buloh": "B UW L OW", "mangroves": "M AE NG G R OW V Z", "mudskipper": "M AH D S K IH P ER", "sungei": "S UW NG EY", "aedes": "EY IY D IY Z", "bzzz": "B Z", "mosquito's": "M AH S K IY T OW Z", "mudskippers": "M AH D S K IH P ER Z", "wolbachia": "W AA L B AA K IY AH", "crumbly": "K R AH M B L IY", "decomposers": "D IY K AH M P OW Z ER Z", "detritivores": "D IH T R IH T IH V AO R Z", "fertiliser": "F ER T AH L AY Z ER", "millipedes": "M IH L AH P IY D Z", "woodlice": "W UH D L AY S", "gpu": "JH IY P IY Y UW", "gpus": "JH IY P IY Y UW Z", "nvidia's": "EH N V IH D IY AH Z", "multiplications": "M AH L T AH P L AH K EY SH AH N Z", "tampines": "T AE M P IH N IY S", "nino": "N IY N Y OW", "noaa": "N OW AH", "peatland": "P IY T L AE N D", "one-eighth": "W AH N EY T TH", "eighty-five": "EY T IY F AY V", "outbreak": "AW T B R EY K", "hawker": "HH AO K ER", "body's": "B AA D IY Z", "cell's": "S EH L Z", "doesn't": "D AH Z AH N T", "aren't": "AA R N T", "won't": "W OW N T", "can't": "K AE N T", "what's": "W AH T S", "communicable": "K AH M Y UW N AH K AH B AH L", "antibiotics": "AE N T IY B AY AA T IH K S", "measles": "M IY Z AH L Z", "bacterium": "B AE K T IH R IY AH M", "peppercorn": "P EH P ER K AO R N", "unwell": "AH N W EH L", "nipah": "N IY P AH", "aegypti": "IY JH IH P T IY", "flowerpot": "F L AW ER P AA T", "encephalitis": "EH N S EH F AH L AY T AH S", "bats": "B AE T S", "doctors'": "D AA K T ER Z", "pigs": "P IH G Z", "documentary": "D AA K Y AH M EH N T ER IY", "deforestation": "D IY F AO R AH S T EY SH AH N", "pollinate": "P AA L AH N EY T", "habitats": "HH AE B AH T AE T S", "mosquitoes": "M AH S K IY T OW Z", "ninety-nine": "N AY N T IY N AY N", "ninety-eight": "N AY N T IY EY T", "infective": "IH N F EH K T IH V", "wouldn't": "W UH D AH N T", "hasn't": "HH AE Z AH N T", "don't": "D OW N T", "who's": "HH UW Z", "tun": "T AH N", "tuns": "T AH N Z", "raintree": "R EY N T R IY", "uncurl": "AH N K ER L", "unfavourable": "AH N F EY V ER AH B AH L", "mars-like": "M AA R Z L AY K", "they're": "DH EH R", "i'm": "AY M", "kolkata": "K AA L K AA T AH", "bengal": "B EH NG G AO L", "kal": "K AA L", "baisakhi": "B OY SH AA K IY", "damini": "D AA M IH N IY", "bukit": "B UH K IH T", "batok": "B AA T AA K", "waterspout": "W AO T ER S P AW T", "waterspouts": "W AO T ER S P AW T S", "hailstone": "HH EY L S T OW N", "hailstones": "HH EY L S T OW N Z", "seventy-six": "S EH V AH N T IY S IH K S", "twenty-one": "T W EH N T IY W AH N", "ice-cold": "AY S K OW L D", "hot-air": "HH AA T EH R", "fair-weather": "F EH R W EH DH ER", "volleyball": "V AA L IY B AO L", "kilometres": "K IH L AA M AH T ER Z", "everest": "EH V ER AH S T", "oklahoma": "OW K L AH HH OW M AH", "vivian": "V IH V IY AH N", "dakota": "D AH K OW T AH", "singapore's": "S IH NG AH P AO R Z", "there's": "DH EH R Z", "liked": "L AY K T", "evaporated": "IH V AE P ER EY T IH D", "thunderstorm": "TH AH N D ER S T AO R M", "tornadoes": "T AO R N EY D OW Z", "gentler": "JH EH N T L ER", "grown-ups": "G R OW N AH P S", "momo": "M OW M OW", "nea": "EH N IY EY", "pib": "P IY AY B IY", "fifty-five": "F IH F T IY F AY V", "non-magnetic": "N AA N M AE G N EH T IH K", "sure-o-matic": "SH UH R OW M AE T IH K", "sure-o-matic's": "SH UH R OW M AE T IH K S", "thirty-eight": "TH ER T IY EY T", "thirty-seven": "TH ER T IY S EH V AH N", "unfollow": "AH N F AA L OW", "unfollowing": "AH N F AA L OW IH NG", "srinagar": "SH R IY N AH G ER", "kashmir": "K AE SH M IH R", "chillai": "CH IH L AY", "kalan": "K AA L AH N", "dal": "D AA L", "minnesota": "M IH N AH S OW T AH", "milo": "M AY L OW", "denser": "D EH N S ER", "densest": "D EH N S AH S T", "cold-blooded": "K OW L D B L AH D AH D", "honeycomb": "HH AH N IY K OW M", "twenty-first": "T W EH N T IY F ER S T", "basil's": "B AE Z AH L Z", "minnesota's": "M IH N AH S OW T AH Z", "they're": "DH EH R", "grown-ups": "G R OW N AH P S"}   # EP17 + EP19 + EP20 + EP25
EXTRA.update({"nadu": "N AA D UW", "kalpakkam": "K AH L P AA K AH M", "twenty-seven": "T W EH N T IY S EH V AH N", "aditya": "AA D IH T Y AH", "isro": "IH S R OW", "isro's": "IH S R OW Z", "four-room": "F AO R R UW M", "light-coloured": "L AY T K AH L ER D", "pip's": "P IH P S", "iter": "IY T ER", "nuclei": "N UW K L IY AY", "nucleus": "N UW K L IY AH S", "helium": "HH IY L IY AH M", "fission": "F IH SH AH N", "fusion": "F Y UW ZH AH N", "hydrogen": "HH AY D R AH JH AH N", "photosynthesis": "F OW T OW S IH N TH AH S IH S", "binoculars": "B AH N AA K Y AH L ER Z", "twenty-two": "T W EH N T IY T UW", "twenty-four": "T W EH N T IY F AO R", "forty-five": "F AO R T IY F AY V", "ninety-two": "N AY N T IY T UW", "sun-sized": "S AH N S AY Z D"})   # EP25 (the Sun) words
dur = lambda f: float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))

def align(s):
    toks = s["text"].split(); spoken = [(i, w) for i, t in enumerate(toks) for w in re.findall(r"[a-z'][a-z'\-]*[a-z]|[a-z]", t.replace("TheOneApp", "the one app").replace("ñ", "n").replace("Ñ", "N").lower())]   # EP13
    wav = f"{AUD}/{s['id']}.wav"; w16 = f"{AUD}/{s['id']}_16k.wav"; D = dur(wav)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ar", "16000", "-ac", "1", w16], check=True)
    al = []
    try:
        d = Decoder(samprate=16000, loglevel="FATAL")
        for w in set(w for _, w in spoken if w not in dic):
            if w in EXTRA: d.add_word(w, EXTRA[w], True)
        d.set_align_text(" ".join(w for _, w in spoken))
        data = wave.open(w16, "rb"); raw = data.readframes(data.getnframes())
        d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
        al = [(x.word, x.start_frame / 100, (x.end_frame + 1) / 100) for x in d.seg() if x.word not in ("<s>", "</s>", "<sil>", "(NULL)")]
    except Exception as e:
        print(s["id"], "align error", e)
    tw = {}
    # 17 Dec: the aligner sometimes swallows the LAST word of a line (k6's "mass"): if every other word matched, give the last word the
    # second half of the word before it, and keep the real times for the rest (rather than falling back to proportional times for all)
    if len(al) == len(spoken) - 1 and all(re.sub(r"\(\d+\)$", "", x[0]) == w for x, (_, w) in zip(al, spoken)):
        w0, a0, b0 = al[-1]; m0 = a0 + (b0 - a0) * .55; al[-1] = (w0, a0, m0); al.append((spoken[-1][1], m0, b0))
    if len(al) == len(spoken):
        for (ti, _), (_, a, b) in zip(spoken, al):
            if ti not in tw: tw[ti] = [a, b]
            else: tw[ti][1] = b
        print(s["id"], "aligned", len(al))
    else:
        tot = sum(len(t) + 2 for t in toks); c = 0.05
        for i, t in enumerate(toks):
            L = (D - .1) * (len(t) + 2) / tot; tw[i] = [c, c + L * .85]; c += L
        print(s["id"], "PROPORTIONAL (aligned", len(al), "of", len(spoken), ")")
    return [{"t": t, "a": tw[i][0], "b": tw[i][1]} for i, t in enumerate(toks)], D

INTRO, OUTRO = 0.6, spec.get("outro", 3.8); GAP_SAME, GAP_SCENE = spec.get("gaps", [0.5, 0.7])   # EP17: a Short can ask for tighter gaps   # EP17: 0.5 s within a scene, 0.7 s between scenes (EP15: 0.55 / 0.8), to keep the episode as near 5:00 as the words allow
t = INTRO; segs = []; parts = [("sil", INTRO)]
SEGSFX = []
for i, s in enumerate(spec["segments"]):
    if s.get("silent"): words, d = [], float(s["silent"])     # a picture-only beat: no voice, its own sound effects
    else: words, d = align(s)
    if i:
        g = GAP_SAME if spec["segments"][i - 1]["scene"] == s["scene"] else GAP_SCENE
        if s["scene"] == "nyk": g = 0.8
        if s.get("silent") and spec["segments"][i - 1].get("silent"): g = 0.15   # picture-only shots flow straight on
        g += spec["segments"][i - 1].get("hold", 0)          # a segment can hold its picture a little longer
        parts.append(("sil", g)); t += g
    segs.append({"id": s["id"], "scene": s["scene"], "t0": round(t, 3), "t1": round(t + d, 3), "silent": bool(s.get("silent")), "shots": s.get("shots", []),
                 "words": [{"t": w["t"], "a": round(t + w["a"], 3), "b": round(t + w["b"], 3)} for w in words]})
    parts.append(("sil", d) if s.get("silent") else ("seg", s["id"]))
    for kd, at in s.get("sfx", []):     # EP19: a sound on a word of this segment ("boom", "boom#2", "boom+0.3")
        if isinstance(at, str):
            wd, off = (at.split("+") + ["0"])[:2]; wd, nth = (wd.split("#") + ["1"])[:2]
            hits = [w["a"] for w in words if re.sub(r"[^a-z'\-]", "", w["t"].lower()) == wd]
            if len(hits) < int(nth): print("WARNING sound word not said:", s["id"], at); continue
            at = hits[int(nth) - 1] - .05 + float(off)
        SEGSFX.append((kd, t + at))
    t += d
# EP19/EP20: NO MUSIC IN THE JOURNEY. The journey (countdown -> the first story scene in EP20) has natural sound only (teacher, 26 Nov 2026: "why is there still
# background music playing?"). A music bed (pad_*) inside it stops the build. Music returns, softly, only through "beds" for the world tour and the close.
_js = [x for x in segs if x["scene"] in ("countdown", "povDive")]; _je = [x for x in segs if x["scene"] in ("playground", "eyes")]   # EP25: the journey ends back at normal size on the shore (v2: the scene "fair"; the Shorts: v1's "shore"); 18 Dec 2026: it starts at the dive (no countdown)
_ja, _jb = (_js[0]["t0"], _je[0]["t0"]) if _js and _je else (_js[0]["t0"] if _js else 1e9, 1e9)
_music = sorted({kd for kd, at in SEGSFX if kd.startswith("pad_") and _ja - 1 <= at < _jb})
if _music: sys.exit(f"EP25 build stopped: music bed(s) {_music} in the journey; it has natural sound only (teacher, 26 Nov 2026)")
for _nm, _fa, _fb, _db in spec.get("beds", []):
    _a = [x for x in segs if x["id"] == _fa]; _b = [x for x in segs if x["id"] == _fb]
    if not _a or not _b: continue
    _t, _end = _a[0]["t0"] - .3, _b[0]["t1"] + 1.0
    if _t < _jb - .5: sys.exit("EP25 build stopped: a music bed starts inside the journey")
    _tu = [x for x in segs if x["scene"] in ("turn",)]   # EP25: the turn has no music: a bed that would run into it ends before it
    # 18 Dec 2026 (checker, round 2): the bed holds through the cut into the turn and fades out under its first word (ducked under it by amb25.py),
    # so the cut is never silent and the turn's lines have no music; it was .2 s, and the chunk's own 1 s fade-out left the cut nearly silent
    _lim = _tu[0]["t0"] + .7 if _tu and _a[0]["t0"] < _tu[0]["t0"] < _end else None
    if _lim is None:
        while _t < _end - 2: SEGSFX.append((f"{_nm}@{_db}", _t)); _t += 9.0
    else:   # every 10.5 s chunk ends by _lim, spaced evenly (at most 9 s apart) so the last one ends right on it (it used to be moved earlier, onto the one before)
        _d = _lim - 10.5 - _t; _n = math.ceil(_d / 9.0) if _d > 0 else 0
        for _k in range(_n + 1): SEGSFX.append((f"{_nm}@{_db}", _t + (_d * _k / _n if _n else 0)))
END = round(t + OUTRO, 3)
inputs = []
for kd, v in parts:
    inputs += (["-f", "lavfi", "-t", f"{v:.3f}", "-i", "anullsrc=r=24000:cl=mono"] if kd == "sil" else ["-i", f"{AUD}/{v}.wav"])
fc = "".join(f"[{i}:a]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1,apad,atrim=0:{END}[out]"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y"] + inputs + ["-filter_complex", fc, "-map", "[out]", OUT + "_voice.wav"], check=True)

# captions say acronyms and numbers the way pupils read them ("P S I" -> "PSI", "two point five" -> "2.5")
MERGE = [("Aditya L1", "Aditya-L1"), ("a hundred and fifty million degrees", "150 million °C"), ("a hundred and fifty million kilometres", "150 million km"), ("fifteen million degrees Celsius", "15 million °C"), ("eight minutes and twenty seconds", "8 minutes 20 seconds"), ("One hundred and ninety-two", "192"), ("one hundred and ninety-two", "192"), ("twenty twenty-two", "2022"), ("A thousand years", "1,000 years"), ("Ten thousand", "10,000"), ("A hundred thousand", "100,000"), ("ten times", "10 times"), ("L one", "L1"), ("ninety-five thousand", "95,000"), ("ninety percent", "90%"), ("nineteen sixties", "1960s"), ("nineteen seventies", "1970s"), ("twenty twenty-seven", "2027"), ("fifty years", "50 years"), ("five years", "5 years"), ("early eighties", "early 1980s"), ("six million kilometres", "6 million km"), ("one point five million kilometres", "1.5 million km"), ("forty-five football fields", "45 football fields"), ("sixteen thousand", "16,000"), ("twenty twenty-four", "2024"), ("eight minutes", "8 minutes"), ("eleven to three", "11 am to 3 pm"), ("half an hour", "half an hour"), ("minus ten degrees", "−10 °C"), ("six degrees", "6 °C"), ("eight degrees", "8 °C"), ("Three degrees", "3 °C"), ("fifty grams", "50 g"), ("seven hundred and eighty", "780"), ("ninety-two", "92"), ("nineteen sixty-five", "1965"), ("nineteen ninety-one", "1991"), ("nineteen ninety-two", "1992"), ("twenty thirteen", "2013"), ("twenty twenty-eight", "2028"), ("twenty thirty-five", "2035"), ("twenty twenty-six", "2026"), ("twenty twenty-three", "2023"), ("two point five", "2.5"), ("my E N V", "myENV"),
         ("P S I", "PSI"), ("P M", "PM"), ("N ninety-five", "N95"), ("ten-cent", "10-cent"), ("ten cents", "10 cents"), ("new water", "NEWater"), ("seven hundred and ninety thousand", "790,000"), ("one hundred and ninety-two", "192"), ("nineteen eighty-five", "1985"), ("B C G", "BCG"), ("T B", "TB"), ("nineteen ninety-nine", "1999"), ("nineteen ninety-eight", "1998"), ("H D B", "HDB"), ("six thousand", "6,000"), ("twenty-eight", "28"), ("a thousand", "1,000"), ("one hundred and seventy-six", "176"), ("twelve hundred", "1,200"), ("twenty ten", "2010"), ("twenty twenty-one", "2021"), ("eight inches", "8 inches (20 cm)"), ("thirty-seven degrees", "37 °C"), ("forty degrees", "40 °C"), ("fifty-five degrees", "55 °C"), ("thirty-eight million", "38 million"), ("twenty-three", "23"), ("twenty sixteen", "2016"), ("twenty twenty-five", "2025"), ("ten weeks", "10 weeks"), ("four weeks", "4 weeks"), ("four degrees Celsius", "4 °C"), ("four degrees", "4 °C"), ("zero degrees Celsius", "0 °C"), ("zero degrees", "0 °C"), ("nineteen degrees", "19 °C"), ("twenty twenty-six", "2026"), ("forty days", "40 days"), ("ten thousand", "10,000"), ("eleven thousand", "11,000"), ("one hundred percent", "100%"), ("one hundred", "100")]   # EP17 + EP19 + EP20 + EP25
def capwords(ws):
    out, i = [], 0
    while i < len(ws):
        for src, dst in MERGE:
            n = len(src.split()); seq = ws[i:i + n]
            if len(seq) == n and " ".join(re.sub(r"[.,?!:;]+$", "", w["t"]) for w in seq).lower() == src.lower():
                tail = re.search(r"[.,?!:;]*$", seq[-1]["t"]).group(0)
                out.append({"t": dst + tail, "a": seq[0]["a"], "b": seq[-1]["b"]}); i += n; break
        else: out.append(ws[i]); i += 1
    return out
chunks = []; owner = []
for si, s in enumerate(segs):
    if s["scene"] == "nyk": continue                      # the big title says it
    cur = []
    for w in capwords(s["words"]):
        cur.append(w)
        if w["t"][-1] in ".,?!" or len(cur) >= 5: chunks.append(cur); owner.append(si); cur = []
    if cur: chunks.append(cur); owner.append(si)
# no caption flashes: a chunk on screen for under 0.55 s joins a neighbour in the same line (at most 7 words, and short
# enough for the pill to keep 40 px clear of the frame edges: 33 letters in a Short, 46 in the episode)
LIM = 33 if "short" in os.path.basename(OUT) else 46
_len = lambda c: sum(len(w["t"]) + 1 for w in c)
for i in range(len(chunks) - 1, -1, -1):           # split a chunk that is too wide for the frame
    c = chunks[i]
    if _len(c) > LIM and len(c) > 1:
        k = min(range(1, len(c)), key=lambda k: abs(_len(c[:k]) - _len(c[k:]))); chunks[i:i + 1] = [c[:k], c[k:]]; owner[i:i + 1] = [owner[i]] * 2
def _dur(i):
    nxt = chunks[i + 1][0]["a"] if i + 1 < len(chunks) else 1e9
    return min(nxt, chunks[i][-1]["b"] + .7) - chunks[i][0]["a"]
_stuck = set()
while True:
    short = [i for i in range(len(chunks)) if _dur(i) < .55 and id(chunks[i][0]) not in _stuck]
    if not short: break
    i = min(short, key=_dur); c = chunks[i]
    prv = i > 0 and owner[i - 1] == owner[i] and len(chunks[i - 1]) + len(c) <= 7 and _len(chunks[i - 1] + c) <= LIM
    nxt = i + 1 < len(chunks) and owner[i + 1] == owner[i] and len(chunks[i + 1]) + len(c) <= 7 and _len(chunks[i + 1] + c) <= LIM
    if prv and (chunks[i - 1][-1]["t"][-1] not in ".?!" or not nxt): chunks[i - 1] += c; del chunks[i]; del owner[i]
    elif nxt: chunks[i + 1] = c + chunks[i + 1]; del chunks[i]; del owner[i]
    else: _stuck.add(id(c[0]))
caps = []
for i, c in enumerate(chunks):
    nxt = chunks[i + 1][0]["a"] - .06 if i + 1 < len(chunks) else c[-1]["b"] + .6
    caps.append({"t0": round(c[0]["a"] - .06, 3), "t1": round(min(nxt, c[-1]["b"] + .7), 3), "w": c})
cues = {}
for s in segs:
    cs = {}
    for w in s["words"]:
        kk = re.sub(r"[^a-z'\-]", "", w["t"].lower().replace("ñ", "n")); n = 1   # EP13
        while f"{kk}#{n}" in cs: n += 1
        cs[f"{kk}#{n}"] = w["a"]
        if n == 1: cs[kk] = w["a"]
    cs["_t0"] = s["t0"]; cs["_t1"] = s["t1"]; cues[s["id"]] = cs
for s in spec["segments"]:
    for w, *_ in s.get("shots", []):
        if w not in cues.get(s["id"], {}): print("WARNING shot word not said:", s["id"], w)
kws = [{"t": cues[sid][w], "label": lab, "col": col} for sid, w, lab, col in spec.get("kws", [])]
scenes = []
for s in segs:
    if not scenes or scenes[-1]["scene"] != s["scene"]: scenes.append({"scene": s["scene"], "t0": s["t0"], "t1": s["t1"]})
    else: scenes[-1]["t1"] = s["t1"]
nyk = next((s["t0"] for s in segs if s["scene"] == "nyk"), END - 3)
json.dump({"END": END, "segs": [{k: v for k, v in s.items() if k != "words"} for s in segs], "caps": caps, "cues": cues, "kws": kws,
           "scenes": scenes, "spec": {k: v for k, v in spec.items() if k != "segments"}}, open(OUT + "_tl.json", "w"))

SIL = {s["scene"] for s in spec["segments"] if s.get("silent")}
ev = [("pop", k["t"]) for k in kws] + [("whoosh", s["t0"] - .35) for s in scenes[1:] if s["scene"] not in SIL] + [("ding", nyk), ("tada", nyk + .05)] + SEGSFX
src = {"pop": "sine=f=880:d=0.12,volume=0.5,afade=t=out:st=0.02:d=0.1,asetrate=44100*1.2,aresample=44100",
       "whoosh": "anoisesrc=d=0.5:c=pink:a=0.25,bandpass=f=1200:w=900,afade=t=in:d=0.15,afade=t=out:st=0.2:d=0.3",
       "ding": "sine=f=1318:d=0.6,volume=0.35,afade=t=out:st=0.05:d=0.55",
       "tada": "aevalsrc=0.18*sin(2*PI*784*t)*exp(-3*t)+0.15*sin(2*PI*988*t)*exp(-3*t)+0.15*sin(2*PI*1175*t)*exp(-3*t):s=44100:d=1.2",
       # picture-only beats (the hero journey): what each process sounds like
       "rumble": "anoisesrc=d=4.5:c=brown:a=0.5,lowpass=f=160,afade=t=in:d=0.8,afade=t=out:st=3.6:d=0.9",
       "bubble": "aevalsrc=0.35*sin(2*PI*(500+900*t)*t)*exp(-14*t):s=44100:d=0.35",
       "drill": "anoisesrc=d=2:c=brown:a=0.45,lowpass=f=500,tremolo=f=14:d=0.9,afade=t=out:st=1.5:d=0.5",
       "splash": "anoisesrc=d=0.7:c=white:a=0.3,highpass=f=900,afade=t=in:d=0.05,afade=t=out:st=0.1:d=0.6",
       "hiss": "anoisesrc=d=1.2:c=white:a=0.18,highpass=f=3000,afade=t=in:d=0.2,afade=t=out:st=0.7:d=0.5",
       "hum": "aevalsrc=0.16*sin(2*PI*70*t)+0.08*sin(2*PI*140*t):s=44100:d=5.2,afade=t=in:d=0.8,afade=t=out:st=4.2:d=1",
       "ping": "aevalsrc=0.3*sin(2*PI*1568*t)*exp(-4*t):s=44100:d=1.2",
       "roar": "anoisesrc=d=5.5:c=pink:a=0.4,lowpass=f=700,afade=t=in:d=0.4,afade=t=out:st=4.6:d=0.9",
       "whirr": "aevalsrc=0.16*sin(2*PI*(90+60*t)*t)+0.06*sin(2*PI*(270+180*t)*t):s=44100:d=4,afade=t=out:st=3.2:d=0.8",
       "buzz": "aevalsrc=0.12*sin(2*PI*100*t)+0.07*sin(2*PI*200*t)+0.04*sin(2*PI*300*t):s=44100:d=2.6,afade=t=in:d=0.2,afade=t=out:st=2:d=0.6",
       "zap": "aevalsrc=0.25*sin(2*PI*(2400-1800*t/0.4)*t)*exp(-5*t):s=44100:d=0.4",
       "click": "aevalsrc=0.6*sin(2*PI*2200*t)*exp(-180*t):s=44100:d=0.06",
       "chime": "aevalsrc=0.16*sin(2*PI*1046*t)*exp(-2*t)+0.12*sin(2*PI*1568*t)*exp(-2.4*t):s=44100:d=2",
       "cough": "anoisesrc=d=0.4:c=pink:a=0.55,bandpass=f=650:w=500,afade=t=in:d=0.02,afade=t=out:st=0.08:d=0.3",
       "crackle": "anoisesrc=d=2.6:c=white:a=0.12,highpass=f=2500,tremolo=f=23:d=1,afade=t=in:d=0.3,afade=t=out:st=2:d=0.6",
       "breath": "anoisesrc=d=1.8:c=pink:a=0.28,bandpass=f=900:w=800,afade=t=in:d=0.8,afade=t=out:st=0.9:d=0.9",
       "rain": "anoisesrc=d=5:c=white:a=0.16,highpass=f=900,lowpass=f=7000,afade=t=in:d=0.6,afade=t=out:st=4:d=1",
       "boom": "anoisesrc=d=1.8:c=brown:a=0.9,lowpass=f=140,afade=t=in:d=0.02,afade=t=out:st=0.2:d=1.6",
       "rush": "anoisesrc=d=4:c=pink:a=0.35,bandpass=f=900:w=700,afade=t=in:d=1.2,afade=t=out:st=3:d=1",
       "flash": "anoisesrc=d=1:c=white:a=0.3,lowpass=f=4000,afade=t=in:d=0.01,afade=t=out:st=0.05:d=0.9",
       "deep": "anoisesrc=d=5:c=brown:a=0.4,lowpass=f=300,tremolo=f=0.4:d=0.6,afade=t=in:d=0.8,afade=t=out:st=4:d=1",
       "wind": "anoisesrc=d=6:c=pink:a=0.32,bandpass=f=420:w=300,tremolo=f=0.6:d=0.5,afade=t=in:d=0.8,afade=t=out:st=5:d=1"}
# A name with a file sfx/<name>.wav (made by sfx_lib.py) plays that file; any other name plays its one-line ffmpeg sound above.
# The wav files are not in git: a fresh checkout makes them once (about 6 s; same sounds every time).
_here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # EP13: the shared sfx library
if not os.path.isdir(os.path.join(_here, "sfx")) or not os.listdir(os.path.join(_here, "sfx")):
    print("making the sound library (sfx_lib.py)"); subprocess.run([sys.executable, os.path.join(_here, "sfx_lib.py")], check=True, cwd=_here)
SFX = os.path.join(_here, "sfx")
wavof = lambda kd: os.path.join(SFX, kd.split("@")[0] + ".wav")   # EP19: "name@-6" = the sound 6 dB quieter
for kd in sorted({kd for kd, _ in ev if not os.path.exists(wavof(kd)) and kd.split("@")[0] not in src}): print("WARNING no such sound, left out:", kd)
ev = [(kd, tt) for kd, tt in ev if os.path.exists(wavof(kd)) or kd.split("@")[0] in src]
def track(ev, path):
    if not ev: ev = [("pop", END + 5)]                      # nothing to play: still write a (silent) track
    inputs, fl = [], []
    for i, (kd, tt) in enumerate(ev):
        inputs += ["-i", wavof(kd)] if os.path.exists(wavof(kd)) else ["-f", "lavfi", "-i", src[kd.split("@")[0]]]
        vol = f",volume={float(kd.split('@')[1])}dB" if "@" in kd else ""     # EP19
        fl.append(f"[{i}:a]aformat=sample_rates=44100:channel_layouts=mono{vol},adelay={int(max(0, tt) * 1000)}:all=1[e{i}]")
    # sounds that overlap are added together; the limiter only acts if the sum would clip
    fl.append("".join(f"[e{i}]" for i in range(len(ev))) + f"amix=inputs={len(ev)}:normalize=0,alimiter=limit=0.94:attack=3:release=80:level=false:latency=true,apad,atrim=0:{END}[out]")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y"] + inputs + ["-filter_complex", ";".join(fl), "-map", "[out]", path], check=True)
# 18 Dec 2026 (checker, round 2): the music beds on their own track (amb25.py ducks it under the voices and adds it to <V>_sfx.wav); always written,
# silent when there is no music, so amb25.py never picks up an old one
track([x for x in ev if not x[0].startswith("pad_")], OUT + "_sfx.wav"); track([x for x in ev if x[0].startswith("pad_")], OUT + "_music.wav")
print("END", END); [print(" ", x["scene"], x["t0"], x["t1"]) for x in scenes]
