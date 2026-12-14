"""Rebuild MP3 files from the original English pronunciation recordings."""
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parent
for src in sorted((root / 'originals').glob('*.ogg')):
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', str(src),
                    '-af', 'loudnorm=I=-18:TP=-2:LRA=7', '-ar', '44100', '-b:a', '96k',
                    str(root / (src.stem + '.mp3'))], check=True)
