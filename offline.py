"""Build the standalone game without external resources."""
import base64
from html import escape
import re
import json
from pathlib import Path

root = Path(__file__).resolve().parent

def embed_font(match):
    font = (root / match[1]).read_bytes()
    return 'url(data:font/woff2;base64,' + base64.b64encode(font).decode() + ')'

css = re.sub(r'url\((.*?)\)', embed_font, (root / 'style.css').read_text())
clips = {
    file.stem: 'data:audio/mpeg;base64,' + base64.b64encode(file.read_bytes()).decode()
    for file in sorted((root / 'speech').glob('*.mp3'))
}
script = (root / 'games.js').read_text().replace(
    "'speech/'+word+'.mp3'", 'pronunciationClips[word]'
)
script = 'const pronunciationClips=' + json.dumps(clips) + ';\n' + script
html = (root / 'index.html').read_text().replace(
    '<link rel="stylesheet" href="style.css?v=5">', '<style>' + css + '</style>'
).replace(
    '<script src="games.js?v=5"></script>', '<script>' + script + '</script>'
)
credits = (root / 'speech/credits.html').read_text().split('<body>')[1].split('</body>')[0]
# Keep the two games' controls, styles and audio separate. Load the frame only on demand.
city = escape((root / 'strazci.html').read_text())
html = html.replace('<main></main>', '<main></main><template id="cityPage">'
                    f'<iframe id="cityFrame" title="Strážci města" allowfullscreen srcdoc="{city}"></iframe></template>')
def embed_source(match):
    path = root / 'speech' / match[1]
    encoded = base64.b64encode(path.read_bytes()).decode()
    return f'href="data:application/octet-stream;base64,{encoded}" download="{path.name}"'

credits = re.sub(r'href="([^"]+)" download(?:="[^"]+")?', embed_source, credits)
html = html.replace('<a href="speech/credits.html">Zdroje nahrávek</a>',
                    '<details><summary>Zdroje nahrávek</summary>' + credits + '</details>')
licenses = '\n'.join(p.read_text() for p in sorted((root / 'fonts').glob('*.txt')))
(root.parent / 'Hravik.html').write_text(html + '\n<!--' + licenses + '-->')
