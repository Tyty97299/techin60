import json, sys
from pathlib import Path

SLUGS = """exag-wifi-satellite exag-watch-windfarm exag-phone-arctic exag-screen-carwash exag-password-supercomputer whatif-morse-internet whatif-data-instant whatif-million-x-computer explainer-fingerprint-sensor explainer-cloud-where""".split()
TARGET = 65.0
bad = 0
for slug in SLUGS:
    ep_p = Path('src/episodes') / f'{slug}.json'
    mn_p = Path('src/episodes/generated') / f'{slug}.audio.json'
    ep = json.loads(ep_p.read_text())
    mn = json.loads(mn_p.read_text())
    need = {}
    for sc in ep['scenes']:
        m = mn['scenes'][sc['id']]
        lead = float(sc.get('voiceStart', ep.get('voiceStart', 0.06)))
        tail = float(sc.get('voiceTail', ep.get('voiceTail', 0.1)))
        n = lead + float(m['duration']) + tail
        need[sc['id']] = n
    end = next(s for s in ep['scenes'] if s['type'] == 'endCard')
    body = [s for s in ep['scenes'] if s['type'] != 'endCard']
    end_sec = max(4.0, round(need[end['id']] + 0.05, 2))
    rem = TARGET - end_sec
    s_need = sum(need[s['id']] for s in body)
    # distribute remaining time proportional to each scene's voice length
    extra = rem - s_need
    if extra < -0.01:
        print(f'{slug}: VOICE TOO LONG by {-extra:.2f}s')
        bad += 1
    secs = []
    for s in body:
        sec = need[s['id']] + extra * (need[s['id']] / s_need)
        secs.append(max(need[s['id']] + 0.02, round(sec, 2)))
    # fix rounding drift
    total = sum(secs) + end_sec
    secs[-1] = round(secs[-1] + (TARGET - total), 2)
    end['seconds'] = end_sec
    for s, sec in zip(body, secs):
        s['seconds'] = sec
    ep_p.write_text(json.dumps(ep, indent=2) + '\n')
    total = sum(s['seconds'] for s in ep['scenes'])
    mins = min(s['seconds'] - need[s['id']] for s in body)
    print(f"{slug}: sum={total:.2f}s endcard={end_sec}s slack_min={mins:+.2f}s lengths={[s['seconds'] for s in ep['scenes']]}")
sys.exit(1 if bad else 0)
