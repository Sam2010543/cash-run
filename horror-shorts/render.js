// Renders build/<series>_<episode>/timeline.json to out/<series>_<episode>.mp4 (1080x1920, 30 fps).
// Usage: node render.js <series> <episode>                 full video
//        node render.js <series> <episode> --sheet         one still per line -> build/<..>/sheet.jpg (quick visual check)
//        node render.js <series> <episode> --stills 1.5,7  stills at given seconds -> build/<..>/stills/
// env WORKERS=n (default 4) sets parallel browser pages.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

(async () => {
  const [series, episode] = process.argv.slice(2);
  const name = `${series}_${episode}`;
  const dir = path.join(__dirname, 'build', name);
  const tl = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json')));
  const FPS = 30, total = Math.ceil(tl.duration * FPS), WORKERS = +(process.env.WORKERS || 4);
  const sheet = process.argv.includes('--sheet'), si = process.argv.indexOf('--stills');
  const still = sheet || si > 0;
  const frames = path.join(dir, still ? 'stills' : 'frames');
  fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames, { recursive: true });

  const browser = await chromium.launch();
  const open = async (dsf) => {
    const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: dsf });
    page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
    page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
    await page.goto('file://' + path.join(__dirname, 'scene.html') + '?series=' + series);
    await page.waitForFunction(() => window.READY === true);
    await page.evaluate(t => window.setup(t), tl);
    return page;
  };

  if (still) {
    const page = await open(1);
    const times = sheet ? tl.lines.map(l => +(l.start + (l.end - l.start) * 0.7).toFixed(2)) : process.argv[si + 1].split(',').map(Number);
    for (const [i, t] of times.entries()) {
      await page.evaluate(t => window.render(t), t);
      await page.screenshot({ path: path.join(frames, `s${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 80 });
    }
    await browser.close();
    if (sheet) {
      const cols = 8, rows = Math.ceil(times.length / cols);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', path.join(frames, 's%03d.jpg'),
        '-vf', `scale=300:-2,tile=${cols}x${rows}`, '-frames:v', '1', '-q:v', '4', path.join(dir, 'sheet.jpg')]);
      console.log('wrote', path.join(dir, 'sheet.jpg'), `(${times.length} stills, ${cols} per row, in line order)`);
    }
    return;
  }

  await Promise.all([...Array(WORKERS)].map(async (_, w) => {
    const page = await open(2);
    for (let f = w; f < total; f += WORKERS) {
      await page.evaluate(t => window.render(t), f / FPS);
      await page.screenshot({ path: path.join(frames, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 });
    }
  }));
  await browser.close();

  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const out = path.join(__dirname, 'out', name + '.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(frames, 'f%05d.jpg'),
    '-i', path.join(dir, 'audio.wav'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  fs.rmSync(frames, { recursive: true, force: true });
  console.log('wrote', out);
})();
