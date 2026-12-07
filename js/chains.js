/* Разделы «Цепочки в Ableton» (#chains) и «Мастеринг» (#master).
   Данные: data/chains.js (window.FF.CHAINS, window.FF.MASTER). Разметка как у раздела «Конфликт дорожек». */
(function () {
  'use strict';
  const { esc } = window.FF;
  const CHAINS_COLOR = '#22d3ee', MASTER_COLOR = '#ff7a3d';
  const list = (arr, fn) => (arr || []).map(fn).join('');
  const steps = arr => window.FF.steps(arr);
  const para = (cls, label, text) => (text ? `<p class="${cls}"><b>${esc(label)}</b> ${esc(text)}</p>` : '');

  /* Устройство цепочки: номер, название (ссылка на страницу плагина, если она есть), настройка и зачем. */
  const devName = s => (s.plug ? `<a href="#p-${esc(s.plug)}">${esc(s.dev)}</a>` : esc(s.dev));
  const chainList = arr => `<ul class="ff-bands ff-satb ff-chain">${list(arr, (s, i) => `<li><i>${i + 1}</i><div>${devName(s)}
    <span>${esc(s.set)}</span><span class="ff-why">${esc(s.why)}</span></div></li>`)}</ul>`;

  const cards = arr => `<div class="ff-fixes">${list(arr, (r, i) => `<article class="ff-fixc"><header><i>${i + 1}</i><b>${esc(r.t)}</b></header><p>${esc(r.d)}</p></article>`)}</div>`;
  const mistakes = arr => `<div class="mg-ms">${list(arr, m => `<article class="mg-m"><p class="mg-dont"><span aria-hidden="true">✕</span> <b>Не делай:</b> ${esc(m.dont)}</p>${para('', 'Будет:', m.then)}<p class="mg-fix"><span aria-hidden="true">✓</span> <b>Исправь:</b> ${esc(m.fix)}</p></article>`)}</div>`;
  const sources = src => (src ? `<p class="src">Источники: ${src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : '');

  function chainCards(C) {
    return `<nav class="chips ff-chips" aria-label="Партии">${list(C.chains, c => `<button type="button" class="chip" data-go="c-${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</button>`)}</nav>
      <div class="ff-fixes">${list(C.chains, c => `<article class="ff-fixc" id="s-c-${esc(c.id)}"><header><i aria-hidden="true">${esc(c.icon)}</i><b>${esc(c.name)}</b></header>
      ${c.note ? `<p>${esc(c.note)}</p>` : ''}${chainList(c.steps)}${para('mg-cerr', 'Не делай:', c.dont)}</article>`)}</div>`;
  }

  function targets(M) {
    const head = ['Куда', 'Громкость', 'Потолок', 'Что важно'];
    return `<div class="ff-tablewrap"><table class="ff-table"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${list(M.targets, t => `<tr><td data-l="${esc(head[0])}">${esc(t.where)}</td><td data-l="${esc(head[1])}">${esc(t.lufs)}</td><td data-l="${esc(head[2])}">${esc(t.tp)}</td><td data-l="${esc(head[3])}">${esc(t.note)}</td></tr>`)}</tbody></table></div>`;
  }

  /* Общая оболочка страницы: шапка, оглавление, разделы, источники. */
  function page(o) {
    return `<div class="phero ff-chero" style="--pc:${o.color}"><div class="info"><div class="ty">${esc(o.kicker)}</div><h1>${esc(o.title)}</h1>
      <div class="tl">${esc(o.data.tagline)}</div><p class="wh">${esc(o.data.lead)}</p></div></div>
      <nav class="mg-toc ff-toc" aria-label="Разделы">${o.secs.map(([id, t], i) => `<button type="button" data-go="${id}">${i + 1}. ${esc(t)}</button>`).join('')}</nav>
      ${o.secs.map(([id, t, html], i) => `<section class="mg-block" id="s-${id}"><h3>${i + 1}. ${esc(t)}</h3>${html}</section>`).join('')}
      ${sources(o.data.src)}`;
  }

  function chainsMarkup(C) {
    return page({ color: CHAINS_COLOR, kicker: 'Все плагины · Ableton Live 12', title: 'Цепочки в Ableton', data: C, secs: [
      ['rules', 'Правила порядка', cards(C.rules)],
      ['parts', 'Цепочки по партиям', chainCards(C)],
      ['live', 'Что важно в Live', cards(C.ableton)],
      ['err', 'Ошибки', mistakes(C.mistakes)],
    ] });
  }

  function masterMarkup(M) {
    return page({ color: MASTER_COLOR, kicker: 'Pro-Q 4 · Saturn 2 · Pro-L 2', title: 'Мастеринг', data: M, secs: [
      ['targets', 'Цель громкости', `${targets(M)}<p class="mg-note">LUFS это средняя громкость, dBTP это настоящий пик между отсчётами. Цифры площадок из их справок и разборов iZotope; клубные цифры только из блогов студий.</p>`],
      ['chain', 'Цепочка на мастер-канале', chainList(M.chain)],
      ['steps', 'Урок: мастер за 8 шагов', steps(M.steps)],
      ['export', 'Экспорт из Live', steps(M.export)],
      ['err', 'Ошибки', mistakes(M.mistakes)],
    ] });
  }

  function mount(app, data, markup, color) {
    if (!data) { app.innerHTML = '<div class="view"><div class="empty"><span class="big">⚠️</span>Раздел ещё не загружен. Обнови страницу.</div></div>'; return; }
    app.innerHTML = `<div class="view" style="--pc:${color}"><a class="back" href="#">← Все плагины</a><div class="ff-page">${markup(data)}</div></div>`;
    app.querySelector('.ff-page').addEventListener('click', ev => {
      const go = ev.target.closest('[data-go]');
      if (go) { const el = app.querySelector('#s-' + go.dataset.go); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }

  window.FFChains = {
    mountChains: app => mount(app, window.FF.CHAINS, chainsMarkup, CHAINS_COLOR),
    mountMaster: app => mount(app, window.FF.MASTER, masterMarkup, MASTER_COLOR),
    chainsMarkup, masterMarkup,
  };
})();
