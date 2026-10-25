#!/usr/bin/env python3
"""Regenerate the bundled English introductions. Requires espeak and ffmpeg.
No API key, Internet connection, or model downloads are needed.
Existing audio is included, so running this script is optional.
"""
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
for binary in ('espeak', 'ffmpeg'):
    if not shutil.which(binary):
        raise SystemExit(f'{binary} is required only to regenerate narration. Existing MP3 files are already included.')
items = json.loads((ROOT / 'scripts/narration-scripts.json').read_text())
# Keep the runtime transcript and regeneration source in sync.
catalog_path = ROOT / 'src/data/equipment.js'
existing_catalog = catalog_path.read_text()
helpers = existing_catalog[existing_catalog.index('\n\nexport const EQUIPMENT_BY_ID'):]
catalog_path.write_text('// Equipment identities and narration scripts. The supplied GLB is not modified.\n' + 'export const EQUIPMENT = ' + json.dumps(items, indent=2) + helpers)
with tempfile.TemporaryDirectory() as tmp:
    for item in items:
        wav = Path(tmp) / f"{item['id']}.wav"
        target = ROOT / 'public' / item['audio']
        target.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(['espeak', '-v', 'en-us', '-s', '154', '-p', '44', '-a', '145', '-w', str(wav), item['narration']], check=True)
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', str(wav), '-af', 'loudnorm=I=-17:TP=-2:LRA=7', '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '64k', str(target)], check=True)
        print(target.name, flush=True)
print(f'Built {len(items)} English introductions.')
