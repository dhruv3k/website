"""Transcribe an episode video with word-level timestamps (faster-whisper, CPU).

    python lessons/tools/transcribe.py lessons/kermis.mp4 work/kermis.words.json [model]

model: medium (default, best for Flemish children's speech) | small (faster) | large-v3 (slowest).
Then: python lessons/tools/build_story.py work/kermis.words.json > lessons/kermis/story.js
"""
import sys, json, time
from faster_whisper import WhisperModel
src, out, model = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "medium")
t0 = time.time()
m = WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=8)
prompt = ("Ketnet Junior, een verhaaltje in het Vlaams. Victor, Kaatje, Kamiel. "
          "De dierentuin, het olifantje, de papegaai, de giraf, de aapjes, een ijsje, de slurf.")
segs, info = m.transcribe(src, language="nl", word_timestamps=True, vad_filter=False,
                          beam_size=5, initial_prompt=prompt, condition_on_previous_text=True)
res = []
for s in segs:
    res.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                "words": [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2), "p": round(w.probability, 2)} for w in s.words]})
    print(f"[{s.start:7.1f}] {s.text.strip()}", flush=True)
json.dump({"duration": info.duration, "segments": res}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("DONE", round(time.time() - t0), "s", flush=True)
