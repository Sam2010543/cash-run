// Rendert index.html beeld voor beeld naar losse videodelen.
// Gebruik: node build/render.js <werkmap> [fps] [workers]   of   node build/render.js --shots <map> t1 t2 ...
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path');
const page0 = 'file://' + path.join(__dirname, '..', 'index.html');
(async () => {
  const browser = await chromium.launch();
  const open = async () => { const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(page0); return p; };
  if (process.argv[2] === '--shots') {
    const p = await open();
    for (const t of process.argv.slice(4)) { await p.evaluate(ms => seek(ms), t * 1000); await p.screenshot({ path: path.join(process.argv[3], `t${t}.png`) }); }
    return browser.close();
  }
  const work = process.argv[2], fps = +(process.argv[3] || 25), W = +(process.argv[4] || 4);
  const p0 = await open(), total = await p0.evaluate(() => TIMING.total); await p0.close();
  const frames = Math.ceil(total * fps), per = Math.ceil(frames / W);
  await Promise.all([...Array(W)].map(async (_, w) => {
    const p = await open();
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', fps, '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', path.join(work, `part${w}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = w * per; i < Math.min(frames, (w + 1) * per); i++) {
      await p.evaluate(ms => seek(ms), i * 1000 / fps);
      const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }));
  await browser.close(); console.log('frames', frames);
})();
