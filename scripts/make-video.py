"""Renders Bouquet hero loop + campaign film from the licensed (face-free) stills in public/assets/images.
Usage: FFMPEG=/path/to/ffmpeg python scripts/make-video.py
Outputs to public/videos/. No audio. Ken Burns zoom + soft cross-dissolves, no faces."""
import os, subprocess, tempfile, shutil
from PIL import Image, ImageDraw, ImageFont
FF = os.environ.get('FFMPEG', 'ffmpeg'); IMG = 'public/assets/images'; OUT = 'public/videos'
BG = (28, 18, 16)
SCENES = [('details/detail-red-border', .5), ('products/lehenga-red-walk', .35), ('details/detail-tassels', .5), ('products/tulle-twirl', .5), ('hero/hero-back-lehenga', .5)]
SD, XF, FPS = 2.8, .7, 25

def crop_to(path, w, h, fy):
    im = Image.open(path).convert('RGB'); ar = w / h
    if im.width / im.height > ar: nw = int(im.height * ar); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else: nh = int(im.width / ar); y = int((im.height - nh) * fy); im = im.crop((0, y, im.width, y + nh))
    return im.resize((w * 2, h * 2), Image.LANCZOS)

def fade_png(cw, ch, mode, px, py, pw, ph, path):
    im = Image.new('RGBA', (cw, ch), BG + (0,)); d = ImageDraw.Draw(im)
    if mode == 'h':   # solid dark left of panel, feathering into the panel
        for x in range(cw):
            a = 255 if x <= px else max(0, int(255 * (1 - (x - px) / (pw * .45))))
            d.line([(x, 0), (x, ch)], fill=BG + (a,))
    else:             # solid dark below panel, feathering upward
        for y in range(ch):
            a = 255 if y >= py + ph else max(0, int(255 * (1 - (py + ph - y) / (ph * .45))))
            d.line([(0, y), (cw, y)], fill=BG + (a,))
    im.save(path)

def endcard(cw, ch, path):
    im = Image.new('RGB', (cw, ch), (67, 23, 29)); d = ImageDraw.Draw(im); F = 'C:/Windows/Fonts/'
    big = ImageFont.truetype(F + 'BOD_R.TTF', int(ch * .16)); mid = ImageFont.truetype(F + 'BOD_I.TTF', int(ch * .05)); sm = ImageFont.truetype(F + 'BOD_R.TTF', int(ch * .028))
    def c(t, f, y, fill, sp=0):
        w = sum(d.textlength(ch_, font=f) + sp for ch_ in t) - sp; x = (cw - w) / 2
        for ch_ in t: d.text((x, y), ch_, font=f, fill=fill); x += d.textlength(ch_, font=f) + sp
    ivory = (245, 240, 232); c('BOUQUET', big, ch * .30, ivory, int(ch * .008)); c('THE ETHNIC EDIT', sm, ch * .53, (220, 205, 186), int(ch * .012)); c('Discover the art of dressing.', mid, ch * .66, ivory)
    im.save(path)

def render(name, cw, ch, panel, mode, end, fmt):
    tmp = tempfile.mkdtemp(); px, py, pw, ph = panel; inputs = []; fc = []
    bg = Image.new('RGB', (cw, ch), BG); bg.save(f'{tmp}/bg.png'); fade_png(cw, ch, mode, px, py, pw, ph, f'{tmp}/fade.png')
    n = len(SCENES) + (1 if end else 0); idx = 0
    cmd = [FF, '-y', '-loglevel', 'error', '-loop', '1', '-t', '3', '-i', f'{tmp}/bg.png', '-loop', '1', '-t', '1', '-i', f'{tmp}/fade.png']
    for i, (s, fy) in enumerate(SCENES):
        crop_to(f'{IMG}/{s}-1400.webp', pw, ph, fy).save(f'{tmp}/s{i}.png'); cmd += ['-i', f'{tmp}/s{i}.png']
    frames = int(SD * FPS)
    for i in range(len(SCENES)):
        z = f"if(eq(on,0),1,min(zoom+{0.11 / frames:.6f},1.11))" if i % 2 == 0 else f"if(eq(on,0),1.11,max(zoom-{0.11 / frames:.6f},1))"
        fc.append(f"[{i + 2}:v]zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={pw}x{ph}:fps={FPS},format=yuv420p,setsar=1[p{i}]")
        fc.append(f"[0:v]trim=duration={SD},setpts=PTS-STARTPTS,fps={FPS},format=yuv420p[b{i}]")
        fc.append(f"[b{i}][p{i}]overlay={px}:{py}:shortest=1[o{i}]")
    cur = 'o0'
    for i in range(1, len(SCENES)):
        fc.append(f"[{cur}][o{i}]xfade=transition=fade:duration={XF}:offset={round(i * (SD - XF), 2)}[x{i}]"); cur = f'x{i}'
    total = len(SCENES) * SD - (len(SCENES) - 1) * XF
    fc.append(f"[1:v]format=rgba,fps={FPS}[fd]"); fc.append(f"[{cur}]format=rgba[cv]"); fc.append(f"[cv][fd]overlay=0:0:shortest=0,format=yuv420p[lay]"); cur = 'lay'
    if end:
        endcard(cw, ch, f'{tmp}/end.png'); cmd += ['-loop', '1', '-t', '3.4', '-i', f'{tmp}/end.png']
        fc.append(f"[{len(SCENES) + 2}:v]fps={FPS},format=yuv420p,setsar=1[e]"); fc.append(f"[{cur}][e]xfade=transition=fade:duration=0.9:offset={round(total - .9, 2)},format=yuv420p[fin]"); cur = 'fin'; total += 3.4 - .9
    else:
        fc.append(f"[{cur}]fade=t=in:d=0.5,fade=t=out:st={round(total - .5, 2)}:d=0.5[fin]"); cur = 'fin'
    codec = ['-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-movflags', '+faststart', '-profile:v', 'high'] if fmt == 'mp4' else ['-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1']
    out = f'{OUT}/{name}.{fmt}'
    subprocess.run(cmd + ['-filter_complex', ';'.join(fc), '-map', f'[{cur}]', '-t', str(round(total, 2)), '-an', '-r', str(FPS)] + codec + [out], check=True)
    print(name, fmt, round(total, 1), 's', os.path.getsize(out) // 1024, 'KB'); shutil.rmtree(tmp)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    D = (1280, 720, (480, 0, 800, 720), 'h'); M = (720, 1280, (0, 0, 720, 1000), 'v')
    for fmt in ('mp4', 'webm'):
        render('bouquet-hero-loop', *D[:2], D[2], D[3], False, fmt)
    render('bouquet-hero-loop-mobile', 540, 960, (0, 0, 540, 750), 'v', False, 'mp4')
    render('bouquet-campaign', *D[:2], D[2], D[3], True, 'mp4'); render('bouquet-campaign', *D[:2], D[2], D[3], True, 'webm')
