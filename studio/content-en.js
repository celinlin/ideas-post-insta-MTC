/* ==========================================================================
   MONEY TALKS CLUB — English edition
   Same templates, same data structure. Each EN page reuses the FR page's layout
   and overrides only the text (numbers use English formatting).
   ========================================================================== */
(function () {
  const fr = Object.fromEntries(window.PAGES_FR.map(p => [p.id, p]));
  const base = id => { const p = fr[id]; const r = p.ref ? fr[p.ref] : p; return { ...r, ...p, ref: undefined, d: { ...(r.d || {}), ...(p.d || {}), ...(p.patch || {}) } }; };
  const en = (id, d, extra = {}) => { const b = base(id); return { ...b, ...extra, id: 'en-' + id, group: 'en', name: 'EN · ' + (b.name || id), d: { ...b.d, ...d } }; };
  window.PAGES_EN = [
    en('A1', { title: 'Three Mile Island is set to restart. Its customer: Microsoft.' }),
    en('C1', { title: 'Why Louis Vuitton and Dior want to serve you lunch', tsize: 80, deck: 'Luxury has found something people buy more often than a handbag: a table.' }),
    en('D1', { title: 'Why companies buy back their own shares', deck: 'Same profit, fewer slices. The arithmetic behind hundreds of billions of dollars.' }),
    en('E1', { num: '0.24', unit: 'watt-hours', title: 'The energy used by a median Gemini prompt, according to Google.',
      body: 'Less than nine seconds of television, the company says. The figure includes chips, idle servers and cooling, but not model training. It has not been independently verified.',
      sources: 'Source: Google, “Measuring the environmental impact of AI inference”, Aug. 21, 2025 (May 2025 data)' }),
    en('G1', { q: 'Would you tell your friends what you earn?', ctx: 'The EU pay transparency directive must be transposed by June 7, 2026. The topic is reaching the office. What about the dinner table?' }),
    en('J1', { theme: 'Three charts, one coffee, one hour to understand what markets took away from the month.', fict: 'Fictional example',
      info: [{ k: 'When', v: 'Thursday, Jan. 15, 8:30 am' }, { k: 'Where', v: 'Paris 9e, address sent to guests' }, { k: 'Seats', v: '24, registration required' }] }),
    en('ia-1', { title: '900 million users, 50 million customers', deck: 'Who pays for everyone else?' }),
    en('ia-2', { num: '1 in 18', title: 'The share of ChatGPT users who pay for a subscription.',
      body: 'At the end of February 2026, OpenAI reported 900 million weekly users and 50 million paying subscribers. That is about 5.6%. The rest of the bill is covered elsewhere: businesses, the API and, now, advertising.',
      sources: 'Sources: OpenAI, via TechCrunch, Feb. 27, 2026. MTC calculation: 50 ÷ 900.' }),
    en('ia-3', { label: 'The problem', lead: 'For a social network, one more user costs almost nothing. For an AI, every answer has a price.',
      colA: 'When you ask a question, specialised chips (GPUs) in a data center compute the answer word by word. This work is called inference.',
      colB: 'It uses computing time and electricity with every request. The more popular the service, the higher the bill, free users included.' }),
    en('ia-4', { title: 'How much energy does one question take?', sub: 'Estimates published by the companies themselves, in watt-hours (Wh).',
      data: [{ l: 'One ChatGPT query (average)', lab: '0.34 Wh', v: 0.34, hi: true, s: 'Sam Altman, “The Gentle Singularity”, June 10, 2025' },
             { l: 'One Google search (in 2009)', lab: '0.3 Wh', v: 0.3, s: 'Google Official Blog, January 2009' },
             { l: 'One Gemini prompt (median)', lab: '0.24 Wh', v: 0.24, s: 'Google, Aug. 21, 2025' }],
      caveatLabel: 'Read with care', caveat: 'These figures are not directly comparable: an average on one side, a median on the other, different scopes, and no independent verification. OpenAI has not published its method.',
      sources: 'Sources: OpenAI / Sam Altman’s blog; Google; Google Official Blog (2009)' }),
    en('ia-5', { quote: 'Insane thing: we are currently losing money on OpenAI Pro subscriptions! People use it much more than we expected.',
      original: 'Quoted as posted (the original is written in lowercase).', who: 'Sam Altman, CEO of OpenAI', when: 'On X, January 5, 2025. Pro costs $200 a month.',
      ctx: 'An unlimited plan works as long as average use stays reasonable. With AI, the heaviest users cost more than they pay.' }),
    en('ia-6', { label: 'How ChatGPT makes money', title: 'Four revenue streams. Only one runs on free users.',
      items: [{ k: 'Subscriptions', k2: '$8, $20 or $200/month', v: 'Go, Plus and Pro in the US. The core of consumer revenue.' },
              { k: 'Business', k2: 'Business, Enterprise', v: 'Licences sold per seat, with privacy guarantees.' },
              { k: 'API', k2: 'Pay as you go', v: 'Developers pay by volume of text processed to build the models into their own products.' },
              { k: 'Advertising', k2: 'Since 2026', v: 'Announced January 16, tested in the US on the Free and Go tiers. Plus, Pro and business plans stay ad-free.' }],
      sources: 'Sources: OpenAI pricing pages and post of Jan. 16, 2026' }),
    en('ia-7', { qLabel: 'The table question', q: 'Would you accept ads in your AI assistant if that were the price of free?', srcLabel: 'Sources',
      sources: ['OpenAI usage figures announced Feb. 2026 (via TechCrunch, Feb. 27, 2026)', 'OpenAI, “Our approach to advertising and expanding access”, Jan. 16, 2026', 'Sam Altman, “The Gentle Singularity”, June 10, 2025', 'Google, “Measuring the environmental impact of AI inference”, Aug. 21, 2025', 'Sam Altman on X, Jan. 5, 2025'] }),
    en('S2', { num: '0.24', unit: 'watt-hours', title: 'The energy used by a median Gemini prompt, according to Google.',
      body: 'An average on one side, a median on the other: the numbers AI companies publish are hard to compare. Today’s carousel puts them side by side.',
      sources: 'Source: Google, Aug. 21, 2025' }),
    en('S3', { q: 'Would you tell your friends what you earn?', sticker: 'Poll sticker area', ctx: 'Anonymous answers. We will talk about it at the next Money Date.' }),
  ];
})();
