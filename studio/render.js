/* Rendu des publications : node render.js [fr|en] [ids séparés par des virgules] [--pdf]
   → ../exports/<lang>/<id>.png à la taille réelle (1080 × 1350 ou 1080 × 1920)
   → ../exports/MTC_templates_<lang>.pdf (pages vectorielles, texte éditable, importables dans Canva) avec --pdf */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const lang = process.argv[2] || 'fr';
const ids = (process.argv[3] && !process.argv[3].startsWith('--')) ? process.argv[3] : '';
const wantPdf = process.argv.includes('--pdf');
const scale = process.argv.includes('--2x') ? 2 : 1;
(async () => {
  const out = path.join(__dirname, '..', 'exports', lang); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: scale });
  const p = await ctx.newPage();
  const url = 'file://' + path.join(__dirname, 'index.html') + `?export=1&lang=${lang}` + (ids ? `&id=${ids}` : '');
  await p.goto(url); await p.waitForFunction('window.READY === true'); await p.waitForTimeout(400);
  const qa = await p.evaluate('window.QA'); if (qa.length) console.log('QA:\n' + qa.join('\n'));
  const pages = await p.$$('.page');
  for (const el of pages) { const id = await el.getAttribute('data-id'); await el.screenshot({ path: path.join(out, id + '.png') }); }
  console.log(`${pages.length} visuels → ${out}`);
  if (wantPdf) {
    const pdfPage = await ctx.newPage();
    await pdfPage.goto(url); await pdfPage.waitForFunction('window.READY === true');
    await pdfPage.addStyleTag({ content: '@page{size:1080px 1350px;margin:0} .page.story{display:none}' });
    await pdfPage.pdf({ path: path.join(__dirname, '..', 'exports', `MTC_templates_${lang}_4x5.pdf`), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true });
    await pdfPage.addStyleTag({ content: '@page{size:1080px 1920px;margin:0} .page{display:none} .page.story{display:block}' });
    await pdfPage.pdf({ path: path.join(__dirname, '..', 'exports', `MTC_templates_${lang}_stories.pdf`), width: '1080px', height: '1920px', printBackground: true, preferCSSPageSize: true });
    console.log('PDF exportés');
  }
  await b.close();
})();
