"""把网页用到的字做成小字体文件。改了文字以后运行：
   node build.mjs && python3 scripts/fonts.py <字体文件夹>
字体来自 npm 包 @expo-google-fonts/noto-{sans,serif}-{sc,jp}（SIL OFL 1.1）。需要 fonttools 和 brotli。"""
import glob, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

SRC = sys.argv[1]
ASCII = ''.join(map(chr, range(32, 127))) + '，。、；：？！（）「」『』“”‘’…–—・｜©¥％'
KANA = ''.join(map(chr, range(0x3041, 0x30FF)))
for lang, sc in (('zh', 'SC'), ('ja', 'JP')):
    files = [f for f in glob.glob('dist/**/*.html', recursive=True) if ('ja' in f.split('/')[1]) == (lang == 'ja')]
    text = ''.join(open(f, encoding='utf-8').read() for f in files)
    chars = ''.join(sorted(set(text) | set(ASCII) | (set(KANA) if lang == 'ja' else set('日本語'))))
    css = []
    for fam, weights in (('sans', (400, 700, 900)), ('serif', (400, 700))):
        for w in weights:
            path = glob.glob(f'{SRC}/**/Noto{fam.title()}{sc}_{w}*.ttf', recursive=True)[0]
            use = 'colsum' if w == 900 else chars
            opt = subset.Options(flavor='woff2', layout_features=['*'], hinting=False)
            font = subset.load_font(path, opt)
            s = subset.Subsetter(opt); s.populate(text=use); s.subset(font)
            out = f'public/assets/fonts/{lang}-{fam}-{w}.woff2'
            subset.save_font(font, out, opt)
            css.append(f"@font-face {{ font-family: 'colsum {fam}'; font-weight: {w}; font-display: swap; src: url(/assets/fonts/{lang}-{fam}-{w}.woff2) format('woff2'); }}")
    fall = {'zh': ("'PingFang SC', 'Microsoft YaHei', sans-serif", "'Songti SC', SimSun, serif"),
            'ja': ("'Hiragino Sans', 'Yu Gothic', Meiryo, sans-serif", "'Hiragino Mincho ProN', 'Yu Mincho', serif")}[lang]
    css.append(f":root {{ --sans: 'colsum sans', {fall[0]}; --serif: 'colsum serif', {fall[1]}; }}")
    open(f'public/assets/fonts-{lang}.css', 'w').write('\n'.join(css) + '\n')
    print(lang, len(chars), 'chars')
