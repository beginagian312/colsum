"""把网页用到的字做成小字体文件。改了文字以后运行：
   node build.mjs && python3 scripts/fonts.py <字体文件夹> && node build.mjs
字体来自 npm 包 @expo-google-fonts/noto-sans-sc 和 noto-sans-jp（SIL OFL 1.1）；英文大字是 Lexend（SIL OFL 1.1）。需要 fonttools 和 brotli。"""
import glob, sys
from fontTools import subset

pages = glob.glob('dist/**/*.html', recursive=True)
for lang, family in (('zh', 'NotoSansSC'), ('ja', 'NotoSansJP')):
    text = ''.join(open(f, encoding='utf-8').read() for f in pages if (f == 'dist/ja.html' or f.startswith('dist/ja/')) == (lang == 'ja'))
    chars = ''.join(sorted(set(text) | set(map(chr, range(32, 127))) | set('，。、；：？！（）「」『』“”‘’…–—©¥％')))
    for w in (400, 700):
        path = glob.glob(f'{sys.argv[1]}/**/{family}_{w}*.ttf', recursive=True)[0]
        opt = subset.Options(flavor='woff2', layout_features=['*'], hinting=False)
        font = subset.load_font(path, opt)
        s = subset.Subsetter(opt); s.populate(text=chars); s.subset(font)
        subset.save_font(font, f'public/assets/fonts/{lang}-{w}.woff2', opt)
    print(lang, len(chars), 'chars')
