// Makes cerberus_manual.pdf (everything) and cerberus_windows_guide.pdf (Windows only) from manual.html.
// Run from the site folder; needs playwright-core and Chrome.
const { chromium } = require('playwright-core'), http = require('http'), fs = require('fs'), path = require('path');
(async () => {
  const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  const s = http.createServer((q, r) => fs.readFile(path.join(process.cwd(), decodeURI(q.url.split('?')[0])), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(b); })).listen(0);
  await new Promise(r => s.on('listening', r));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  for (const [on, out, foot] of [['all', 'cerberus_manual.pdf', 'Cerberus user manual'], ['windows', 'cerberus_windows_guide.pdf', 'Cerberus for Windows']]) {
    const p = await b.newPage(); await p.addInitScript(() => { window.addEventListener('beforeprint', e => e.stopImmediatePropagation(), true); });
    await p.goto(`http://localhost:${s.address().port}/manual.html?on=${on}`); await p.waitForTimeout(800);
    await p.evaluate(on => { document.querySelectorAll('.doc details').forEach(d => d.open = true); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); if (on === 'windows') { document.querySelector('.cover .cs').textContent = 'For Windows'; document.querySelector('.cover .cv').innerHTML = 'Windows Beta 1.0.1<br>ghosted.technologies · December 2026'; document.title = 'Cerberus for Windows'; } else document.title = 'Cerberus User Manual'; }, on);
    await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font:7pt sans-serif;color:#777;width:100%;padding:0 .5in;display:flex;justify-content:space-between"><span>${foot}</span><span class="pageNumber"></span></div>`, margin: { top: '.55in', bottom: '.6in', left: '.5in', right: '.5in' }, tagged: true, outline: true });
    console.log(out, fs.statSync(out).size);
  }
  await b.close(); s.close();
})();
