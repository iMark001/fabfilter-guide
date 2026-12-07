/* Раздел «Конфликт дорожек»: как увидеть в Pro-Q 4 (список копий, зоны конфликтов) и как решить.
   Данные: data/conflicts.js (window.FF.CONFLICTS). */
(function () {
  'use strict';
  const { esc } = window.FF;
  const list = (arr, fn) => (arr || []).map(fn).join('');
  const para = (cls, label, text) => (text ? `<p class="${cls}"><b>${esc(label)}</b> ${esc(text)}</p>` : '');

  const steps = arr => window.FF.steps(arr);
  function pairs(C) {
    return `<div class="ff-tablewrap"><table class="ff-table"><thead><tr><th>Кто спорит</th><th>Где обычно</th><th>Кто уступает</th><th>Как решают</th></tr></thead>
      <tbody>${list(C.pairs, p => `<tr><td data-l="Кто спорит">${esc(p.who)}</td><td data-l="Где обычно">${esc(p.where)}</td><td data-l="Кто уступает">${esc(p.yields)}</td><td data-l="Как решают">${esc(p.how)}</td></tr>`)}</tbody></table></div>
      ${C.pairsNote ? `<p class="mg-note">${esc(C.pairsNote)}</p>` : ''}`;
  }
  function fixes(C) {
    return `<div class="ff-fixes">${list(C.fixes, f => `<article class="ff-fixc"><header><i>${esc(f.n)}</i><b>${esc(f.t)}</b></header>
      ${f.eq ? `<div class="ff-eq">${window.EqDraw.svg(f.eq.bands || [], f.eq)}</div>` : ''}
      <p>${esc(f.d)}</p>${f.steps ? steps(f.steps) : ''}${para('ff-when', 'Когда:', f.when)}${para('mg-cerr', 'Осторожно:', f.warn)}</article>`)}</div>`;
  }

  function markup(C) {
    const secs = [
      ['what', 'Что такое конфликт', `<p class="mg-lead">${esc(C.what)}</p>${C.whatEq ? `<div class="ff-eq">${window.EqDraw.svg(C.whatEq.bands || [], C.whatEq)}<p class="mg-note">${esc(C.whatEq.caption || '')}</p></div>` : ''}`],
      ['see', 'Как увидеть в Pro-Q 4', `${C.seeIntro ? `<p class="mg-note">${esc(C.seeIntro)}</p>` : ''}${steps(C.see)}`],
      ['pairs', 'Кто с кем спорит и кто уступает', pairs(C)],
      ['fix', 'Как решить', fixes(C)],
      ['err', 'Ошибки', `<div class="mg-ms">${list(C.mistakes, m => `<article class="mg-m"><p class="mg-dont"><span aria-hidden="true">✕</span> <b>Не делай:</b> ${esc(m.dont)}</p>${para('', 'Будет:', m.then)}<p class="mg-fix"><span aria-hidden="true">✓</span> <b>Исправь:</b> ${esc(m.fix)}</p></article>`)}</div>`],
    ];
    return `<div class="phero ff-chero" style="--pc:#ff5a5a"><div class="info"><div class="ty">Pro-Q 4 · все дорожки</div><h1>Конфликт дорожек</h1>
      <div class="tl">${esc(C.tagline)}</div><p class="wh">${esc(C.lead)}</p></div></div>
      <nav class="mg-toc ff-toc" aria-label="Разделы">${secs.map(([id, t], i) => `<button type="button" data-go="${id}">${i + 1}. ${esc(t)}</button>`).join('')}</nav>
      ${secs.map(([id, t, html], i) => `<section class="mg-block" id="s-${id}"><h3>${i + 1}. ${esc(t)}</h3>${html}</section>`).join('')}
      ${C.src ? `<p class="src">Источники: ${C.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : ''}`;
  }

  function mount(app) {
    const C = window.FF.CONFLICTS;
    if (!C) { app.innerHTML = '<div class="view"><div class="empty"><span class="big">⚠️</span>Раздел ещё не загружен. Обнови страницу.</div></div>'; return; }
    app.innerHTML = `<div class="view" style="--pc:#ff5a5a"><a class="back" href="#">← Все плагины</a><div class="ff-page">${markup(C)}</div></div>`;
    app.querySelector('.ff-page').addEventListener('click', ev => {
      const go = ev.target.closest('[data-go]');
      if (go) { const el = app.querySelector('#s-' + go.dataset.go); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }

  window.FFConflicts = { mount, markup };
})();
