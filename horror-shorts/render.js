// Renders build/<name>/timeline.json to out/<name>.mp4 (1080x1920, 30 fps).
// Usage: node render.js <name> [--stills t1,t2,...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

(async () => {
  const name = process.argv[2];
  const dir = path.join(__dirname, 'build', name);
  const tl = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json')));
  const FPS = 30, total = Math.ceil(tl.duration * FPS), WORKERS = 4;
  const stillsArg = process.argv.indexOf('--stills');
  const frames = path.join(dir, stillsArg > 0 ? 'stills' : 'frames');
  fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames, { recursive: true });

  const browser = await chromium.launch();
  const open = async (dsf) => {
    const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: dsf });
    page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
    await page.goto('file://' + path.join(__dirname, 'scene.html'));
    await page.evaluate(async t => { await document.fonts.load('900 20px Mont'); await document.fonts.load('800 20px Mont'); window.setup(t); }, tl);
    return page;
  };

  if (stillsArg > 0) {
    const page = await open(1);
    for (const t of process.argv[stillsArg + 1].split(',').map(Number)) {
      await page.evaluate(t => window.render(t), t);
      await page.screenshot({ path: path.join(frames, `t${t.toFixed(1).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 80 });
    }
    await browser.close(); return;
  }

  await Promise.all([...Array(WORKERS)].map(async (_, w) => {
    const page = await open(2);
    for (let f = w; f < total; f += WORKERS) {
      await page.evaluate(t => window.render(t), f / FPS);
      await page.screenshot({ path: path.join(frames, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
  }));
  await browser.close();

  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const out = path.join(__dirname, 'out', name + '.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(frames, 'f%05d.jpg'),
    '-i', path.join(dir, 'audio.wav'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  fs.rmSync(frames, { recursive: true, force: true });
  console.log('wrote', out);
})();
