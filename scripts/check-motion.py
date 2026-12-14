"""Optional online check of the frame map. Parse public source without running it."""
import ast
import json
from pathlib import Path
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
spec = json.loads((root/'src/motion.json').read_text())
posts = json.loads((root/'data/posts.json').read_text())['rows']
pin = next(row['revision'] for row in posts if row['id'] == spec['sourcePost'])
repo = 'MaksZeD/motion-remix'
assert pin['url'] == 'https://github.com/' + repo + '/tree/' + spec['revision']
trees = {}
for file in dict.fromkeys(['film.py'] + [row[3] for row in spec['scenes']]):
    assert file in {'opening.py','studio.py','progress.py','editions.py','finale.py','film.py'}
    url = 'https://raw.githubusercontent.com/' + repo + '/' + spec['revision'] + '/' + file
    with urlopen(Request(url, headers={'User-Agent':'AstraStudies/1.0'}), timeout=25) as response:
        trees[file] = ast.parse(response.read(256000).decode('utf-8'), filename=file).body

def assignment(file, name):
    return next(node.value for node in trees[file] if isinstance(node, ast.Assign)
                and any(getattr(target, 'id', '') == name for target in node.targets))

for key in ['fps','frames']:
    assert ast.literal_eval(assignment('film.py', key.upper())) == spec[key]
assert ast.literal_eval(assignment('editions.py', 'cues')) == spec['prints']
scenes = assignment('film.py','SCENES').elts
assert len(scenes) == len(spec['scenes'])
for code, (first, _, _, file, name, line) in zip(scenes, spec['scenes']):
    value, draw = code.elts
    assert ast.literal_eval(value) == first
    if name == 'insert':
        assert isinstance(draw, ast.Lambda) and draw.body.func.id == 'held'
        assert draw.body.args[0].func.id == 'cut_at'
        held = next(f for f in trees['film.py'] if isinstance(f, ast.FunctionDef) and f.name == 'held')
        assert held.body[-1].value.func.id == name
    else:
        assert draw.id == name
    assert any(isinstance(f, ast.FunctionDef) and f.name == name and f.lineno == line for f in trees[file])
print('Verified frame count, frame rate, seven source locations and 28 print cues at', spec['revision'])
