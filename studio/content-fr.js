/* ==========================================================================
   MONEY TALKS CLUB — Contenus (français)
   Une entrée = une publication. Modifier le texte ici, puis relancer render.js.
   Tous les faits datés ont été vérifiés (voir colonne « sources »). Les contenus
   communautaires inventés pour la démonstration portent la mention EXEMPLE FICTIF.
   ========================================================================== */
const R = {
  brief: 'The Money Brief', behind: 'The Business Behind', ai: 'The AI Edit', culture: 'Money &amp; Culture',
  question: 'The Money Question', career: 'Career &amp; Capital', m101: 'Money 101', table: 'At the Table', weekly: 'The Weekly Edit',
};
const FICT = 'Exemple fictif';

window.PAGES_FR = [

/* ------------------------------------------------------------------ */
/* TROIS PISTES DE DIRECTION ARTISTIQUE (même sujet, trois écritures)  */
/* ------------------------------------------------------------------ */
{ id: 'da1-a', group: 'da', tpl: 'DA1', name: 'Piste 1 · Le Quotidien · actualité', d: {
  rubric: R.brief, date: '20.09.2024', photo: 'tmi', pos: 'center 60%',
  title: 'Microsoft va acheter toute la production d’une centrale nucléaire pendant 20 ans',
  body: 'Constellation Energy va remettre en service l’unité 1 de Three Mile Island, arrêtée en 2019. Microsoft s’engage à acheter son électricité pour alimenter ses data centers. Le site prend le nom de Crane Clean Energy Center. L’unité 2, celle de l’accident de 1979, reste à l’arrêt.' } },
{ id: 'da1-b', group: 'da', tpl: 'DA1', name: 'Piste 1 · Le Quotidien · question', d: {
  rubric: R.question, date: 'Semaine 38', photo: 'terrasse', pos: 'center 60%', ph: 520, title: 'Parleriez-vous de votre salaire à vos amis&nbsp;?', tsize: 64,
  body: 'La directive européenne sur la transparence salariale doit être transposée par les États membres avant le 7&nbsp;juin 2026. Elle impose notamment d’afficher une fourchette de rémunération dans les offres d’emploi. Au bureau, le sujet avance. Entre amis, il reste souvent le dernier tabou.' } },
{ id: 'da2-a', group: 'da', tpl: 'DA2', name: 'Piste 2 · Le Salon · actualité', d: {
  rubric: R.brief, photo: 'tmi2', pos: 'center', title: 'Le nouveau client de Three Mile Island', tsize: 108,
  deck: 'Microsoft signe pour vingt ans d’électricité nucléaire.' } },
{ id: 'da2-b', group: 'da', tpl: 'DA2', name: 'Piste 2 · Le Salon · question', d: {
  bg: 'prune', rubric: R.question, photo: 'terrasse', cls: 'bw', ph: 860, pos: 'center', title: 'Votre salaire, vous le dites à vos amis&nbsp;?', tsize: 104, ty: 190,
  deck: 'Le sujet arrive au bureau en 2026. À table, beaucoup moins.' } },
{ id: 'da3-a', group: 'da', tpl: 'DA3', name: 'Piste 3 · La Revue · actualité', d: {
  photo: 'tmi', pos: '58% center', px: 330, photo2: 'rack', p2x: 72, p2y: 760, p2w: 400, p2h: 470,
  title: 'Atome<br>crochu', tsize: 170, deck: 'Pourquoi la tech veut rallumer Three Mile Island.' } },
{ id: 'da3-b', group: 'da', tpl: 'DA3', name: 'Piste 3 · La Revue · question', d: {
  photo: 'terrasse', pos: 'center', px: 380, photo2: null, bg: 'pistache',
  title: 'Combien tu gagnes&nbsp;?', tsize: 150, tcols: 7, deck: 'La question qu’on ne pose jamais au dîner.' } },

/* ------------------------------------------------------------------ */
/* A — MAGAZINE COVER                                                   */
/* ------------------------------------------------------------------ */
{ id: 'A1', group: 'family', fam: 'A', tpl: 'A1', name: 'A1 · Pleine page', d: {
  photo: 'tmi2', pos: 'center 70%', rubric: R.behind, titleTop: 150,
  title: 'Three Mile Island doit redémarrer. Son client&nbsp;: Microsoft.', titleSize: 'd-l', titleCols: 11,
  swipe: '1/7' } },
{ id: 'A2', group: 'family', fam: 'A', tpl: 'A2', name: 'A2 · Titre derrière le sujet', bg: 'pistache', d: {
  word: 'ChatGPT', wordTop: 150, wordSize: 250, wordColor: 'prune', cutout: 'altman_cut', cutoutCredit: 'altman', montage: true,
  cutStyle: 'left:250px;top:230px;width:580px;filter:grayscale(1) contrast(1.05)', band: 'creme', bandH: 420, rubricTop: R.ai,
  title: '900 millions d’utilisateurs, 50&nbsp;millions de clients', titleCols: 11, deck: 'Qui paie pour tous les autres&nbsp;?', swipe: '1/7' } },
{ id: 'A3', group: 'family', fam: 'A', tpl: 'A3', name: 'A3 · Photo deux tiers + bandeau', d: {
  photo: 'applepark', pos: 'center 55%', photoH: 860, rubric: R.brief,
  title: 'Apple a dépensé 104,2&nbsp;milliards de dollars pour racheter ses propres actions en 2024', titleSize: 'd-s', titleCols: 11 } },

/* ------------------------------------------------------------------ */
/* B — EDITORIAL NEWS                                                   */
/* ------------------------------------------------------------------ */
{ id: 'B1', group: 'family', fam: 'B', tpl: 'B1', name: 'B1 · Photo encadrée + pourquoi ça compte', d: {
  rubric: R.ai, date: '16.01.2026', photo: 'altman2', pos: 'center 30%', photoH: 520, photoCls: 'bw',
  title: 'ChatGPT va tester la publicité aux États-Unis', whyLabel: 'Pourquoi ça compte',
  why: 'OpenAI finançait jusqu’ici ChatGPT par les abonnements, les entreprises et son API. La publicité, limitée aux offres Free et Go, ouvre un quatrième modèle, celui qui a fait la fortune de Google et Meta.',
  sources: 'Source&nbsp;: OpenAI, «&nbsp;Our approach to advertising&nbsp;», 16&nbsp;janv. 2026' } },
{ id: 'B2', group: 'family', fam: 'B', tpl: 'B2', name: 'B2 · Split photo / dépêche', d: {
  photo: 'eccles', pos: '40% center', rubric: R.brief, date: 'Mercredi 18 septembre 2024', bg: 'prune', fg: 'pistache',
  title: 'La Fed baisse ses taux d’un demi-point', tsize: 64,
  body: 'Première baisse depuis mars 2020. Le taux directeur américain passe dans une fourchette de 4,75 à 5,00&nbsp;%. Pour les ménages et les entreprises, le crédit devient un peu moins cher&nbsp;; pour les marchés, la question devient&nbsp;: à quel rythme la suite&nbsp;?<br><br><span class="credit" style="opacity:.85">Source&nbsp;: Federal Reserve, communiqué du FOMC, 18&nbsp;sept. 2024</span>' } },
{ id: 'B3', group: 'family', fam: 'B', tpl: 'B3', name: 'B3 · Photo pleine + carton', d: {
  photo: 'intel', pos: 'center', photoCls: '', rubric: R.brief, date: '20.09.2024', cardCols: 10,
  title: 'Qualcomm a approché Intel pour un rachat', tsize: 56,
  body: 'Selon le Wall Street Journal, le fabricant de puces pour smartphones a sondé Intel, fragilisé par ses pertes et son retard dans l’IA. Une opération de cette taille aurait été l’une des plus importantes de l’histoire de la tech.',
  sources: 'Source&nbsp;: The Wall Street Journal, 20&nbsp;sept. 2024' } },

/* ------------------------------------------------------------------ */
/* C — CREATIVE COLLAGE                                                 */
/* ------------------------------------------------------------------ */
{ id: 'C1', group: 'family', fam: 'C', tpl: 'C1', name: 'C1 · La fente', d: {
  photoA: 'lv', posA: '50% center', photoB: 'terrasse', posB: 'center 62%', clsB: 'bw', slitY: 760, slitH: 280, bg: 'creme',
  rubric: R.culture, title: 'Pourquoi Louis Vuitton et Dior vous servent à déjeuner', tsize: 78,
  deck: 'Le luxe a trouvé un produit qu’on achète plus souvent qu’un sac&nbsp;: une table.', swipe: '1/6' } },
{ id: 'C2', group: 'family', fam: 'C', tpl: 'C2', name: 'C2 · Tranches décalées', d: {
  photo: 'bourse', pos: 'center', bg: 'pistache', rubric: R.m101, offs: [40, 110, 0, 80],
  title: 'Que se passe-t-il vraiment quand vous achetez une action&nbsp;?', tsize: 78, titleTop: 920,
  deck: 'Du palais Brongniart à votre application&nbsp;: le trajet d’un ordre de Bourse.' } },
{ id: 'C3', group: 'family', fam: 'C', tpl: 'C3', name: 'C3 · Jeu d’échelle', d: {
  photo: 'rack', pos: 'center 30%', px: X(5), pw: 1080 - X(5), py: 0, phh: 1060, cls: 'bw', cutout: 'altman_cut', cutoutCredit: 'altman', bandY: 1060,
  cutStyle: 'left:520px;top:880px;width:150px;filter:grayscale(1) contrast(1.1)', rubric: R.ai, bg: 'aubergine',
  title: 'Qui finance la course à l’IA&nbsp;?', tsize: 92, titleCols: 5,
  deck: 'Septembre 2024&nbsp;: BlackRock, Microsoft, GIP et MGX lancent un fonds de 30&nbsp;milliards de dollars pour les data centers et l’énergie.' } },

/* ------------------------------------------------------------------ */
/* D — BOLD TYPOGRAPHY                                                  */
/* ------------------------------------------------------------------ */
{ id: 'D1', group: 'family', fam: 'D', tpl: 'D1', name: 'D1 · Le signe', d: {
  glyph: '÷', glyphX: 300, glyphY: -250, glyphSize: 1150, bg: 'pistache', rubric: R.m101,
  title: 'Pourquoi les entreprises rachètent leurs propres actions', titleTop: 720, tsize: 88, titleCols: 11,
  deck: 'Même bénéfice, moins de parts. Le calcul qui fait dépenser des centaines de milliards.', swipe: '1/7' } },
{ id: 'D2', group: 'family', fam: 'D', tpl: 'D2', name: 'D2 · Le chiffre-mot', d: {
  num: '3', numX: -20, numY: -40, numSize: 1050, word: 'clics', wordCol: 7, wordY: 200, wordSize: 150, labelY: 130, textCol: 7, textCols: 5, rubric: R.behind, bg: 'creme',
  title: 'Depuis le 1er&nbsp;juin 2023, un abonnement souscrit en ligne doit pouvoir se résilier en ligne.',
  body: 'C’est la loi «&nbsp;pouvoir d’achat&nbsp;» de 2022. Le bouton de résiliation doit être gratuit, visible et accessible facilement. Son surnom, la «&nbsp;résiliation en trois clics&nbsp;», dit tout de l’intention.',
  textY: 520, sources: 'Sources&nbsp;: loi n°&nbsp;2022-1158 du 16&nbsp;août 2022&nbsp;; décret n°&nbsp;2023-417 du 31&nbsp;mai 2023' } },
{ id: 'D3', group: 'family', fam: 'D', tpl: 'D3', name: 'D3 · L’équation', d: {
  bg: 'prune', rubric: R.m101, a: 'Chiffre d’affaires', sign: '≠', b: 'Bénéfice', size: 138,
  aDef: 'Tout l’argent qui entre.', bDef: 'Ce qu’il reste quand tout est payé.',
  foot: 'Une entreprise peut vendre beaucoup et perdre de l’argent. C’est même la norme pour beaucoup de start-up en croissance.' } },

/* ------------------------------------------------------------------ */
/* E — THE BIG NUMBER                                                   */
/* ------------------------------------------------------------------ */
{ id: 'E1', group: 'family', fam: 'E', tpl: 'E1', name: 'E1 · Le chiffre seul', d: {
  bg: 'prune', fg: 'pistache', rubric: R.ai, num: '0,24', numSize: 400, numY: 170, unit: 'wattheure', unitY: 560,
  title: 'L’énergie d’une requête médiane à Gemini, selon Google.', textY: 690,
  body: 'Moins que neuf secondes de télévision, d’après l’entreprise. Le calcul inclut les puces, les serveurs au repos et le refroidissement, mais pas l’entraînement des modèles. Il n’a pas été vérifié par un tiers.',
  sources: 'Source&nbsp;: Google, «&nbsp;Measuring the environmental impact of AI inference&nbsp;», 21&nbsp;août 2025 (données de mai 2025)' } },
{ id: 'E2', group: 'family', fam: 'E', tpl: 'E2', name: 'E2 · Le chiffre et son point de comparaison', d: {
  rubric: R.brief, num: '942,5&nbsp;Md$', numSize: 186, deck: 'dépensés par les entreprises du S&amp;P&nbsp;500 pour racheter leurs propres actions en 2024. Un record.', deckY: 400,
  max: 942.5, barY: 700, bars: [{ v: 942.5, l: '2024 · 942,5 Md$', s: 'Record annuel, +18,5&nbsp;% sur un an', hi: true }, { v: 795.2, l: '2023 · 795,2 Md$', s: '' }, { v: 104.2, l: 'Apple seule en 2024 · 104,2 Md$', s: 'Premier racheteur de l’indice' }],
  body: 'En comparaison, ces mêmes entreprises ont versé 629,6&nbsp;Md$ de dividendes la même année.',
  sources: 'Source&nbsp;: S&amp;P Dow Jones Indices, 19&nbsp;mars 2025' } },
{ id: 'E3', group: 'family', fam: 'E', tpl: 'E3', name: 'E3 · Le ratio rendu visible', d: {
  bg: 'pistache', rubric: R.ai, num: '1 sur 18', numSize: 230, of: 18, filled: 1, dot: 40, gap: 12, dotsY: 470,
  title: 'La part des utilisateurs de ChatGPT qui paient un abonnement.', textY: 620,
  body: 'Fin février 2026, OpenAI revendiquait 900&nbsp;millions d’utilisateurs par semaine et 50&nbsp;millions d’abonnés payants. Soit environ 5,6&nbsp;%. Le reste de la facture se joue ailleurs&nbsp;: entreprises, API, et désormais publicité.',
  sources: 'Sources&nbsp;: OpenAI, via TechCrunch, 27&nbsp;févr. 2026. Calcul MTC&nbsp;: 50 ÷ 900.' } },

/* ------------------------------------------------------------------ */
/* F — DATA STORY                                                       */
/* ------------------------------------------------------------------ */
{ id: 'F1', group: 'family', fam: 'F', tpl: 'F1', name: 'F1 · Évolution', d: {
  rubric: R.m101, title: 'Sept ans de rachats d’actions à Wall Street', sub: 'Montants dépensés par les entreprises du S&amp;P&nbsp;500 pour racheter leurs propres titres, en milliards de dollars.',
  max: 1000, chartY: 470, chartH: 560,
  data: [{ x: '2018', v: 806.4, lab: '806' }, { x: '2019', v: 728.7, lab: '729' }, { x: '2020', v: 519.8, lab: '520' }, { x: '2021', v: 881.7, lab: '882' }, { x: '2022', v: 922.7, lab: '923' }, { x: '2023', v: 795.2, lab: '795' }, { x: '2024', v: 942.5, lab: '942,5', hi: true }],
  note: '2020&nbsp;: la pandémie fait reculer les rachats de 29&nbsp;%. Ils repartent dès l’année suivante.',
  sources: 'Source&nbsp;: S&amp;P Dow Jones Indices (rapports annuels sur les rachats, 2019-2025)' } },
{ id: 'F2', group: 'family', fam: 'F', tpl: 'F2', name: 'F2 · Comparaison', d: {
  bg: 'pistache', rubric: R.ai, title: 'Combien d’énergie pour une question&nbsp;?', sub: 'Estimations publiées par les entreprises elles-mêmes, en wattheures (Wh).',
  max: 0.36, barsY: 450,
  data: [{ l: 'Une requête ChatGPT (moyenne)', lab: '0,34&nbsp;Wh', v: 0.34, hi: true, s: 'Sam Altman, billet «&nbsp;The Gentle Singularity&nbsp;», 10&nbsp;juin 2025' },
         { l: 'Une recherche Google (en 2009)', lab: '0,3&nbsp;Wh', v: 0.3, s: 'Google, blog officiel, janvier 2009' },
         { l: 'Une requête Gemini (médiane)', lab: '0,24&nbsp;Wh', v: 0.24, s: 'Google, 21&nbsp;août 2025' }],
  caveatLabel: 'À lire avec prudence', caveat: 'Ces chiffres ne sont pas directement comparables&nbsp;: une moyenne d’un côté, une médiane de l’autre, des périmètres différents, et aucune vérification indépendante. OpenAI n’a pas publié sa méthode.',
  caveatBottom: 120, sources: 'Sources&nbsp;: OpenAI / blog de Sam Altman&nbsp;; Google&nbsp;; Google Official Blog (2009)' } },
{ id: 'F3', group: 'family', fam: 'F', tpl: 'F3', name: 'F3 · Chronologie', d: {
  rubric: R.behind, title: 'Quand la tech a commencé à signer avec le nucléaire', listY: 330, lineH: 800, gap: 34,
  items: [{ d: 'Mars 2024', t: 'Amazon × Talen Energy', b: 'Rachat d’un campus de data centers adossé à la centrale de Susquehanna (Pennsylvanie) pour 650&nbsp;M$.' },
          { d: 'Sept. 2024', t: 'Microsoft × Constellation', b: 'Contrat de 20 ans pour relancer l’unité 1 de Three Mile Island.' },
          { d: 'Oct. 2024', t: 'Google × Kairos Power', b: 'Premier contrat d’achat d’électricité issue de petits réacteurs modulaires, jusqu’à 500&nbsp;MW d’ici 2035.' },
          { d: 'Oct. 2024', t: 'Amazon × X-energy', b: 'Investissement dans un développeur de petits réacteurs modulaires.' },
          { d: 'Juin 2025', t: 'Meta × Constellation', b: 'Contrat de 20 ans sur la centrale de Clinton (Illinois).' }],
  sources: 'Sources&nbsp;: communiqués de Talen, Constellation, Google, Amazon et Meta (2024-2025)' } },

/* ------------------------------------------------------------------ */
/* G — THE CONVERSATION                                                 */
/* ------------------------------------------------------------------ */
{ id: 'G1', group: 'family', fam: 'G', tpl: 'G1', name: 'G1 · Question sur photo', d: {
  photo: 'terrasse', pos: 'center 55%', rubric: R.question,
  q: 'Parleriez-vous de votre salaire à vos amis&nbsp;?', qsize: 'd-l', qBottom: 210,
  ctx: 'La directive européenne sur la transparence salariale doit être transposée avant le 7&nbsp;juin 2026. Le sujet arrive au bureau. Et à table&nbsp;?' } },
{ id: 'G2', group: 'family', fam: 'G', tpl: 'G2', name: 'G2 · Guillemets géants', d: {
  bg: 'prune', rubric: R.question, qTop: 450, qfs: 82,
  q: 'Une entreprise qui rachète ses actions avoue-t-elle qu’elle ne sait plus quoi faire de son argent&nbsp;?',
  ctx: 'Pour ses défenseurs, c’est rendre aux actionnaires un argent qui dormirait. Pour ses critiques, c’est autant de moins pour l’investissement, la recherche ou les salaires. En 2024, le S&amp;P&nbsp;500 y a consacré 942,5&nbsp;Md$.', ctxBottom: 150 } },
{ id: 'G3', group: 'family', fam: 'G', tpl: 'G3', name: 'G3 · Question + définition en marge', d: {
  bg: 'pistache', rubric: R.question, q: 'À partir de quel revenu se sent-on riche&nbsp;?', qfs: 100, qTop: 190,
  defLabel: 'Le repère', def: 'L’Observatoire des inégalités place le seuil de richesse à deux fois le niveau de vie médian.', defSource: 'Observatoire des inégalités, Rapport sur les riches en France', defTop: 190,
  ctx: 'Un seuil statistique dit une chose. Le sentiment de richesse en dit une autre&nbsp;: il dépend de la ville, de l’entourage, des charges et de ce qu’on attend de la vie. La réponse change souvent à mesure que le revenu monte.', ctxBottom: 140 } },

/* ------------------------------------------------------------------ */
/* H — THE WEEKLY EDIT (exemple d'archive : semaine 38 de 2024)         */
/* ------------------------------------------------------------------ */
{ id: 'H1', group: 'family', fam: 'H', tpl: 'H1', name: 'H1 · Couverture-sommaire', d: {
  edition: 'N°&nbsp;38', title: 'The<br>Weekly Edit', dates: 'Du 16 au 22 septembre 2024',
  note: 'Cette semaine, la Fed a baissé ses taux et Microsoft a acheté une centrale nucléaire. On vous explique pourquoi la seconde nouvelle va durer plus longtemps que la première.',
  tocY: 880, toc: [{ p: '02', t: 'La Fed baisse ses taux d’un demi-point', r: 'Marchés' }, { p: '03', t: 'Three Mile Island va rouvrir pour Microsoft', r: 'Tech' }, { p: '04', t: 'Un fonds de 30 Md$ pour les data centers', r: 'IA' }, { p: '04', t: 'Instagram crée des comptes pour les ados', r: 'Culture' }],
  fict: 'Exemple d’archive', swipe: '1/4' } },
{ id: 'H2', group: 'family', fam: 'H', tpl: 'H2', name: 'H2 · Le sujet de la semaine', d: {
  photo: 'eccles', pos: 'center 45%', kicker: 'Marchés', n: '−0,50', title: 'La Fed baisse ses taux pour la première fois depuis 2020',
  colA: 'Le 18 septembre, la banque centrale américaine ramène son taux directeur entre 4,75 et 5,00&nbsp;%. Le marché hésitait entre un quart et un demi-point&nbsp;: elle a choisi le geste le plus net.',
  colB: 'Ce que ça change&nbsp;: le crédit devient un peu moins cher aux États-Unis, pour les ménages comme pour les entreprises. Pour la suite, Jerome Powell promet de décider «&nbsp;réunion par réunion&nbsp;», au vu des données.',
  bodyY: 960, sources: 'Source&nbsp;: Federal Reserve, communiqué du FOMC, 18&nbsp;sept. 2024', swipe: '2/4' } },
{ id: 'H3', group: 'family', fam: 'H', tpl: 'H3', name: 'H3 · Brèves en colonnes', d: {
  rubric: R.weekly, folio: '4/4', title: 'Aussi cette semaine', colH: 940,
  items: [{ r: 'IA', d: '17.09', t: 'BlackRock, Microsoft, GIP et MGX lancent un fonds de 30 Md$', big: true, b: 'Objectif&nbsp;: financer data centers et production d’énergie. Avec la dette, jusqu’à 100&nbsp;Md$ d’investissements potentiels.' },
          { r: 'Culture', d: '17.09', t: 'Instagram passe les ados en «&nbsp;comptes ados&nbsp;»', b: 'Comptes privés par défaut pour les mineurs&nbsp;; avant 16 ans, il faut un parent pour assouplir les réglages.' },
          { r: 'Tech', d: '20.09', t: 'Qualcomm sonde Intel pour un rachat', b: 'Selon le WSJ. L’action Intel a perdu plus de la moitié de sa valeur depuis janvier.' },
          { r: 'Énergie', d: '20.09', t: 'Three Mile Island, unité 1&nbsp;: retour prévu', b: 'Constellation et Microsoft signent pour 20 ans. Voir page 3.' }],
  sources: 'Sources&nbsp;: BlackRock, Meta, The Wall Street Journal, Constellation (sept. 2024)' } },

/* ------------------------------------------------------------------ */
/* I — EDITORIAL PORTRAIT                                               */
/* ------------------------------------------------------------------ */
{ id: 'I1', group: 'family', fam: 'I', tpl: 'I1', name: 'I1 · Portrait + fiche', d: {
  photo: 'altman', pos: 'center 22%', rubric: R.ai, name: 'Sam Altman', nsize: 100,
  role: 'Cofondateur et directeur général d’OpenAI. Il vend des abonnements à une technologie dont chaque usage coûte de l’argent.', roleY: 380,
  factsY: 660, facts: [{ k: '2015', v: 'Cofonde OpenAI, alors organisation à but non lucratif.' }, { k: 'Nov. 2023', v: 'Évincé par son conseil d’administration, réintégré cinq jours plus tard.' }, { k: '2026', v: '900 millions d’utilisateurs hebdomadaires revendiqués en février.' }] } },
{ id: 'I2', group: 'family', fam: 'I', tpl: 'I2', name: 'I2 · Portrait pleine page', d: {
  photo: 'arnault', pos: 'center 30%', rubric: R.culture, name: 'Bernard<br>Arnault', nsize: 140, nameBottom: 290,
  caption: 'Le PDG de LVMH possède des maisons de couture, mais aussi des hôtels, un train de légende et une pâtisserie milanaise.' } },
{ id: 'I3', group: 'family', fam: 'I', tpl: 'I3', name: 'I3 · Tirage d’archive', d: {
  bg: 'prune', photo: 'walker', pos: 'center 20%', photoCls: 'bw', pcol: 5, pcols: 7, ph: 780, rubric: R.career,
  name: 'Madam C.&nbsp;J. Walker', nsize: 76, nameY: 150, caption: 'Née en 1867 dans une famille d’anciens esclaves de Louisiane. Morte en 1919 à la tête d’une entreprise de cosmétiques.', capY: 470,
  body: 'Sarah Breedlove a bâti son entreprise de soins capillaires en formant des milliers de vendeuses à domicile. Elle est souvent citée comme la première femme devenue millionnaire par elle-même aux États-Unis&nbsp;; les historiens estiment sa fortune au décès entre 600&nbsp;000 et 1&nbsp;million de dollars.',
  sources: 'Sources&nbsp;: Smithsonian National Museum of African American History and Culture&nbsp;; A\'Lelia Bundles, <i>On Her Own Ground</i> (2001)' } },

/* ------------------------------------------------------------------ */
/* J — COMMUNITY & LIFESTYLE (contenus fictifs, signalés comme tels)     */
/* ------------------------------------------------------------------ */
{ id: 'J1', group: 'family', fam: 'J', tpl: 'J1', name: 'J1 · L’invitation', d: {
  photo: 'coffee', pos: 'center 60%', photoH: 820, bg: 'creme', accent: 'olive', rubric: R.table,
  title: 'Markets Coffee', tsize: 76, theme: 'Trois graphiques, un café, une heure pour comprendre ce que les marchés ont retenu du mois.',
  info: [{ k: 'Quand', v: 'Jeudi 15 janvier, 8 h 30' }, { k: 'Où', v: 'Paris 9e, adresse aux inscrits' }, { k: 'Places', v: '24, sur inscription' }], fict: FICT } },
{ id: 'J2', group: 'family', fam: 'J', tpl: 'J2', name: 'J2 · Ce qu’on s’est dit', d: {
  photo: 'julien2', pos: 'center 45%', photoH: 560, bg: 'aubergine', accent: 'or', rubric: 'Power Dinner · ' + R.table,
  title: 'Trois questions qui ont tenu la table jusqu’à minuit', tsize: 62, listY: 840,
  lines: ['Faut-il dire à son employeur qu’on a reçu une meilleure offre&nbsp;?', 'Un bonus annuel, c’est une récompense ou un salaire qu’on peut vous retirer&nbsp;?', 'Combien coûte vraiment le fait de ne jamais parler d’argent en couple&nbsp;?'],
  fict: FICT } },
{ id: 'J3', group: 'family', fam: 'J', tpl: 'J3', name: 'J3 · Le carton', d: {
  bg: 'rose', photo: 'julien2', pos: '80% center', pcol: 6, rubric: R.table, title: 'Money Date', tsize: 120,
  theme: '«&nbsp;Ce que nos parents ne nous ont jamais dit sur l’argent.&nbsp;» Une soirée entre membres, sans présentation ni micro.', themeY: 560,
  info: [{ k: 'Quand', v: 'Mardi 3 février, 19 h 30' }, { k: 'Où', v: 'Paris 11e' }, { k: 'Format', v: '12 personnes, une table' }], infoY: 880, fict: FICT } },

/* ------------------------------------------------------------------ */
/* CARROUSEL TECH — The Business Behind                                  */
/* Angles testés : « Microsoft va acheter toute l’électricité d’une       */
/* centrale nucléaire » · « Les data centers ont trouvé leur fournisseur   */
/* préféré » · « Three Mile Island doit redémarrer. Son client : Microsoft »*/
/* ------------------------------------------------------------------ */
{ id: 'tech-1', ref: 'A1', group: 'tech', tpl: 'A1', name: 'Tech 1/7 · Couverture' },
{ id: 'tech-2', group: 'tech', tpl: 'K1', name: 'Tech 2/7 · Le fait', d: {
  rubric: R.behind, folio: '2/7', label: 'Le fait', title: 'Une centrale arrêtée en 2019 va rouvrir pour un seul client', tsize: 64,
  body: 'Le 20&nbsp;septembre 2024, Constellation Energy annonce un contrat de vingt ans avec Microsoft. L’unité&nbsp;1 de Three Mile Island, en Pennsylvanie, fermée pour des raisons économiques, doit être remise en service sous un nouveau nom&nbsp;: Crane Clean Energy Center. Microsoft achètera l’électricité produite pour ses data centers.',
  side: { n: '835&nbsp;MW', t: 'Puissance de l’unité&nbsp;1, selon Constellation.' },
  photo: 'tmi2', py: 900, phh: 330, pos: 'center 35%', photoCls: '', swipe: '→', foot: '' } },
{ id: 'tech-3', group: 'tech', tpl: 'F5', name: 'Tech 3/7 · Le contexte (données)', d: {
  rubric: R.behind, folio: '3/7', title: 'Les data centers vont plus que doubler leur consommation', tsize: 52, subY: 330, sub: 'Consommation mondiale d’électricité des data centers, en térawattheures. Scénario central de l’Agence internationale de l’énergie.',
  max: 945, maxSide: 470, data: [{ l: '2024', lab: '415&nbsp;TWh', v: 415 }, { l: '2030 (projection)', lab: '945&nbsp;TWh', v: 945, hi: true }],
  note: '945&nbsp;TWh, c’est un peu plus que ce que consomme le Japon aujourd’hui, selon l’AIE.', noteBottom: 300, baseBottom: 200,
  sources: 'Source&nbsp;: AIE, <i>Energy and AI</i>, avril 2025. Surfaces proportionnelles aux valeurs.' } },
{ id: 'tech-4', group: 'tech', tpl: 'K2', name: 'Tech 4/7 · Le mécanisme', d: {
  rubric: R.behind, folio: '4/7', label: 'Pourquoi le nucléaire', bg: 'pistache',
  lead: 'Un data center ne dort jamais. Le soleil et le vent, si.', leadSize: 64,
  colA: 'Les serveurs tournent jour et nuit. Les panneaux solaires et les éoliennes produisent quand la météo le permet, ce qui oblige à stocker ou à compléter avec du gaz.',
  colB: 'Le nucléaire produit en continu, sans émettre de CO₂ en fonctionnement. Pour Microsoft, qui s’est engagé à devenir «&nbsp;carbone négatif&nbsp;» en 2030, c’est l’une des rares sources pilotables compatibles avec cette promesse.',
  bodyY: 430, photo: 'rack', py: 900, pos: 'center 40%', photoCls: 'bw' } },
{ id: 'tech-5', ref: 'F3', group: 'tech', tpl: 'F3', name: 'Tech 5/7 · Chronologie', patch: { folio: '5/7', swipe: '→' } },
{ id: 'tech-6', group: 'tech', tpl: 'K1', name: 'Tech 6/7 · Les implications', d: {
  rubric: R.behind, folio: '6/7', label: 'Le vrai goulot', title: 'Le problème n’est pas l’uranium. C’est le câble.', tsize: 70, bg: 'creme',
  body: 'Remettre une centrale en marche ne suffit pas&nbsp;: il faut la raccorder au réseau. En avril 2026, Constellation a demandé l’aide du régulateur fédéral de l’énergie, la FERC, car la file d’attente de raccordement du réseau régional PJM menaçait de retarder le redémarrage. L’objectif affiché reste une production avant fin 2027.',
  bcols: 11, bodyY: 430, photo: 'pylons', py: 790, phh: 380, pos: 'center 70%', photoCls: '',
  sources: 'Sources&nbsp;: Constellation&nbsp;; World Nuclear News, avril 2026&nbsp;; E&amp;E News, juin 2026. Statut à revérifier avant publication.', swipe: '→' } },
{ id: 'tech-7', group: 'tech', tpl: 'K6', name: 'Tech 7/7 · Question et sources', d: {
  rubric: R.behind, folio: '7/7', qLabel: 'La question de la table', bg: 'prune',
  q: 'Si les géants de la tech financent les centrales, à qui reviendra l’électricité en priorité&nbsp;?', qsize: 66,
  srcLabel: 'Sources', srcY: 600,
  sources: ['Constellation Energy, communiqué du 20 sept. 2024', 'AIE, <i>Energy and AI</i>, avril 2025', 'Communiqués Talen (mars 2024), Google et Amazon (oct. 2024), Meta (juin 2025)', 'World Nuclear News (avr. 2026) · E&amp;E News (juin 2026)', 'Microsoft, engagement «&nbsp;carbon negative by 2030&nbsp;» (janv. 2020)'] } },

/* ------------------------------------------------------------------ */
/* CARROUSEL IA — The AI Edit                                            */
/* Angles testés : « Qui paie réellement pour nos conversations avec l’IA ? »*/
/* · « Ce que coûte une question posée à ChatGPT » · « 900 millions        */
/* d’utilisateurs, 50 millions de clients » (retenu : factuel et intrigant) */
/* ------------------------------------------------------------------ */
{ id: 'ia-1', ref: 'A2', group: 'ia', tpl: 'A2', name: 'IA 1/7 · Couverture' },
{ id: 'ia-2', ref: 'E3', group: 'ia', tpl: 'E3', name: 'IA 2/7 · Le fait', patch: { folio: '2/7', swipe: '→' } },
{ id: 'ia-3', group: 'ia', tpl: 'K2', name: 'IA 3/7 · Le mécanisme', d: {
  rubric: R.ai, folio: '3/7', label: 'Le problème', bg: 'creme',
  lead: 'Pour un réseau social, un utilisateur de plus ne coûte presque rien. Pour une IA, chaque réponse a un prix.', leadSize: 56,
  colA: 'Quand vous posez une question, des puces spécialisées (des GPU) calculent la réponse mot après mot dans un data center. Ce travail s’appelle l’inférence.',
  colB: 'Il consomme du temps de calcul et de l’électricité à chaque requête. Plus le service a de succès, plus la facture monte, y compris pour les utilisateurs gratuits.',
  bodyY: 470, photo: 'tech', py: 900, pos: 'center 30%', photoCls: 'bw' } },
{ id: 'ia-4', ref: 'F2', group: 'ia', tpl: 'F2', name: 'IA 4/7 · Les données', patch: { folio: '4/7', swipe: '→' } },
{ id: 'ia-5', group: 'ia', tpl: 'K3', name: 'IA 5/7 · La citation', d: {
  rubric: R.ai, folio: '5/7', quote: 'Truc fou&nbsp;: nous perdons actuellement de l’argent sur les abonnements OpenAI Pro&nbsp;! Les gens l’utilisent bien plus que prévu.', qsize: 66, qcols: 11,
  original: '«&nbsp;insane thing: we are currently losing money on openai pro subscriptions! people use it much more than we expected.&nbsp;»', origY: 830,
  who: 'Sam Altman, directeur général d’OpenAI', when: 'Sur X, le 5 janvier 2025. L’abonnement Pro coûte 200&nbsp;$ par mois.',
  ctx: 'Un abonnement illimité fonctionne tant que l’usage moyen reste raisonnable. Avec l’IA, les plus gros utilisateurs coûtent plus que ce qu’ils paient.', ctxBottom: 130,
  swipe: '→' } },
{ id: 'ia-6', group: 'ia', tpl: 'K4', name: 'IA 6/7 · Les quatre caisses', d: {
  rubric: R.ai, folio: '6/7', label: 'Comment ChatGPT gagne de l’argent', kcols: 4, ks: 36, title: 'Quatre caisses, une seule pour les utilisateurs gratuits', tsize: 58, listY: 430, bg: 'creme',
  items: [{ k: 'Abonnements', k2: '8, 20 ou 200&nbsp;$/mois', v: 'Go, Plus et Pro aux États-Unis. Le cœur du chiffre d’affaires grand public.' },
          { k: 'Entreprises', k2: 'Business, Enterprise', v: 'Des licences vendues par poste, avec garanties de confidentialité.' },
          { k: 'API', k2: 'Paiement à l’usage', v: 'Les développeurs paient au volume de texte traité pour intégrer les modèles dans leurs produits.' },
          { k: 'Publicité', k2: 'Depuis 2026', v: 'Annoncée le 16&nbsp;janvier, testée aux États-Unis sur les offres Free et Go. Plus, Pro et entreprises restent sans pub.' }],
  sources: 'Sources&nbsp;: OpenAI, pages tarifs et billet du 16&nbsp;janv. 2026', swipe: '→' } },
{ id: 'ia-7', group: 'ia', tpl: 'K6', name: 'IA 7/7 · Question et sources', d: {
  rubric: R.ai, folio: '7/7', qLabel: 'La question de la table', bg: 'aubergine',
  q: 'Accepteriez-vous de la publicité dans votre assistant IA si c’était le prix de la gratuité&nbsp;?', qsize: 66, srcLabel: 'Sources', srcY: 600,
  sources: ['OpenAI, chiffres d’usage annoncés en févr. 2026 (via TechCrunch, 27 févr. 2026)', 'OpenAI, «&nbsp;Our approach to advertising and expanding access&nbsp;», 16 janv. 2026', 'Sam Altman, «&nbsp;The Gentle Singularity&nbsp;», 10 juin 2025', 'Google, «&nbsp;Measuring the environmental impact of AI inference&nbsp;», 21 août 2025', 'Sam Altman sur X, 5 janv. 2025'] } },

/* ------------------------------------------------------------------ */
/* CARROUSEL FINANCE — Money 101                                         */
/* Angles testés : « 942,5 milliards : le record discret de Wall Street » */
/* · « Que se passe-t-il quand une entreprise rachète ses actions ? »     */
/* · « Pourquoi les entreprises rachètent leurs propres actions » (retenu) */
/* ------------------------------------------------------------------ */
{ id: 'fin-1', ref: 'D1', group: 'fin', tpl: 'D1', name: 'Finance 1/7 · Couverture' },
{ id: 'fin-2', ref: 'E2', group: 'fin', tpl: 'E2', name: 'Finance 2/7 · Le fait', patch: { folio: '2/7', swipe: '→' } },
{ id: 'fin-3', group: 'fin', tpl: 'K5', name: 'Finance 3/7 · Le mécanisme', d: {
  rubric: R.m101, folio: '3/7', label: 'Le mécanisme', title: 'Même gâteau, moins de parts', gridY: 420,
  cols: [{ h: 'Avant le rachat', rows: [['Bénéfice', '100 M€'], ['Nombre d’actions', '100 M']], res: ['Bénéfice par action', '1,00 €'] },
         { h: 'Après le rachat', rows: [['Bénéfice', '100 M€'], ['Nombre d’actions', '90 M']], res: ['Bénéfice par action', '1,11 €'] }],
  body: 'L’entreprise rachète 10&nbsp;% de ses actions puis les annule. Son bénéfice ne bouge pas, mais il se partage entre moins de titres. Chaque actionnaire restant possède une part un peu plus grosse, et le bénéfice par action, indicateur très suivi, progresse de 11&nbsp;%.',
  textY: 930, fict: 'Exemple simplifié et fictif', swipe: '→' } },
{ id: 'fin-4', group: 'fin', tpl: 'K1', name: 'Finance 4/7 · L’histoire', d: {
  rubric: R.m101, folio: '4/7', label: 'Un peu d’histoire', title: '1982, l’année où racheter ses actions est devenu banal', tsize: 62, bg: 'creme',
  body: 'Avant 1982, une entreprise qui rachetait massivement ses titres pouvait être accusée de manipuler son cours. Cette année-là, la SEC adopte la règle 10b-18&nbsp;: tant que les achats respectent des limites de volume, d’horaire et de prix, l’entreprise est protégée. Les rachats deviennent un outil ordinaire de gestion.',
  bcols: 11, bodyY: 430, photo: 'nyse', py: 820, phh: 380, pos: 'center 40%', photoCls: 'bw', drop: true,
  sources: 'Source&nbsp;: SEC, règle 10b-18 (Securities Exchange Act), adoptée en novembre 1982', swipe: '→' } },
{ id: 'fin-5', ref: 'F1', group: 'fin', tpl: 'F1', name: 'Finance 5/7 · Les données', patch: { folio: '5/7', swipe: '→' } },
{ id: 'fin-6', group: 'fin', tpl: 'F4', name: 'Finance 6/7 · Répartition et débat', d: {
  rubric: R.m101, folio: '6/7', title: 'Où sont allés les 1&nbsp;572 milliards rendus aux actionnaires en 2024', tsize: 54, barY: 330,
  parts: [{ v: 942.5, lab: '942,5&nbsp;Md$', l: 'Rachats d’actions', s: '60&nbsp;%', c: 'prune' }, { v: 629.6, lab: '629,6&nbsp;Md$', l: 'Dividendes', s: '40&nbsp;%', c: 'or' }],
  colsY: 720, cols: [{ h: 'Ce qu’en disent les partisans', b: 'Plus souple qu’un dividende&nbsp;: on rachète quand on a du cash, on arrête sans choquer. Et l’actionnaire n’est taxé que s’il vend.' },
                     { h: 'Ce qu’en disent les critiques', b: 'Cet argent n’est investi ni dans la recherche ni dans les salaires. Et il fait monter le bénéfice par action, auquel sont indexés certains bonus de dirigeants.' }],
  sources: 'Source&nbsp;: S&amp;P Dow Jones Indices, 19 mars 2025. Depuis 2023, une taxe fédérale de 1&nbsp;% s’applique aux rachats (Inflation Reduction Act).', swipe: '→' } },
{ id: 'fin-7', group: 'fin', tpl: 'K6', name: 'Finance 7/7 · Question et sources', d: {
  rubric: R.m101, folio: '7/7', qLabel: 'La question de la table', bg: 'prune',
  q: 'Une entreprise qui rachète ses actions avoue-t-elle qu’elle ne sait plus quoi faire de son argent&nbsp;?', qsize: 64, srcLabel: 'Sources', srcY: 600,
  sources: ['S&amp;P Dow Jones Indices, communiqué du 19 mars 2025 (données 2024)', 'S&amp;P Dow Jones Indices, rapports annuels 2019-2024', 'SEC, règle 10b-18 (1982)', 'Inflation Reduction Act, section 10201 (taxe de 1&nbsp;% sur les rachats)'],
  disclaimer: 'Ce contenu est pédagogique. Ce n’est pas un conseil en investissement.' } },

/* ------------------------------------------------------------------ */
/* CARROUSEL MONEY & CULTURE                                             */
/* Angles testés : « Pourquoi les marques de luxe ouvrent des restaurants »*/
/* · « Le luxe a trouvé un produit qu’on achète plus souvent qu’un sac »  */
/* · « Pourquoi Louis Vuitton et Dior vous servent à déjeuner » (retenu)  */
/* ------------------------------------------------------------------ */
{ id: 'cul-1', ref: 'C1', group: 'culture', tpl: 'C1', name: 'Culture 1/6 · Couverture' },
{ id: 'cul-2', group: 'culture', tpl: 'K1', name: 'Culture 2/6 · Le fait', d: {
  rubric: R.culture, folio: '2/6', label: 'Le fait', title: 'Osaka, 2020&nbsp;: Louis Vuitton passe en cuisine', tsize: 66, bg: 'creme',
  body: 'En février 2020, Louis Vuitton ouvre à Osaka un magasin qui abrite sa première expérience de restauration&nbsp;: un café et le restaurant Sugalabo&nbsp;V, confiés au chef Yosuke Suga. Deux ans plus tard, Dior inaugure «&nbsp;Monsieur Dior&nbsp;» au 30 avenue Montaigne, avec le chef Jean Imbert.',
  bcols: 11, bodyY: 450, photo: 'lv', py: 860, phh: 380, pos: 'center 35%', photoCls: '', swipe: '→' } },
{ id: 'cul-3', group: 'culture', tpl: 'K4', name: 'Culture 3/6 · Le contexte', d: {
  rubric: R.culture, folio: '3/6', label: 'Le contexte', title: 'LVMH ne vend plus seulement des objets, mais du temps passé chez lui', tsize: 56, bg: 'pistache', listY: 470,
  items: [{ k: 'Cova', k2: '2013', v: 'LVMH prend le contrôle de la pâtisserie milanaise fondée en 1817.' },
          { k: 'Cheval Blanc', k2: 'Depuis 2006', v: 'Sa propre collection d’hôtels, de Courchevel à Paris.' },
          { k: 'Belmond', k2: '2019', v: 'Rachat pour 3,2&nbsp;Md$ (valeur d’entreprise) d’un groupe d’hôtels et de trains, dont le Venice Simplon-Orient-Express.' }],
  sources: 'Sources&nbsp;: LVMH, communiqués et document d’enregistrement universel', swipe: '→' } },
{ id: 'cul-4', group: 'culture', tpl: 'K2', name: 'Culture 4/6 · L’analyse', d: {
  rubric: R.culture, folio: '4/6', label: 'L’analyse MTC', bg: 'rose',
  lead: 'Un sac s’achète une fois par an au mieux. Un déjeuner, on peut se l’offrir dès cette semaine.', leadSize: 56,
  colA: 'Le restaurant fait entrer dans la maison des clients qui n’achèteront peut-être jamais de maroquinerie. Il donne aussi aux plus fidèles une raison de revenir entre deux achats.',
  colB: 'Et il produit des images&nbsp;: une table, une assiette siglée, un lieu qu’on photographie. Une publicité que les clients paient eux-mêmes et diffusent sur leurs propres comptes.',
  bodyY: 560, photo: 'julien3', py: 1000, pos: 'center 50%', photoCls: 'warm' } },
{ id: 'cul-5', ref: 'I2', group: 'culture', tpl: 'I2', name: 'Culture 5/6 · Portrait', patch: { swipe: '5/6 →' } },
{ id: 'cul-6', group: 'culture', tpl: 'K6', name: 'Culture 6/6 · Question et sources', d: {
  rubric: R.culture, folio: '6/6', qLabel: 'La question de la table', bg: 'prune',
  q: 'Un café chez une marque de luxe, c’est encore du luxe ou déjà de la publicité&nbsp;?', qsize: 70, srcLabel: 'Sources', srcY: 600,
  sources: ['Louis Vuitton, ouverture de la Maison Osaka Midosuji, février 2020', 'Dior, réouverture du 30 Montaigne, 2022', 'LVMH, communiqués Cova (2013) et Belmond (2019)', 'Photo de table&nbsp;: Brasserie Julien, Paris (illustration)'] } },

/* ------------------------------------------------------------------ */
/* STORIES 1080 × 1920                                                   */
/* ------------------------------------------------------------------ */
{ id: 'S1', group: 'stories', story: true, tpl: 'S1', name: 'Story · Couverture photo', d: {
  photo: 'tmi2', pos: '45% center', rubric: R.behind, title: 'Three Mile Island doit redémarrer. Son client&nbsp;: Microsoft.', tsize: 104,
  deck: 'Le carrousel complet est en ligne.', cta: 'Lire le post ↗' } },
{ id: 'S2', group: 'stories', story: true, tpl: 'S2', name: 'Story · Big number', d: {
  bg: 'prune', rubric: R.ai, num: '0,24', numSize: 420, unit: 'wattheure',
  title: 'L’énergie d’une requête médiane à Gemini, selon Google.',
  body: 'Une moyenne d’un côté, une médiane de l’autre&nbsp;: les chiffres publiés par les géants de l’IA ne se comparent pas facilement. On a fait le point dans le carrousel du jour.',
  sources: 'Source&nbsp;: Google, 21&nbsp;août 2025' } },
{ id: 'S3', group: 'stories', story: true, tpl: 'S3', name: 'Story · The Money Question', d: {
  photo: 'terrasse', pos: 'center 60%', bg: 'pistache', rubric: R.question, q: 'Parleriez-vous de votre salaire à vos amis&nbsp;?', qsize: 80,
  sticker: 'Zone sticker sondage', stickerY: 1390, ctx: 'Réponses anonymes. On en parlera au prochain Money Date.' } },
{ id: 'S4', group: 'stories', story: true, tpl: 'S4', name: 'Story · Événement', d: {
  photo: 'julien3', pos: 'center', bg: 'aubergine', rubric: 'Power Dinner', title: 'Power<br>Dinner', theme: 'Ce que l’IA change aux métiers de la finance, avec ceux qui les exercent.',
  info: 'Jeudi 12 février · 20 h · Paris 8e · 16 couverts', fict: FICT } },
];
