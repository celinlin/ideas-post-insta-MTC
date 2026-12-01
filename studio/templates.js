/* ==========================================================================
   MONEY TALKS CLUB — Bibliothèque de templates
   Chaque template est une fonction (données → HTML). Les données vivent dans content-*.js.
   Grille : X(n) = 72 + 80n  ·  W(n) = 80n − 24  (12 colonnes, pas de 80 px)
   ========================================================================== */
const X = n => 72 + 80 * n, W = n => 80 * n - 24;
const LOGO = c => `assets/logo/mtc-logo-${c}.png`;
const ph = (key, s = {}) => `<div class="ph ${s.cls || ''}" style="left:${s.x ?? 0}px;top:${s.y ?? 0}px;width:${s.w ?? 1080}px;height:${s.h ?? 1350}px;${s.style || ''}"><img src="assets/photos/${key}.jpg" style="object-position:${s.pos || 'center'};${s.imgStyle || ''}"></div>`;
const logo = (c, s = {}) => `<img class="logo ${s.size || ''}" src="${LOGO(c)}" style="${s.style || ''}">`;
const rubric = (name, right = '', s = {}) => `<div class="rubric ${s.bottom ? 'bottom' : ''}" style="${s.style || ''}"><span class="label">${name}</span><span class="rule"></span>${right ? `<span class="folio">${right}</span>` : ''}</div>`;
const fict = (txt, s = '') => `<div class="fict" style="${s}">${txt}</div>`;
const credit = (keys, extra = '') => {
  const arr = (Array.isArray(keys) ? keys : [keys]).map(k => (window.CREDITS && CREDITS[k]) ? CREDITS[k] : k);
  return (window.LANG === 'en' ? 'Photo: ' : 'Photo : ') + arr.join(' · ') + (extra ? ' · ' + extra : '');
};
const swipe = (t, s = '') => `<div class="swipe" style="${s}">${t}</div>`;

const T = {};

/* =========================== A — MAGAZINE COVER =========================== */
/* A1 · Pleine page : la photo porte tout, le titre s'installe dans la zone calme de l'image. */
T.A1 = d => `
${ph(d.photo, { cls: (d.photoCls || '') + (d.titleTop ? ' shade-top-strong' : ' shade-b shade-t'), pos: d.pos })}
${d.rubric ? rubric(d.rubric, d.folio || '', { style: 'color:var(--creme)' }) : ''}
<div class="abs" style="left:${X(0)}px;${d.titleTop ? `top:${d.titleTop}px` : `bottom:${d.titleBottom || 150}px`};width:${W(d.titleCols || 11)}px;color:var(--creme)">
  ${d.kicker ? `<div class="kicker" style="margin-bottom:22px;color:var(--pistache)">${d.kicker}</div>` : ''}
  <h1 class="${d.titleSize || 'd-xl'}" style="color:var(--creme)">${d.title}</h1>
  ${d.deck ? `<p class="deck" style="margin-top:22px;color:var(--pistache);max-width:${W(10)}px">${d.deck}</p>` : ''}
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:60px;color:var(--creme);width:${W(8)}px">${credit(d.photo)}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--creme)') : logo('creme', { size: 's', style: `right:${72}px;bottom:52px` })}`;

/* A2 · Titre derrière le sujet : le mot-clé en très grand, le portrait détouré passe devant. */
T.A2 = d => `
<div class="abs" style="left:0;top:${d.wordTop || 190}px;width:1080px;text-align:center;font-family:var(--f-display);font-size:${d.wordSize || 250}px;line-height:.85;letter-spacing:-.03em;color:var(--${d.wordColor || 'prune'})">${d.word}</div>
<img class="cutout" src="assets/photos/${d.cutout}.png" style="${d.cutStyle}">
${logo(d.logoColor || 'prune', { size: 's', style: `left:${X(0)}px;top:56px` })}
${d.rubricTop ? `<div class="label abs" style="right:72px;top:72px;color:var(--${d.wordColor || 'prune'})">${d.rubricTop}</div>` : ''}
<div class="abs" style="left:0;right:0;bottom:0;height:${d.bandH || 420}px;background:var(--${d.band || 'creme'})"></div>
<div class="abs" style="left:${X(0)}px;bottom:${d.titleBottom || 150}px;width:${W(d.titleCols || 9)}px">
  <h1 class="${d.titleSize || 'd-m'}" style="color:var(--${d.titleColor || 'aubergine'})">${d.title}</h1>
  ${d.deck ? `<p class="deck-s" style="margin-top:16px;color:var(--prune)">${d.deck}</p>` : ''}
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--aubergine)">${credit(d.cutoutCredit)}${d.montage ? (window.LANG === 'en' ? ' · Cut-out portrait, background added' : ' · Portrait détouré, fond ajouté') : ''}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : ''}`;

/* A3 · Photo 2/3 + bandeau : couverture de magazine « classique », crédit en marge verticale. */
T.A3 = d => `
${ph(d.photo, { h: d.photoH || 880, cls: d.photoCls || '', pos: d.pos })}
<div class="abs credit" style="left:${1080 - 46}px;top:${(d.photoH || 880) - 20}px;transform:rotate(-90deg);transform-origin:left top;white-space:nowrap;color:var(--creme)">${credit(d.photo)}</div>
<div class="abs" style="left:0;top:${d.photoH || 880}px;width:1080px;bottom:0;background:var(--${d.band || 'creme'})"></div>
${d.rubric ? `<div class="label abs" style="left:${X(0)}px;top:${(d.photoH || 880) + 48}px;color:var(--${d.accent || 'prune'})">${d.rubric}</div>` : ''}
<h1 class="${d.titleSize || 'd-m'} abs" style="left:${X(0)}px;top:${(d.photoH || 880) + (d.rubric ? 96 : 56)}px;width:${W(d.titleCols || 10)}px;color:var(--${d.titleColor || 'aubergine'})">${d.title}</h1>
${logo(d.logoColor || 'prune', { size: 's', style: `right:72px;bottom:52px` })}
${d.swipe ? swipe(d.swipe, 'right:auto;left:72px;color:var(--prune)') : ''}`;

/* =========================== B — EDITORIAL NEWS =========================== */
/* B1 · Photo encadrée, titre factuel en Poppins, « Pourquoi ça compte ». */
T.B1 = d => `
${rubric(d.rubric, d.date)}
${ph(d.photo, { x: X(0), y: 116, w: 936, h: d.photoH || 560, cls: d.photoCls || '', pos: d.pos })}
<div class="credit abs" style="left:${X(0)}px;top:${116 + (d.photoH || 560) + 12}px">${credit(d.photo)}</div>
<h1 class="h-sans abs" style="left:${X(0)}px;top:${116 + (d.photoH || 560) + 66}px;width:${W(11)}px">${d.title}</h1>
<div class="abs" style="left:${X(0)}px;bottom:120px;width:${W(10)}px">
  <div class="label c-prune" style="margin-bottom:14px">${d.whyLabel}</div>
  <p class="body-s">${d.why}</p>
</div>
${logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(8)}px">${d.sources}</div>` : ''}`;

/* B2 · Split : photo pleine hauteur à gauche (5 col.), dépêche sur aplat à droite. */
T.B2 = d => `
${ph(d.photo, { w: 456, cls: d.photoCls || '', pos: d.pos })}
<div class="abs" style="left:456px;top:0;right:0;bottom:0;background:var(--${d.bg || 'prune'})"></div>
<div class="abs" style="left:${X(6)}px;top:72px;width:${W(6)}px;color:var(--${d.fg || 'pistache'})">
  <div class="label">${d.rubric}</div>
  <div class="folio" style="margin-top:14px;opacity:.85">${d.date}</div>
</div>
<h1 class="d-s abs" style="left:${X(6)}px;top:260px;width:${W(6)}px;color:var(--${d.fg || 'pistache'});font-size:${d.tsize || 60}px">${d.title}</h1>
<div class="abs body-s" style="left:${X(6)}px;bottom:150px;width:${W(6)}px;color:var(--creme)">${d.body}</div>
<div class="credit abs" style="left:24px;bottom:24px;width:420px;color:var(--creme);text-shadow:0 0 8px rgba(0,0,0,.5)">${credit(d.photo)}</div>
${logo(d.fg === 'pistache' || !d.fg ? 'pistache' : 'prune', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* B3 · Photo pleine + carton : le texte dans un carton crème à angles vifs, comme une légende de presse. */
T.B3 = d => `
${ph(d.photo, { cls: d.photoCls || 'bw', pos: d.pos })}
<div class="abs" style="left:${X(0)}px;bottom:72px;width:${W(d.cardCols || 9)}px;background:var(--creme);padding:44px 44px 40px">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="label c-prune">${d.rubric}</span><span class="folio c-prune">${d.date}</span></div>
  <h1 class="h-sans" style="margin-top:26px;font-size:${d.tsize || 54}px">${d.title}</h1>
  <p class="body-s" style="margin-top:22px">${d.body}</p>
  <div class="credit" style="margin-top:22px">${credit(d.photo)}${d.sources ? ' · ' + d.sources : ''}</div>
</div>
${logo('creme', { size: 's', style: 'right:72px;top:56px' })}`;

/* =========================== C — CREATIVE COLLAGE =========================== */
/* C1 · La fente : une bande découpée dans la première image révèle la seconde. */
T.C1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${ph(d.photoA, { x: X(6), y: 0, w: 1080 - X(6), h: 1350, cls: d.clsA || '', pos: d.posA })}
${ph(d.photoB, { x: X(4), y: d.slitY || 760, w: 1080 - X(4), h: d.slitH || 280, cls: d.clsB || '', pos: d.posB })}
<div class="abs label c-prune" style="left:${X(0)}px;top:72px">${d.rubric}</div>
<h1 class="d-l abs" style="left:${X(0)}px;top:150px;width:${W(6) - 8}px;color:var(--prune);font-size:${d.tsize || 80}px">${d.title}</h1>
<p class="deck-s abs" style="left:${X(0)}px;top:${(d.slitY || 760) + (d.slitH || 280) + 36}px;width:${W(5) - 8}px;color:var(--aubergine)">${d.deck}</p>
<div class="credit abs" style="right:24px;bottom:24px;width:${W(5)}px;text-align:right;color:var(--creme);text-shadow:0 0 8px rgba(0,0,0,.7)">Photomontage. ${credit([d.photoA, d.photoB])}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune);right:auto;left:72px') : logo('prune', { size: 's', style: 'left:72px;bottom:52px' })}`;

/* C2 · Tranches décalées : une image d'archive découpée en lamelles verticales, décalées. */
T.C2 = d => {
  const n = 4, sw = 936 / n, offs = d.offs || [0, 70, -40, 120];
  let s = '';
  for (let i = 0; i < n; i++) s += `<div class="ph ${d.cls || 'bw'}" style="left:${72 + i * sw}px;top:${200 + offs[i]}px;width:${sw - 6}px;height:640px"><img src="assets/photos/${d.photo}.jpg" style="width:936px;max-width:none;height:640px;object-fit:cover;object-position:${d.pos || 'center'};margin-left:${-i * sw}px"></div>`;
  return `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
${rubric(d.rubric, '', { style: 'color:var(--prune)' })}
${s}
<h1 class="d-l abs" style="left:${X(0)}px;top:${d.titleTop || 900}px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 84}px">${d.title}</h1>
<p class="deck-s abs" style="left:${X(0)}px;bottom:${d.deckBottom || 110}px;width:${W(9)}px">${d.deck}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${credit(d.photo)}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;
};

/* C3 · Jeu d'échelle : un objet immense, une silhouette minuscule. Toujours signalé comme photomontage. */
T.C3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${ph(d.photo, { x: d.px ?? 0, y: d.py ?? 330, w: d.pw ?? 1080, h: d.phh ?? 760, cls: d.cls || '', pos: d.pos })}
<img class="cutout" src="assets/photos/${d.cutout}.png" style="${d.cutStyle}">
<div class="abs" style="left:0;right:0;top:${d.bandY || 1060}px;bottom:0;background:var(--${d.bg || 'aubergine'})"></div>
${logo('pistache', { size: 's', style: `left:${X(0)}px;top:56px` })}
<div class="label abs c-pistache" style="left:${X(0)}px;top:${(d.bandY || 1060) - 60}px">${d.rubric}</div>
<h1 class="d-l abs" style="left:${X(0)}px;top:150px;width:${W(d.titleCols || 11)}px;color:var(--pistache);font-size:${d.tsize || 96}px">${d.title}</h1>
<p class="deck-s abs" style="left:${X(0)}px;bottom:110px;width:${W(10)}px;color:var(--creme)">${d.deck}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(11)}px;color:var(--creme)">${window.LANG === 'en' ? 'Photomontage' : 'Photomontage, échelle non réaliste'}. ${credit([d.photo, d.cutoutCredit])}</div>`;

/* =========================== D — BOLD TYPOGRAPHY =========================== */
/* D1 · Le signe : un seul glyphe géant porte le concept. */
T.D1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
<div class="abs" style="left:${d.glyphX ?? 200}px;top:${d.glyphY ?? -160}px;font-family:var(--f-display);font-size:${d.glyphSize || 1100}px;line-height:1;color:var(--${d.glyphColor || 'prune'})">${d.glyph}</div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--aubergine)' })}
<h1 class="d-l abs" style="left:${X(0)}px;top:${d.titleTop || 820}px;width:${W(d.titleCols || 10)}px;color:var(--aubergine);font-size:${d.tsize || 90}px">${d.title}</h1>
${d.deck ? `<p class="deck-s abs" style="left:${X(0)}px;bottom:120px;width:${W(9)}px;color:var(--prune)">${d.deck}</p>` : ''}
${d.swipe ? swipe(d.swipe, 'color:var(--aubergine)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* D2 · Le chiffre-mot : un nombre et un mot occupent toute la hauteur, le texte se glisse dans la contre-forme. */
T.D2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
<div class="abs" style="left:${d.numX ?? 20}px;top:${d.numY ?? -40}px;font-family:var(--f-display);font-size:${d.numSize || 1000}px;line-height:.9;color:var(--${d.numColor || 'prune'})">${d.num}</div>
<div class="abs" style="left:${X(d.wordCol ?? 6)}px;top:${d.wordY ?? 200}px;font-family:var(--f-display);font-size:${d.wordSize || 170}px;line-height:.9;color:var(--${d.wordColor || 'aubergine'})">${d.word}</div>
<div class="abs label c-prune" style="left:${X(d.textCol ?? 6)}px;top:${d.labelY ?? 120}px">${d.rubric}</div>
<div class="abs" style="left:${X(d.textCol ?? 6)}px;top:${d.textY ?? 520}px;width:${W(d.textCols ?? 6)}px">
  <p class="h-sans-s" style="font-size:38px">${d.title}</p>
  <p class="body-s" style="margin-top:22px">${d.body}</p>
</div>
<div class="credit abs" style="left:${X(d.textCol ?? 6)}px;bottom:58px;width:${W(d.textCols ?? 6)}px">${d.sources}</div>
${logo('prune', { size: 's', style: 'right:72px;top:56px' })}`;

/* D3 · L'équation : deux mots, un signe, deux définitions en italique. */
T.D3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--pistache)' })}
<div class="abs" style="left:${X(0)}px;top:170px;width:${W(12)}px;color:var(--pistache)">
  <div style="font-family:var(--f-display);font-size:${d.size || 150}px;line-height:.92">${d.a}</div>
  <p class="deck-s" style="margin:18px 0 0 ${X(4) - 72}px;color:var(--creme)">${d.aDef}</p>
  <div style="font-family:var(--f-display);font-size:230px;line-height:.8;margin:28px 0 8px;color:var(--or)">${d.sign}</div>
  <div style="font-family:var(--f-display);font-size:${d.size || 150}px;line-height:.92">${d.b}</div>
  <p class="deck-s" style="margin:18px 0 0 ${X(4) - 72}px;color:var(--creme)">${d.bDef}</p>
</div>
${d.foot ? `<p class="body-s abs" style="left:${X(0)}px;bottom:130px;width:${W(10)}px;color:var(--creme)">${d.foot}</p>` : ''}
${d.swipe ? swipe(d.swipe, 'color:var(--pistache)') : logo('pistache', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* =========================== E — THE BIG NUMBER =========================== */
/* E1 · Le chiffre seul, le contexte en dessous, la source toujours visible. */
T.E1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${rubric(d.rubric, d.folio || '', { style: `color:var(--${d.fg || 'pistache'})` })}
<div class="abs num" style="left:${d.numX ?? 56}px;top:${d.numY ?? 200}px;font-family:var(--f-display);font-size:${d.numSize || 330}px;line-height:.9;letter-spacing:-.03em;color:var(--${d.fg || 'pistache'});white-space:nowrap">${d.num}</div>
${d.unit ? `<div class="abs deck" style="left:${X(d.unitCol ?? 0)}px;top:${d.unitY ?? 520}px;color:var(--${d.unitColor || 'rose'});font-size:56px">${d.unit}</div>` : ''}
<div class="abs" style="left:${X(d.textCol ?? 0)}px;top:${d.textY ?? 700}px;width:${W(d.textCols ?? 9)}px;color:var(--${d.bodyColor || 'creme'})">
  <p class="h-sans-s" style="font-size:42px">${d.title}</p>
  <p class="body-s" style="margin-top:22px;opacity:.95">${d.body}</p>
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--${d.bodyColor || 'creme'})">${d.sources}</div>
${d.swipe ? swipe(d.swipe, `color:var(--${d.fg || 'pistache'})`) : logo(d.logo || 'pistache', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* E2 · Le chiffre et son point de comparaison : deux tailles, une échelle juste. */
T.E2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<div class="abs num" style="left:56px;top:170px;font-family:var(--f-display);font-size:${d.numSize || 250}px;line-height:.9;letter-spacing:-.03em;color:var(--prune);white-space:nowrap">${d.num}</div>
<p class="deck abs" style="left:${X(0)}px;top:${d.deckY || 430}px;width:${W(10)}px;color:var(--aubergine)">${d.deck}</p>
<div class="abs" style="left:${X(0)}px;top:${d.barY || 700}px;width:${W(12)}px">
  ${d.bars.map(b => `<div style="display:flex;align-items:center;gap:20px;margin-bottom:22px">
     <div style="width:${(b.v / d.max) * 700}px;height:${b.hi ? 54 : 40}px;background:var(--${b.hi ? 'prune' : 'rose'})"></div>
     <div><div class="kicker num" style="font-weight:600;font-size:${b.hi ? 30 : 26}px">${b.l}</div><div class="credit" style="opacity:.9">${b.s}</div></div></div>`).join('')}
</div>
<p class="body-s abs" style="left:${X(0)}px;top:${(d.barY || 700) + 330}px;width:${W(9)}px;border-top:2px solid var(--prune);padding-top:18px">${d.body}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* E3 · Le ratio rendu visible : n points, un seul plein. Une donnée, pas une décoration. */
T.E3 = d => {
  let dots = '';
  for (let i = 0; i < d.of; i++) dots += `<span style="display:inline-block;width:${d.dot || 40}px;height:${d.dot || 40}px;border-radius:50%;margin:0 ${d.gap || 9}px ${d.gap || 9}px 0;${i < d.filled ? 'background:var(--prune)' : 'border:2px solid var(--prune);opacity:.55'}"></span>`;
  return `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<div class="abs" style="left:56px;top:150px;font-family:var(--f-display);font-size:${d.numSize || 300}px;line-height:.9;letter-spacing:-.03em;color:var(--prune);white-space:nowrap">${d.num}</div>
<div class="abs" style="left:${X(0)}px;top:${d.dotsY || 500}px;width:${W(12)}px">${dots}</div>
<div class="abs" style="left:${X(0)}px;top:${d.textY || 660}px;width:${W(9)}px">
  <p class="h-sans-s">${d.title}</p>
  <p class="body-s" style="margin-top:22px">${d.body}</p>
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;
};

/* =========================== F — DATA STORY =========================== */
/* F1 · Évolution : histogramme vertical, l'année clé en prune, valeurs écrites sur les barres. */
T.F1 = d => {
  const cw = 936, ch = d.chartH || 560, bw = (cw - (d.data.length - 1) * 18) / d.data.length, max = d.max;
  let bars = '';
  d.data.forEach((p, i) => {
    const h = (p.v / max) * (ch - 70), x = i * (bw + 18), y = ch - h;
    bars += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="${p.hi ? '#66023C' : '#D9B3C2'}"/>
      <text x="${x + bw / 2}" y="${y - 14}" text-anchor="middle" font-size="${p.hi ? 26 : 22}" font-weight="${p.hi ? 600 : 500}" fill="#2A0819">${p.lab}</text>
      <text x="${x + bw / 2}" y="${ch + 36}" text-anchor="middle" font-size="22" font-weight="${p.hi ? 600 : 400}" fill="#2A0819">${p.x}</text>`;
  });
  return `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<h1 class="d-s abs" style="left:${X(0)}px;top:120px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 58}px">${d.title}</h1>
<p class="body-s abs" style="left:${X(0)}px;top:${d.subY || 290}px;width:${W(10)}px">${d.sub}</p>
<svg class="chart abs" style="left:${X(0)}px;top:${d.chartY || 470}px;overflow:visible" width="${cw}" height="${ch + 50}">
  <line class="axis" x1="0" x2="${cw}" y1="${ch}" y2="${ch}" stroke="#2A0819"/>${bars}
</svg>
${d.note ? `<p class="deck-s abs" style="left:${X(0)}px;top:${(d.chartY || 470) + ch + 76}px;width:${W(10)}px;color:var(--prune);font-size:34px">${d.note}</p>` : ''}
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;
};

/* F2 · Comparaison : barres horizontales, étiquettes directes, avertissement méthodologique intégré. */
T.F2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<h1 class="d-s abs" style="left:${X(0)}px;top:120px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 58}px">${d.title}</h1>
<p class="body-s abs" style="left:${X(0)}px;top:${d.subY || 290}px;width:${W(10)}px">${d.sub}</p>
<div class="abs" style="left:${X(0)}px;top:${d.barsY || 480}px;width:${W(12)}px">
${d.data.map(b => `<div style="margin-bottom:44px">
  <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px"><span class="kicker" style="font-weight:600">${b.l}</span><span class="d-s num" style="font-size:48px;color:var(--prune)">${b.lab}</span></div>
  <div style="height:${b.hi ? 30 : 22}px;width:${(b.v / d.max) * 936}px;background:var(--${b.hi ? 'prune' : 'olive'})"></div>
  <div class="credit" style="margin-top:10px;opacity:.95">${b.s}</div></div>`).join('')}
</div>
${d.caveat ? `<div class="abs" style="left:${X(0)}px;bottom:${d.caveatBottom || 120}px;width:${W(11)}px;border-top:2px solid var(--prune);padding-top:16px"><span class="label c-prune">${d.caveatLabel}</span><p class="body-s" style="margin-top:12px;font-size:24px">${d.caveat}</p></div>` : ''}
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* F3 · Chronologie : un axe vertical, des dates en Yeseva, des faits en Poppins. */
T.F3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--pistache)' })}
<h1 class="d-s abs" style="left:${X(0)}px;top:120px;width:${W(11)}px;color:var(--pistache);font-size:${d.tsize || 58}px">${d.title}</h1>
<div class="abs" style="left:${X(0) + 228}px;top:${(d.listY || 330) + 8}px;width:2px;height:${d.lineH || 840}px;background:var(--or);opacity:.7"></div>
<div class="abs" style="left:${X(0)}px;top:${d.listY || 330}px;width:${W(12)}px">
${d.items.map(it => `<div style="display:flex;gap:0;margin-bottom:${d.gap || 40}px">
  <div style="width:229px;flex:none"><div class="d-s num" style="font-size:34px;color:var(--or);line-height:1;white-space:nowrap">${it.d}</div></div>
  <div style="position:relative;padding-left:40px;flex:1"><span style="position:absolute;left:-7px;top:8px;width:16px;height:16px;border-radius:50%;background:var(--or)"></span>
  <div class="kicker" style="color:var(--pistache);font-weight:600">${it.t}</div><div class="body-s" style="color:var(--creme);font-size:25px;margin-top:6px">${it.b}</div></div></div>`).join('')}
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--creme)">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--pistache)') : logo('pistache', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* F4 · Répartition : une barre empilée pleine largeur, lecture directe des parts. */
T.F4 = d => {
  const tot = d.parts.reduce((a, p) => a + p.v, 0);
  return `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<h1 class="d-s abs" style="left:${X(0)}px;top:120px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 58}px">${d.title}</h1>
<div class="abs" style="left:${X(0)}px;top:${d.barY || 330}px;width:936px;display:flex;height:150px">
  ${d.parts.map(p => `<div style="width:${(p.v / tot) * 100}%;background:var(--${p.c});border-right:4px solid var(--${d.bg || 'creme'})"></div>`).join('')}
</div>
<div class="abs" style="left:${X(0)}px;top:${(d.barY || 330) + 174}px;width:936px;display:flex">
  ${d.parts.map(p => `<div style="width:${(p.v / tot) * 100}%;padding-right:18px"><div class="d-s num" style="font-size:52px;color:var(--prune)">${p.lab}</div><div class="kicker" style="font-weight:600;margin-top:6px">${p.l}</div><div class="credit" style="margin-top:4px;opacity:.95">${p.s || ''}</div></div>`).join('')}
</div>
<div class="abs" style="left:${X(0)}px;top:${d.colsY || 720}px;width:936px;display:flex;gap:24px">
  ${d.cols.map(c => `<div style="flex:1;border-top:2px solid var(--aubergine);padding-top:18px"><div class="label c-prune">${c.h}</div><p class="body-s" style="margin-top:14px;font-size:25px">${c.b}</p></div>`).join('')}
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;
};

/* F5 · Avant / après : deux colonnes proportionnelles (surface = valeur). */
T.F5 = d => {
  const s = v => Math.sqrt(v / d.max) * (d.maxSide || 600);
  return `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<h1 class="d-s abs" style="left:${X(0)}px;top:120px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 58}px">${d.title}</h1>
<p class="body-s abs" style="left:${X(0)}px;top:${d.subY || 290}px;width:${W(10)}px">${d.sub}</p>
<div class="abs" style="left:${X(0)}px;bottom:${d.baseBottom || 250}px;display:flex;align-items:flex-end;gap:40px">
 ${d.data.map(p => `<div><div class="d-s num" style="font-size:${p.hi ? 64 : 46}px;color:var(--prune);margin-bottom:10px">${p.lab}</div>
   <div style="width:${s(p.v)}px;height:${s(p.v)}px;background:var(--${p.hi ? 'prune' : 'rose'})"></div>
   <div class="kicker" style="margin-top:14px;font-weight:600">${p.l}</div></div>`).join('')}
</div>
${d.note ? `<p class="deck-s abs" style="left:${X(0)}px;bottom:${(d.baseBottom || 250) + s(Math.min(...d.data.map(p => p.v))) + 130}px;width:${W(4)}px;color:var(--prune);font-size:34px">${d.note}</p>` : ''}
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--prune)') : logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;
};

/* =========================== G — THE CONVERSATION =========================== */
/* G1 · Question sur photo : une scène de table, la question comme une réplique. */
T.G1 = d => `
${ph(d.photo, { cls: (d.photoCls || 'bw') + ' shade-strong', pos: d.pos })}
${logo('creme', { size: 's', style: `left:${X(0)}px;top:56px` })}
<div class="label abs" style="right:72px;top:72px;color:var(--creme)">${d.rubric}</div>
<div class="abs" style="left:${X(0)}px;bottom:${d.qBottom || 220}px;width:${W(d.qCols || 11)}px">
  <div class="quote-mark" style="color:var(--pistache);font-size:200px;height:96px">«</div>
  <h1 class="${d.qsize || 'd-l'}" style="color:var(--creme)">${d.q}</h1>
</div>
<p class="body-s abs" style="left:${X(0)}px;bottom:96px;width:${W(10)}px;color:var(--pistache);font-size:24px">${d.ctx}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:52px;width:${W(11)}px;color:var(--creme)">${credit(d.photo)}</div>`;

/* G2 · Guillemets géants : la question devient l'image. */
T.G2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
<div class="abs" style="left:28px;top:-40px;font-family:var(--f-display);font-size:620px;line-height:1;color:var(--${d.markColor || 'pistache'})">«</div>
<div class="label abs" style="right:72px;top:72px;color:var(--${d.fg || 'pistache'})">${d.rubric}</div>
<h1 class="abs ${d.qsize || 'd-l'}" style="left:${X(0)}px;top:${d.qTop || 470}px;width:${W(11)}px;color:var(--${d.fg || 'pistache'});font-size:${d.qfs || 88}px">${d.q}</h1>
<div class="abs" style="left:${X(0)}px;bottom:${d.ctxBottom || 140}px;width:${W(9)}px;border-top:2px solid var(--${d.fg || 'pistache'});padding-top:20px">
  <p class="body-s" style="color:var(--creme);font-size:25px">${d.ctx}</p>
</div>
${logo(d.logo || 'pistache', { size: 's', style: 'right:72px;bottom:52px' })}
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--creme)">${d.sources}</div>` : ''}`;

/* G3 · Question + définition : la question à gauche, notre « mot de la table » en marge. */
T.G3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
<div class="abs" style="left:${X(8) - 24}px;top:0;bottom:0;width:2px;background:var(--prune);opacity:.6"></div>
<div class="label abs c-prune" style="left:${X(0)}px;top:72px">${d.rubric}</div>
<h1 class="abs d-l" style="left:${X(0)}px;top:${d.qTop || 180}px;width:${W(7) + 10}px;color:var(--prune);font-size:${d.qfs || 92}px">${d.q}</h1>
<div class="abs" style="left:${X(8) + 8}px;top:${d.defTop || 180}px;width:${W(4) - 8}px">
  <div class="label" style="color:var(--olive);letter-spacing:.12em">${d.defLabel}</div>
  <p class="deck-s" style="margin-top:18px;color:var(--aubergine);font-size:36px">${d.def}</p>
  <p class="credit" style="margin-top:20px">${d.defSource}</p>
</div>
<p class="body-s abs" style="left:${X(0)}px;bottom:${d.ctxBottom || 140}px;width:${W(7)}px">${d.ctx}</p>
${logo('prune', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* =========================== H — THE WEEKLY EDIT =========================== */
/* H1 · Couverture-sommaire : le mot du rédacteur en chef et la table des matières de la semaine. */
T.H1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${logo('pistache', { size: 's', style: `left:${X(0)}px;top:56px` })}
<div class="folio abs" style="right:72px;top:72px;color:var(--pistache)">${d.edition}</div>
<h1 class="abs" style="left:${X(0)}px;top:230px;font-family:var(--f-display);font-size:150px;line-height:.9;color:var(--pistache)">${d.title}</h1>
<div class="abs deck" style="left:${X(0)}px;top:530px;color:var(--or);font-size:46px">${d.dates}</div>
<p class="abs body-s" style="left:${X(0)}px;top:620px;width:${W(9)}px;color:var(--creme)">${d.note}</p>
<div class="abs" style="left:${X(0)}px;top:${d.tocY || 870}px;width:${W(12)}px;color:var(--creme)">
${d.toc.map(t => `<div style="display:flex;align-items:baseline;gap:24px;border-top:1.5px solid rgba(226,230,190,.45);padding:16px 0 14px">
  <span class="folio num" style="color:var(--or);width:${W(1)}px">${t.p}</span><span class="kicker" style="flex:1;font-weight:500">${t.t}</span><span class="label" style="font-size:16px;color:var(--pistache)">${t.r}</span></div>`).join('')}
</div>
${d.fict ? fict(d.fict, 'left:72px;bottom:52px;color:var(--or)') : ''}
${swipe(d.swipe || '', 'color:var(--pistache)')}`;

/* H2 · Le sujet de la semaine : photo à fond perdu en haut, analyse courte en bas. */
T.H2 = d => `
${ph(d.photo, { h: 640, cls: d.photoCls || '', pos: d.pos })}
<div class="credit abs" style="left:${X(0)}px;top:652px">${credit(d.photo)}</div>
<div class="abs" style="left:${X(0)}px;top:48px;background:var(--creme);padding:14px 18px 12px"><span class="label c-prune">${d.kicker}</span></div>
<div class="abs d-xl num" style="right:72px;top:${640 - 110}px;color:var(--prune);background:var(--creme);padding:0 20px;font-size:110px">${d.n}</div>
<h1 class="abs d-s" style="left:${X(0)}px;top:716px;width:${W(11)}px;color:var(--prune);font-size:${d.tsize || 54}px">${d.title}</h1>
<div class="abs" style="left:${X(0)}px;top:${d.bodyY || 900}px;width:${W(12)}px;display:flex;gap:24px">
  <p class="body-s" style="flex:1;font-size:25px">${d.colA}</p><p class="body-s" style="flex:1;font-size:25px">${d.colB}</p>
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${swipe(d.swipe || '', 'color:var(--prune)')}`;

/* H3 · Brèves : colonne de journal, filets, chaque brève a son propre poids. */
T.H3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio || '', { style: 'color:var(--prune)' })}
<h1 class="abs d-m" style="left:${X(0)}px;top:120px;color:var(--prune);font-size:72px">${d.title}</h1>
<div class="abs" style="left:${X(0)}px;top:270px;width:${W(12)}px;column-count:2;column-gap:24px;column-fill:auto;height:${d.colH || 900}px">
${d.items.map(it => `<div class="brief" style="break-inside:avoid;margin-bottom:34px"><div style="display:flex;justify-content:space-between"><span class="label c-prune" style="font-size:17px">${it.r}</span><span class="folio" style="font-size:17px">${it.d}</span></div>
 <h3 class="h-sans-s" style="font-size:${it.big ? 36 : 30}px;margin-top:14px">${it.t}</h3><p class="body-s" style="font-size:23px;margin-top:10px">${it.b}</p></div>`).join('')}
</div>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>
${swipe(d.swipe || '', 'color:var(--prune)')}`;

/* =========================== I — EDITORIAL PORTRAIT =========================== */
/* I1 · Portrait N&B à droite, fiche à gauche (nom, rôle, trois repères datés). */
T.I1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${ph(d.photo, { x: X(5) - 24, w: 1080 - X(5) + 24, cls: d.photoCls || 'bw', pos: d.pos })}
<div class="label abs c-prune" style="left:${X(0)}px;top:72px">${d.rubric}</div>
<h1 class="abs d-l" style="left:${X(0)}px;top:150px;width:${W(5)}px;color:var(--prune);font-size:${d.nsize || 96}px">${d.name}</h1>
<p class="abs deck-s" style="left:${X(0)}px;top:${d.roleY || 380}px;width:${W(5) - 20}px">${d.role}</p>
<div class="abs" style="left:${X(0)}px;top:${d.factsY || 640}px;width:${W(5) - 30}px">
${d.facts.map(f => `<div style="border-top:1.5px solid var(--aubergine);padding:14px 0 18px"><div class="d-s num" style="font-size:34px;color:var(--prune)">${f.k}</div><div class="body-s" style="font-size:23px;margin-top:4px">${f.v}</div></div>`).join('')}
</div>
<div class="credit abs" style="right:24px;bottom:24px;color:var(--creme);text-align:right;width:${W(6)}px">${credit(d.photo)}</div>
${logo('creme', { size: 's', style: 'right:72px;top:56px' })}`;

/* I2 · Portrait pleine page couleur, nom en très grand en bas, légende en italique. */
T.I2 = d => `
${ph(d.photo, { cls: (d.photoCls || '') + ' shade-strong', pos: d.pos })}
<div class="label abs" style="left:${X(0)}px;top:72px;color:var(--creme)">${d.rubric}</div>
${logo('creme', { size: 's', style: 'right:72px;top:56px' })}
<h1 class="abs" style="left:${X(0)}px;bottom:${d.nameBottom || 250}px;font-family:var(--f-display);font-size:${d.nsize || 140}px;line-height:.9;color:var(--creme);width:${W(12)}px">${d.name}</h1>
<p class="abs deck-s" style="left:${X(0)}px;bottom:110px;width:${W(10)}px;color:var(--pistache)">${d.caption}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(11)}px;color:var(--creme)">${credit(d.photo)}</div>
${d.swipe ? swipe(d.swipe, 'color:var(--creme)') : ''}`;

/* I3 · Tirage d'archive : la photo posée comme un tirage, sur aplat, avec un récit court. */
T.I3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${ph(d.photo, { x: X(d.pcol ?? 5), y: 120, w: W(d.pcols ?? 7), h: d.ph || 760, cls: d.photoCls || 'bw', pos: d.pos })}
<div class="label abs" style="left:${X(0)}px;top:72px;color:var(--${d.fg || 'pistache'})">${d.rubric}</div>
<div class="credit abs" style="left:${X(d.pcol ?? 5)}px;top:${120 + (d.ph || 760) + 12}px;width:${W(d.pcols ?? 7)}px;color:var(--creme)">${credit(d.photo)}</div>
<h1 class="abs d-m" style="left:${X(0)}px;top:${d.nameY || 150}px;width:${W(5) - 8}px;color:var(--${d.fg || 'pistache'});font-size:${d.nsize || 70}px">${d.name}</h1>
<p class="abs deck-s" style="left:${X(0)}px;top:${d.capY || 560}px;width:${W(5) - 20}px;color:var(--rose);font-size:34px">${d.caption}</p>
<p class="abs body-s" style="left:${X(0)}px;top:${(d.ph || 760) + 190}px;width:${W(11)}px;color:var(--creme);font-size:26px">${d.body}</p>
${logo('pistache', { size: 's', style: 'right:72px;bottom:52px' })}
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--creme)">${d.sources}</div>` : ''}`;

/* =========================== J — COMMUNITY & LIFESTYLE =========================== */
/* J1 · L'invitation : photo de table chaleureuse, informations pratiques composées comme un menu. */
T.J1 = d => `
${ph(d.photo, { h: d.photoH || 830, cls: d.photoCls || 'warm', pos: d.pos })}
<div class="abs" style="left:0;top:${d.photoH || 830}px;right:0;bottom:0;background:var(--${d.bg || 'creme'})"></div>
<div class="abs" style="left:${X(0)}px;top:${(d.photoH || 830) - 40}px;background:var(--${d.bg || 'creme'});padding:26px 34px 0 0">
  <div class="label" style="color:var(--${d.accent || 'olive'})">${d.rubric}</div>
</div>
<h1 class="abs d-l" style="left:${X(0)}px;top:${(d.photoH || 830) + 50}px;color:var(--prune);font-size:${d.tsize || 96}px">${d.title}</h1>
<p class="abs deck-s" style="left:${X(0)}px;top:${(d.photoH || 830) + 170}px;width:${W(7)}px">${d.theme}</p>
<div class="abs" style="left:${X(8)}px;top:${(d.photoH || 830) + 60}px;width:${W(4)}px">
 ${d.info.map(i => `<div style="border-top:1.5px solid var(--aubergine);padding:10px 0 12px"><div class="label" style="font-size:15px;color:var(--${d.accent || 'olive'})">${i.k}</div><div class="kicker" style="font-size:23px;margin-top:6px;font-weight:500">${i.v}</div></div>`).join('')}
</div>
${fict(d.fict, `right:72px;top:56px;color:var(--creme);border-color:var(--creme)`)}
<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(7)}px">${credit(d.photo)}</div>
${logo(d.logo || 'creme', { size: 's', style: `left:${X(0)}px;top:56px` })}`;

/* J2 · Ce qu'on s'est dit : la photo d'ambiance et des fragments de conversation, sans visages identifiables. */
T.J2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${ph(d.photo, { x: 0, y: 0, w: 1080, h: d.photoH || 560, cls: d.photoCls || 'warm', pos: d.pos })}
<div class="abs" style="left:${X(0)}px;top:${(d.photoH || 560) - 60}px;background:var(--${d.bg || 'aubergine'});padding:30px 36px 0 0">
  <div class="label" style="color:var(--${d.accent || 'or'})">${d.rubric}</div>
  <h1 class="d-m" style="color:var(--creme);margin-top:18px;font-size:${d.tsize || 64}px;width:${W(10)}px">${d.title}</h1>
</div>
<div class="abs" style="left:${X(0)}px;top:${d.listY || 830}px;width:${W(12)}px">
 ${d.lines.map((l, i) => `<div style="display:flex;gap:24px;border-top:1.5px solid rgba(203,170,98,.6);padding:18px 0 16px"><span class="d-s" style="font-size:40px;color:var(--${d.accent || 'or'});width:${W(1)}px;line-height:1">${i + 1}</span><p class="deck-s" style="color:var(--creme);font-size:36px;flex:1">${l}</p></div>`).join('')}
</div>
${fict(d.fict, `left:${X(0)}px;bottom:52px;color:var(--${d.accent || 'or'})`)}
<div class="credit abs" style="left:${X(4)}px;bottom:58px;width:${W(6)}px;color:var(--creme)">${credit(d.photo)}</div>
${logo(d.logo || 'or', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* J3 · Le carton d'invitation : aplat de couleur d'événement, photo d'archive en médaillon rectangulaire. */
T.J3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'rose'})"></div>
${ph(d.photo, { x: X(d.pcol ?? 6), y: 0, w: 1080 - X(d.pcol ?? 6), h: d.ph || 1350, cls: d.photoCls || 'bw', pos: d.pos })}
${logo('prune', { size: 's', style: `left:${X(0)}px;top:56px` })}
<div class="label abs c-prune" style="left:${X(0)}px;top:260px">${d.rubric}</div>
<h1 class="abs" style="left:${X(0)}px;top:310px;width:${W(6)}px;font-family:var(--f-display);font-size:${d.tsize || 118}px;line-height:.92;color:var(--prune)">${d.title}</h1>
<p class="abs deck-s" style="left:${X(0)}px;top:${d.themeY || 600}px;width:${W(5) + 20}px;color:var(--aubergine)">${d.theme}</p>
<div class="abs" style="left:${X(0)}px;top:${d.infoY || 900}px;width:${W(5)}px">
 ${d.info.map(i => `<div style="border-top:1.5px solid var(--prune);padding:10px 0 12px"><div class="label" style="font-size:15px;color:var(--prune)">${i.k}</div><div class="kicker" style="font-size:23px;margin-top:6px">${i.v}</div></div>`).join('')}
</div>
${fict(d.fict, `left:${X(0)}px;bottom:52px;color:var(--prune)`)}
<div class="credit abs" style="right:24px;bottom:24px;width:${W(5)}px;text-align:right;color:var(--creme);text-shadow:0 0 6px rgba(0,0,0,.6)">${credit(d.photo)}</div>`;

/* =========================== K — SLIDES INTÉRIEURES (carrousels) =========================== */
/* K1 · Le fait : un intertitre, un paragraphe, une donnée en marge. */
T.K1 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio, { style: `color:var(--${d.rc || 'prune'})` })}
<div class="label abs" style="left:${X(0)}px;top:150px;color:var(--${d.rc || 'prune'})">${d.label}</div>
<h2 class="abs d-m" style="left:${X(0)}px;top:200px;width:${W(d.tcols || 11)}px;color:var(--${d.tc || 'prune'});font-size:${d.tsize || 66}px">${d.title}</h2>
<p class="abs body ${d.drop ? 'dropcap' : ''}" style="left:${X(0)}px;top:${d.bodyY || 470}px;width:${W(d.bcols || 8)}px;color:var(--${d.fg || 'aubergine'})">${d.body}</p>
${d.side ? `<div class="abs" style="left:${X(9)}px;top:${d.bodyY || 470}px;width:${W(3)}px;border-top:2px solid var(--${d.rc || 'prune'});padding-top:16px">
  <div class="d-s num" style="font-size:${d.sideSize || 56}px;color:var(--${d.rc || 'prune'})">${d.side.n}</div><p class="body-s" style="font-size:22px;margin-top:10px;color:var(--${d.fg || 'aubergine'})">${d.side.t}</p></div>` : ''}
${d.photo ? ph(d.photo, { x: d.px ?? X(0), y: d.py ?? 960, w: d.pw ?? 936, h: d.phh ?? 250, cls: d.photoCls || 'bw', pos: d.pos }) + (d.sources ? '' : `<div class="credit abs" style="left:${d.px ?? X(0)}px;top:${(d.py ?? 960) + (d.phh ?? 250) + 10}px">${credit(d.photo)}</div>`) : ''}
${d.foot ? `<p class="abs deck-s" style="left:${X(0)}px;bottom:${d.footBottom || 120}px;width:${W(10)}px;color:var(--${d.rc || 'prune'})">${d.foot}</p>` : ''}
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(10)}px;color:var(--${d.fg || 'aubergine'})">${d.sources}${d.photo ? '<br>' + credit(d.photo) : ''}</div>` : ''}
${swipe(d.swipe || '', `color:var(--${d.rc || 'prune'})`)}`;

/* K2 · L'analyse : une phrase d'attaque en italique, le développement en dessous, une photo en bandeau. */
T.K2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'pistache'})"></div>
${rubric(d.rubric, d.folio, { style: 'color:var(--prune)' })}
<div class="label abs c-prune" style="left:${X(0)}px;top:150px">${d.label}</div>
<p class="abs deck" style="left:${X(0)}px;top:200px;width:${W(11)}px;color:var(--prune);font-size:${d.leadSize || 62}px;line-height:1.06">${d.lead}</p>
<div class="abs" style="left:${X(0)}px;top:${d.bodyY || 560}px;width:${W(12)}px;display:flex;gap:24px">
  <p class="body-s" style="flex:1">${d.colA}</p>${d.colB ? `<p class="body-s" style="flex:1">${d.colB}</p>` : ''}
</div>
${d.photo ? ph(d.photo, { x: 0, y: d.py || 1010, w: 1080, h: 1350 - (d.py || 1010), cls: d.photoCls || 'bw', pos: d.pos }) + `<div class="credit abs" style="left:${X(0)}px;bottom:24px;color:var(--creme);text-shadow:0 0 6px rgba(0,0,0,.6)">${credit(d.photo)}</div>` : ''}
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px">${d.sources}</div>` : ''}
${swipe(d.swipe || '', `color:var(--${d.photo ? 'creme' : 'prune'});${d.photo ? 'bottom:24px' : ''}`)}`;

/* K3 · La citation authentique : guillemets, citation traduite, version originale et date. */
T.K3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${rubric(d.rubric, d.folio, { style: 'color:var(--pistache)' })}
${d.cutout ? `<img class="cutout" src="assets/photos/${d.cutout}.png" style="${d.cutStyle}">` : ''}
<div class="abs quote-mark" style="left:${X(0) - 8}px;top:170px;color:var(--or);font-size:300px">«</div>
<p class="abs" style="left:${X(0)}px;top:330px;width:${W(d.qcols || 8)}px;font-family:var(--f-display);font-size:${d.qsize || 64}px;line-height:1.1;color:var(--pistache)">${d.quote}</p>
<p class="abs credit" style="left:${X(0)}px;top:${d.origY || 800}px;width:${W(7)}px;color:var(--creme);font-size:22px;font-style:italic;opacity:.9">${d.original}</p>
<div class="abs" style="left:${X(0)}px;top:${(d.origY || 800) + 110}px;width:${W(7)}px;border-top:2px solid var(--or);padding-top:16px;color:var(--creme)">
  <div class="kicker" style="font-weight:600">${d.who}</div><div class="body-s" style="font-size:23px;margin-top:6px;opacity:.9">${d.when}</div></div>
<p class="abs body-s" style="left:${X(0)}px;bottom:${d.ctxBottom || 120}px;width:${W(8)}px;color:var(--creme);font-size:24px">${d.ctx}</p>
${d.cutCredit ? `<div class="credit abs" style="right:24px;bottom:24px;width:${W(4)}px;text-align:right;color:var(--creme)">${credit(d.cutCredit)}</div>` : ''}
${swipe(d.swipe || '', 'color:var(--pistache);right:auto;left:72px;bottom:58px')}`;

/* K4 · La liste éditoriale : 2 à 5 points numérotés, filets fins, pas de cartes. */
T.K4 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio, { style: `color:var(--${d.rc || 'prune'})` })}
<div class="label abs" style="left:${X(0)}px;top:150px;color:var(--${d.rc || 'prune'})">${d.label}</div>
<h2 class="abs d-m" style="left:${X(0)}px;top:200px;width:${W(11)}px;color:var(--${d.rc || 'prune'});font-size:${d.tsize || 64}px">${d.title}</h2>
<div class="abs" style="left:${X(0)}px;top:${d.listY || 430}px;width:${W(12)}px">
${d.items.map((it, i) => `<div style="display:flex;gap:24px;border-top:2px solid var(--${d.fg || 'aubergine'});padding:20px 0 ${d.pad || 24}px;color:var(--${d.fg || 'aubergine'})">
 <div style="width:${W(d.kcols || 4)}px;flex:none"><div class="d-s" style="font-size:${d.ks || 36}px;color:var(--${d.rc || 'prune'});line-height:1">${it.k}</div>${it.k2 ? `<div class="kicker num" style="margin-top:8px;font-weight:600">${it.k2}</div>` : ''}</div>
 <p class="body-s" style="flex:1;font-size:${d.fs || 26}px">${it.v}</p></div>`).join('')}
</div>
${d.sources ? `<div class="credit abs" style="left:${X(0)}px;bottom:58px;width:${W(9)}px;color:var(--${d.fg || 'aubergine'})">${d.sources}</div>` : ''}
${swipe(d.swipe || '', `color:var(--${d.rc || 'prune'})`)}`;

/* K5 · L'exemple chiffré (Money 101) : un calcul posé comme sur un carnet. */
T.K5 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${rubric(d.rubric, d.folio, { style: 'color:var(--prune)' })}
<div class="label abs c-prune" style="left:${X(0)}px;top:150px">${d.label}</div>
<h2 class="abs d-m" style="left:${X(0)}px;top:200px;width:${W(11)}px;color:var(--prune);font-size:62px">${d.title}</h2>
<div class="abs" style="left:${X(0)}px;top:${d.gridY || 440}px;width:936px;display:flex;gap:24px">
 ${d.cols.map((c, i) => `<div style="flex:1;${i ? 'background:var(--pistache);' : 'background:#EFE7D8;'}padding:30px 30px 26px">
   <div class="label" style="color:var(--${i ? 'prune' : 'aubergine'})">${c.h}</div>
   ${c.rows.map(r => `<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid rgba(42,8,25,.25);padding:16px 0 12px"><span class="body-s" style="font-size:24px">${r[0]}</span><span class="d-s num" style="font-size:40px;color:var(--prune)">${r[1]}</span></div>`).join('')}
   <div style="display:flex;justify-content:space-between;align-items:baseline;padding-top:20px"><span class="kicker" style="font-weight:600;font-size:21px;max-width:160px">${c.res[0]}</span><span class="num" style="font-family:var(--f-display);font-size:${i ? 62 : 54}px;color:var(--prune);white-space:nowrap">${c.res[1]}</span></div>
 </div>`).join('')}
</div>
<p class="abs body-s" style="left:${X(0)}px;top:${d.textY || 960}px;width:${W(11)}px">${d.body}</p>
${fict(d.fict, `left:${X(0)}px;bottom:52px;color:var(--prune)`)}
${swipe(d.swipe || '', 'color:var(--prune)')}`;

/* K6 · Fin de carrousel : la question qui prolonge, les sources complètes, le logo en entier. */
T.K6 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${rubric(d.rubric, d.folio, { style: 'color:var(--pistache)' })}
<div class="label abs" style="left:${X(0)}px;top:150px;color:var(--or)">${d.qLabel}</div>
<h2 class="abs" style="left:${X(0)}px;top:200px;width:${W(11)}px;font-family:var(--f-display);font-size:${d.qsize || 68}px;line-height:1.06;color:var(--pistache)">${d.q}</h2>
<div class="abs" style="left:${X(0)}px;top:${d.srcY || 640}px;width:${W(8)}px;border-top:2px solid var(--pistache);padding-top:18px;color:var(--creme)">
  <div class="label" style="color:var(--pistache)">${d.srcLabel}</div>
  <ol style="margin-top:14px;padding-left:0;list-style:none">${d.sources.map(s => `<li class="credit" style="font-size:19px;opacity:.95;margin-bottom:9px">${s}</li>`).join('')}</ol>
  ${d.disclaimer ? `<p class="credit" style="margin-top:14px;font-style:italic">${d.disclaimer}</p>` : ''}
</div>
${logo('pistache', { style: 'right:72px;bottom:56px;width:250px' })}`;

/* =========================== S — STORIES 1080 × 1920 =========================== */
/* Zones de sécurité : 250 px en haut, 340 px en bas (interface Instagram). */
T.S1 = d => `
${ph(d.photo, { h: 1920, cls: (d.photoCls || '') + ' shade-strong', pos: d.pos })}
${logo('creme', { size: 's', style: `left:${X(0)}px;top:250px` })}
<div class="label abs" style="right:72px;top:266px;color:var(--creme)">${d.rubric}</div>
<div class="abs" style="left:${X(0)}px;bottom:420px;width:${W(12)}px">
  <h1 class="d-xl" style="color:var(--creme);font-size:${d.tsize || 112}px">${d.title}</h1>
  <p class="deck" style="margin-top:24px;color:var(--pistache)">${d.deck}</p>
</div>
<div class="kicker abs" style="left:${X(0)}px;bottom:350px;color:var(--creme);font-weight:600">${d.cta}</div>
<div class="credit abs" style="left:${X(0)}px;bottom:120px;color:var(--creme);width:${W(10)}px">${credit(d.photo)}</div>`;

T.S2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${logo('pistache', { size: 's', style: `left:${X(0)}px;top:250px` })}
<div class="label abs" style="right:72px;top:266px;color:var(--pistache)">${d.rubric}</div>
<div class="abs num" style="left:40px;top:520px;font-family:var(--f-display);font-size:${d.numSize || 330}px;line-height:.9;letter-spacing:-.03em;color:var(--pistache);white-space:nowrap">${d.num}</div>
<div class="abs deck" style="left:${X(0)}px;top:860px;color:var(--rose);font-size:56px">${d.unit}</div>
<p class="abs h-sans-s" style="left:${X(0)}px;top:980px;width:${W(11)}px;color:var(--creme);font-size:44px">${d.title}</p>
<p class="abs body-s" style="left:${X(0)}px;top:${d.bodyY || 1130}px;width:${W(10)}px;color:var(--creme)">${d.body}</p>
<div class="credit abs" style="left:${X(0)}px;bottom:120px;width:${W(10)}px;color:var(--creme)">${d.sources}</div>`;

T.S3 = d => `
${ph(d.photo, { h: 1000, cls: (d.photoCls || 'bw') + ' shade-t', pos: d.pos })}
<div class="abs" style="left:0;top:1000px;right:0;bottom:0;background:var(--${d.bg || 'pistache'})"></div>
${logo('creme', { size: 's', style: `left:${X(0)}px;top:250px` })}
<div class="label abs" style="right:72px;top:266px;color:var(--creme)">${d.rubric}</div>
<h1 class="abs d-l" style="left:${X(0)}px;top:1060px;width:${W(12)}px;color:var(--prune);font-size:${d.qsize || 84}px">${d.q}</h1>
<div class="abs" style="left:${X(1)}px;top:${d.stickerY || 1380}px;width:${W(10)}px;height:130px;border:2px dashed rgba(102,2,60,.45);display:flex;align-items:center;justify-content:center"><span class="label" style="color:rgba(102,2,60,.6)">${d.sticker}</span></div>
<p class="abs body-s" style="left:${X(0)}px;top:${(d.stickerY || 1380) + 170}px;width:${W(12)}px;font-size:24px">${d.ctx}</p>
<div class="credit abs" style="left:${X(0)}px;top:952px;color:var(--creme)">${credit(d.photo)}</div>`;

T.S4 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'aubergine'})"></div>
${ph(d.photo, { y: 0, h: 1100, cls: (d.photoCls || 'warm') + ' shade-t', pos: d.pos })}
${logo('creme', { size: 's', style: `left:${X(0)}px;top:250px` })}
<div class="abs" style="left:${X(0)}px;top:1040px;background:var(--${d.bg || 'aubergine'});padding:30px 36px 0 0"><div class="label" style="color:var(--or)">${d.rubric}</div></div>
<h1 class="abs" style="left:${X(0)}px;top:1130px;font-family:var(--f-display);font-size:120px;line-height:.92;color:var(--creme)">${d.title}</h1>
<p class="abs deck-s" style="left:${X(0)}px;top:1390px;width:${W(11)}px;color:var(--or)">${d.theme}</p>
<div class="abs kicker" style="left:${X(0)}px;top:1530px;color:var(--creme);font-weight:500">${d.info}</div>
${fict(d.fict, `left:${X(0)}px;top:1610px;color:var(--or)`)}
<div class="credit abs" style="left:${X(0)}px;bottom:120px;width:${W(10)}px;color:var(--creme)">${credit(d.photo)}</div>`;

/* =========================== DA — TROIS PISTES DE DIRECTION ARTISTIQUE =========================== */
/* Piste 1 · « Le Quotidien » : rigueur de journal, crème, noir et blanc, Poppins dominante. */
T.DA1 = d => `
<div class="abs" style="inset:0;background:var(--creme)"></div>
<div class="abs" style="left:72px;right:72px;top:64px;border-top:6px solid var(--aubergine);border-bottom:1.5px solid var(--aubergine);padding:14px 0 12px;display:flex;justify-content:space-between"><span class="label">${d.rubric}</span><span class="folio">${d.date}</span></div>
${d.photo ? ph(d.photo, { x: 72, y: 170, w: 936, h: d.ph || 540, cls: 'bw', pos: d.pos }) : ''}
<h1 class="abs h-sans" style="left:72px;top:${d.photo ? 170 + (d.ph || 540) + 40 : 200}px;width:${W(12)}px;font-size:${d.tsize || 66}px">${d.title}</h1>
<div class="abs" style="left:72px;bottom:130px;width:936px;column-count:2;column-gap:24px"><p class="body-s" style="font-size:24px">${d.body}</p></div>
<div class="credit abs" style="left:72px;bottom:58px">${d.photo ? credit(d.photo) : ''}</div>
${logo('aubergine', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* Piste 2 · « Le Salon » : prune et pistache pleins, Yeseva immense, chaleur de club. */
T.DA2 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'prune'})"></div>
${d.photo ? ph(d.photo, { x: X(6), y: X(1), w: 1080 - X(6) - 72, h: d.ph || 700, cls: d.cls || 'warm', pos: d.pos }) : ''}
<div class="label abs c-pistache" style="left:72px;top:72px">${d.rubric}</div>
<h1 class="abs" style="left:72px;top:${d.ty || 170}px;width:${W(d.tcols || 7)}px;font-family:var(--f-display);font-size:${d.tsize || 110}px;line-height:.95;color:var(--pistache)">${d.title}</h1>
<p class="abs deck" style="left:72px;bottom:140px;width:${W(10)}px;color:var(--rose)">${d.deck}</p>
${d.photo ? `<div class="credit abs" style="left:${X(6)}px;top:${X(1) + (d.ph || 700) + 10}px;width:${W(5)}px;color:var(--creme)">${credit(d.photo)}</div>` : ''}
${logo('pistache', { size: 's', style: 'right:72px;bottom:52px' })}`;

/* Piste 3 · « La Revue » : collage conceptuel, bichromie, typographie éclatée. */
T.DA3 = d => `
<div class="abs" style="inset:0;background:var(--${d.bg || 'creme'})"></div>
${ph(d.photo, { x: d.px ?? 300, y: d.py ?? 0, w: d.pw ?? 780, h: d.phh ?? 1350, cls: 'duo', pos: d.pos })}
${d.photo2 ? ph(d.photo2, { x: d.p2x ?? 72, y: d.p2y ?? 760, w: d.p2w ?? 420, h: d.p2h ?? 420, cls: 'bw-hard', pos: d.pos2 }) : ''}
<h1 class="abs" style="left:56px;top:${d.ty || 120}px;width:${W(d.tcols || 8)}px;font-family:var(--f-display);font-size:${d.tsize || 130}px;line-height:.86;color:var(--prune);mix-blend-mode:multiply">${d.title}</h1>
<p class="abs deck-s" style="left:72px;bottom:${d.deckBottom || 100}px;width:${W(5)}px;color:var(--aubergine);background:var(--creme);padding:8px 12px">${d.deck}</p>
<div class="credit abs" style="right:24px;bottom:24px;color:var(--creme);text-align:right;width:${W(5)}px">${credit([d.photo, d.photo2].filter(Boolean))}</div>`;

window.T = T;
