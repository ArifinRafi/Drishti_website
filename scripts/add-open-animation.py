"""Adds an 'open' animation to the Drishti GLB: the acrylic lid lifts, then the
Jetson board rises. The website scrubs this animation with scroll.
Usage: python3 scripts/add-open-animation.py in.glb out.glb"""
import json, struct, sys

src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read()
jlen, _ = struct.unpack('<I4s', b[12:20])
j = json.loads(b[20:20 + jlen])
o = 20 + jlen
blen, _ = struct.unpack('<I4s', b[o:o + 8])
bin_ = bytearray(b[o + 8:o + 8 + blen])

def node(name):
    return next(i for i, n in enumerate(j['nodes']) if n.get('name') == name)

def add(values, comp, typ, minmax=False):
    while len(bin_) % 4: bin_.append(0)
    off = len(bin_)
    flat = [x for v in values for x in (v if isinstance(v, (list, tuple)) else [v])]
    bin_.extend(struct.pack('<%df' % len(flat), *flat))
    j['bufferViews'].append({'buffer': 0, 'byteOffset': off, 'byteLength': len(flat) * 4})
    acc = {'bufferView': len(j['bufferViews']) - 1, 'componentType': 5126, 'count': len(values), 'type': typ}
    if minmax:
        acc['min'] = [min(values)]; acc['max'] = [max(values)]
    j['accessors'].append(acc)
    return len(j['accessors']) - 1

# Neutral part names: the website does not name the AI module's maker.
for n in j['nodes'] + j['meshes'] + j.get('scenes', []):
    if 'name' in n:
        n['name'] = n['name'].replace('Jetson_Orin_Nano_DevKit', 'AI_Board').replace(' with Jetson Orin Nano', '')
if 'extras' in j.get('asset', {}) and 'title' in j['asset']['extras']:
    j['asset']['extras']['title'] = j['asset']['extras']['title'].replace(' with Jetson Orin Nano', '')

times = [0.0, 0.5, 1.0]
t_acc = add(times, 5126, 'SCALAR', True)
lid = add([(0, 0, 0), (0, 0.07, 0), (0, 0.07, 0)], 5126, 'VEC3')
board = add([(0, 0, 0), (0, 0, 0), (0, 0.032, 0)], 5126, 'VEC3')

j['animations'] = [{
    'name': 'open',
    'samplers': [{'input': t_acc, 'output': lid, 'interpolation': 'LINEAR'},
                 {'input': t_acc, 'output': board, 'interpolation': 'LINEAR'}],
    'channels': [{'sampler': 0, 'target': {'node': node('Acrylic_Lid'), 'path': 'translation'}},
                 {'sampler': 1, 'target': {'node': node('AI_Board'), 'path': 'translation'}}],
}]
while len(bin_) % 4: bin_.append(0)
j['buffers'][0]['byteLength'] = len(bin_)
js = json.dumps(j, separators=(',', ':')).encode()
js += b' ' * ((4 - len(js) % 4) % 4)
total = 12 + 8 + len(js) + 8 + len(bin_)
out = struct.pack('<4sII', b'glTF', 2, total) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\x00') + bytes(bin_)
open(dst, 'wb').write(out)
print('wrote', dst, total, 'bytes')
