#!/usr/bin/env python3
"""src/ 를 묶어 index.html 을 만든다. 과목 내용은 courses/*.js 로 따로 둔다."""
import pathlib, re
R = pathlib.Path(__file__).parent
src = R / 'src'
t = (src / 'index.tpl.html').read_text()
t = t.replace('/*CSS*/', (src / 'style.css').read_text())
t = t.replace('/*JS_CORE*/', (src / 'core.js').read_text() + '\n' + (src / 'labs.js').read_text() + '\n' + (src / 'labs2.js').read_text() + '\n' + (src / 'labs3.js').read_text() + '\n' + (src / 'labs4.js').read_text() + '\n' + (src / 'labs5.js').read_text() + '\n' + (src / 'labs6.js').read_text() + '\n' + (src / 'labs7.js').read_text() + '\n' + (src / 'labs8.js').read_text() + '\n' + (src / 'labs9.js').read_text() + '\n' + (src / 'labs10.js').read_text() + '\n' + (src / 'games.js').read_text() + '\n' + (src / 'games2.js').read_text() + '\n' + (src / 'games3.js').read_text() + '\n' + (src / 'games4.js').read_text() + '\n' + (src / 'games5.js').read_text() + '\n' + (src / 'games6.js').read_text() + '\n' + (src / 'games7.js').read_text() + '\n' + (src / 'games8.js').read_text() + '\n' + (src / 'games9.js').read_text() + '\n' + (src / 'games10.js').read_text())
order = ['m1', 'm2', 'm3', 'c1', 'c2', 'al', 'ca', 'pr', 'c2b', 'gm']
cs = [c for c in order if (R / 'courses' / f'{c}.js').exists()]
t = t.replace('<!--COURSES-->', '<script src="std/2022.js"></script>\n' + '\n'.join(f'<script src="courses/{c}.js"></script>' for c in cs))
t = t.replace('/*JS_APP*/', (src / 'std.js').read_text() + '\n' + (src / 'sheet.js').read_text() + '\n' + (src / 'app.js').read_text())
(R / 'index.html').write_text(t)
print('index.html', len(t.encode()) // 1024, 'KB, 과목:', cs)
