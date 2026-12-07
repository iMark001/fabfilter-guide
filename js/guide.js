/* Страница плагина: полная инструкция по утверждённому 07.12.2026 формату (как в гиде Ableton) + экран с номерами,
   уроки «действие → что увидишь», настройки по партиям и стилям, пресеты, Ableton, фишки.
   Данные плагина собираются из нескольких файлов: FF.addGuide(id, часть) в data/guides/<файлы из PLUGINS>. */
(function () {
  'use strict';
  const { esc } = window.FF;
  const G = {};
  const loading = {};
  window.FF.addGuide = (id, part) => { G[id] = Object.assign(G[id] || { id }, part); };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { s.remove(); reject(new Error(`Не загрузился файл ${src}`)); };
      document.head.appendChild(s);
    });
  }
  function load(p) {
    if (!loading[p.id]) {
      const base = window.FF_DATA_BASE || 'data/guides/';
      loading[p.id] = Promise.all((p.files || []).map(f => loadScript(base + f)))
        .then(() => { if (!G[p.id]) throw new Error('Инструкция пустая'); return G[p.id]; })
        .catch(e => { delete loading[p.id]; throw e; });
    }
    return loading[p.id];
  }

  const para = (cls, label, text) => (text ? `<p class="${cls}"><b>${esc(label)}</b> ${esc(text)}</p>` : '');
  const list = (arr, fn) => (arr || []).map(fn).join('');

  function idea(g) {
    const flow = `<div class="mg-flow">${g.flow.map(([t, s], i) => `${i ? '<span class="mg-arr" aria-hidden="true">→</span>' : ''}<div class="mg-node"><b>${esc(t)}</b><small>${esc(s)}</small></div>`).join('')}</div>`;
    return `<p class="mg-lead">${esc(g.idea)}</p>${flow}${g.ideaNote ? `<p class="mg-note">${esc(g.ideaNote)}</p>` : ''}`;
  }

  function screens(g) {
    const legend = g.colors ? `<h4 class="ff-h4">Цвета и линии: как читать дисплей</h4><div class="ff-colors">${list(g.colors, c =>
      `<div class="ff-color"><i style="--cc:${esc(c.c)}" class="${esc(c.kind || 'line')}"></i><div><b>${esc(c.t)}</b><p>${esc(c.d)}</p></div></div>`)}</div>` : '';
    const scr = (g.screens || []).filter(s => s.img).map(window.FFScreen.render).join('');
    return (scr || '<p class="mg-note">Скриншоты окна добавлю после загрузки со справки FabFilter.</p>') + legend;
  }

  function shapes(g) {
    return `<div class="ff-shapes">${list(g.shapes, s => `<article class="ff-shape">
      ${s.draw ? window.EqDraw.svg([s.draw], { w: 300, h: 110, range: 15, labels: false, aria: s.n }) : ''}
      <header><b>${esc(s.n)}</b><span>${esc(s.ru)}</span></header>
      <p>${esc(s.does)}</p>${para('ff-when', 'Когда:', s.when)}${s.stat ? `<p class="ff-stat">${esc(s.stat)}</p>` : ''}</article>`)}</div>
      ${g.shapesNote ? `<p class="mg-note">${esc(g.shapesNote)}</p>` : ''}`;
  }

  function control(c) {
    const turn = c.less || c.more ? `<div class="mg-turn"><b>Покрутишь: что будет</b>
      ${c.less ? `<p><span aria-hidden="true">◀</span>${esc(c.less)}</p>` : ''}${c.more ? `<p><span aria-hidden="true">▶</span>${esc(c.more)}</p>` : ''}</div>` : '';
    return `<article class="mg-c">
      <header><b>${esc(c.n)}</b>${c.range ? `<span>${esc(c.range)}</span>` : ''}</header>
      ${c.where ? `<p class="mg-where">Где: ${esc(c.where)}</p>` : ''}
      ${para('mg-does', 'За что отвечает.', c.does)}${turn}${para('mg-link', 'Связано:', c.link)}
      ${c.preset ? `<p class="ff-stat">В заводских пресетах: ${esc(c.preset)}</p>` : ''}
      ${c.err ? `<p class="mg-cerr"><b>Ошибка.</b> ${esc(c.err)}</p>` : ''}</article>`;
  }
  function groups(g) {
    const tabs = g.groups.map((gr, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-grp="${i}">${esc(gr.t)} <small>${gr.items.length}</small></button>`).join('');
    const panes = g.groups.map((gr, i) => `<div class="ff-grp" data-pane="${i}"${i ? ' hidden' : ''}>
      ${gr.d ? `<p class="mg-note ff-grpd">${esc(gr.d)}</p>` : ''}<div class="mg-ctls">${gr.items.map(control).join('')}</div></div>`).join('');
    return `<div class="chips ff-tabs" role="tablist">${tabs}</div>${panes}`;
  }

  function mistakes(g) {
    return `<div class="mg-ms">${list(g.mistakes, m => `<article class="mg-m"><p class="mg-dont"><span aria-hidden="true">✕</span> <b>Не делай:</b> ${esc(m.dont)}</p>
      ${para('', 'Будет:', m.then)}${para('', 'Как услышать или увидеть:', m.hear)}<p class="mg-fix"><span aria-hidden="true">✓</span> <b>Исправь:</b> ${esc(m.fix)}</p></article>`)}</div>`;
  }

  function lesson(l, i) {
    const pic = l.eq ? `<div class="ff-eq">${window.EqDraw.svg(l.eq.bands || [], l.eq)}${l.eq.caption ? `<p class="mg-note">${esc(l.eq.caption)}</p>` : ''}</div>`
      : l.lim ? limPic(l.lim) : '';
    return `<details class="ff-lesson"${i ? '' : ' open'}>
      <summary><i>${i + 1}</i><span><b>${esc(l.t)}</b><small>${esc(l.goal)}</small></span></summary>
      <div class="ff-lbody">${l.need ? para('ff-need', 'Что нужно:', l.need) : ''}${pic}
        ${window.FF.steps(l.steps)}
        ${para('ff-check', 'Проверь себя:', l.check)}${para('mg-cerr', 'Частая ошибка:', l.err)}</div></details>`;
  }

  const limPic = o => `<div class="ff-eq">${window.LimDraw.svg(o)}${window.LimDraw.legend()}${o.caption ? `<p class="mg-note">${esc(o.caption)}</p>` : ''}</div>`;

  const SET = [['style', 'Style', v => v], ['lookahead', 'Lookahead', v => `${v} мс`], ['attack', 'Attack', v => `ручка ${v}%`],
    ['release', 'Release', v => `ручка ${v}%`], ['link_t', 'Связь атак', v => `${v}%`], ['link_r', 'Связь релиза', v => `${v}%`],
    ['oversampling', 'Oversampling', v => v], ['tp', 'True Peak', v => (v ? 'вкл' : 'выкл')]];
  const setLine = st => `<ul class="ff-set">${SET.filter(([k]) => k in st).map(([k, t, f]) => `<li>${esc(t)}: <b>${esc(f(st[k]))}</b></li>`).join('')}</ul>`;

  /* Saturn 2: полосы пресета словами (данные: make_saturn2_presets.py) */
  const sg = v => (v > 0 ? `+${v}` : `${v}`.replace('-', '−'));
  const hz = f => (f >= 1000 ? `${+(f / 1000).toFixed(f % 1000 ? 1 : 0)} кГц` : `${Math.round(f)} Гц`);
  function satBand(b, i, all) {
    const prev = i ? all[i - 1].to : null;
    const range = all.length < 2 ? '' : !i ? `до ${hz(b.to)}` : b.to ? `${hz(prev)}…${hz(b.to)}` : `от ${hz(prev)}`;
    const parts = [b.style, `Drive ${b.drive}%`];
    if (Math.abs(b.dyn) >= 0.05) parts.push(`Dynamics ${sg(b.dyn)}`);
    if (b.mix < 100) parts.push(`Mix ${b.mix}%`);
    if (b.level === null) parts.push('заглушена');
    else if (b.level) parts.push(`Level ${sg(b.level)} дБ`);
    return `<li><i>${i + 1}</i><div>${range ? `<b>${esc(range)}:</b> ` : ''}${esc(parts.join(', '))}${b.slope ? `<span>раздел ${esc(b.slope.replace(' dB/oct', ' дБ/окт'))}</span>` : ''}</div></li>`;
  }
  const SRC_RU = { xlfo: 'XLFO', eg: 'EG', ef: 'EF', midi: 'MIDI' };
  function satBlock(s) {
    const meta = [s.mix < 100 ? `общий Mix ${s.mix}%` : '', s.input ? `вход ${sg(s.input)} дБ` : '', s.output ? `выход ${sg(s.output)} дБ` : '',
      s.ms ? 'Mid/Side' : '', s.linear ? 'Linear Phase' : ''].filter(Boolean).join(' · ');
    return `${meta ? `<p class="ff-stat">${esc(meta)}</p>` : ''}<ul class="ff-bands ff-satb">${s.bands.map(satBand).join('')}</ul>${modLines(s)}`;
  }
  const syncRu = v => (v === 'Free' ? 'свободно' : v === '1' ? '1 такт' : ['8', '16'].includes(v) ? `${v} тактов` : `${v} такта`);
  function modLines(s) {
    const mod = Object.entries(s.src || {}).map(([k, n]) => `${SRC_RU[k] || k} × ${n}${k === 'xlfo' && s.sync ? ` (${s.sync.map(syncRu).join(', ')})` : ''}`).join(', ');
    return `${s.xy.length ? `<p class="ff-stat">Слайдеры и XY: ${esc(s.xy.join(', '))}</p>` : ''}${mod ? `<p class="ff-stat">Модуляция: ${esc(mod)}</p>` : ''}`;
  }

  /* Volcano 3: фильтры пресета словами (данные: make_volcano3_presets.py). Level null = −∞ (фильтр открывает модуляция). */
  const MODE_RU = { 'Per Channel': 'L/R (Per Channel)', 'Mid/Side': 'Mid/Side' };
  function volFilter(f, i) {
    const parts = [f.style, f.slope.replace(' dB', ' дБ/окт'), f.hz >= 20000 ? 'частота до упора вверх' : hz(f.hz)];
    if (f.peak) parts.push(`Peak ${sg(f.peak)}`);
    if (f.drive) parts.push(`Drive ${sg(f.drive)} дБ`);
    if (f.level === null) parts.push('Level −∞');
    else if (f.level) parts.push(`Level ${sg(f.level)} дБ`);
    if (f.delay) parts.push('Delay');
    if (f.pan) parts.push('панорама частоты');
    return `<li><i>${i + 1}</i><div><b>${esc(f.shape)}:</b> ${esc(parts.join(', '))}</div></li>`;
  }
  function volBlock(s) {
    const meta = [MODE_RU[s.mode] || '', s.mix < 100 ? `общий Mix ${s.mix}%` : '', s.input ? `вход ${sg(s.input)} дБ` : '',
      s.output ? `выход ${sg(s.output)} дБ` : '', s.hq ? 'High Quality' : '', s.automute ? 'Auto Mute Self-Osc' : ''].filter(Boolean).join(' · ');
    return `${meta ? `<p class="ff-stat">${esc(meta)}</p>` : ''}${s.filters.length ? `<ul class="ff-bands ff-satb">${s.filters.map(volFilter).join('')}</ul>` : ''}${modLines(s)}`;
  }

  /* Twin 3: генераторы, фильтры и строки готовым текстом (данные: make_twin3_presets.py). */
  const numList = (arr, head) => (arr.length ? `<p class="ff-stat"><b>${esc(head)}</b></p><ul class="ff-bands ff-satb">${arr.map((t, i) => `<li><i>${i + 1}</i><div>${esc(t)}</div></li>`).join('')}</ul>` : '');
  function twinBlock(t) {
    return `${t.meta ? `<p class="ff-stat">${esc(t.meta)}</p>` : ''}${numList(t.osc, 'Генераторы')}${numList(t.flt, 'Фильтры')}
      ${t.lines.map(l => `<p class="ff-stat">${esc(l)}</p>`).join('')}${modLines(t)}${t.slots ? `<p class="ff-stat">Слотов модуляции: ${esc(t.slots)}</p>` : ''}`;
  }

  function presets(g) {
    const bands = g.presetBands || {};
    return `<div class="ff-presets">${list(g.presets, p => {
      const key = `${p.folder}/${p.name}`, pb = bands[key];
      const eq = pb ? window.EqDraw.svg(pb.bands, { w: 360, h: 120, range: pb.range || 12, aria: p.name }) : '';
      const meta = pb ? [pb.mode, pb.character && pb.character !== 'Clean' ? `Character ${pb.character}` : '', pb.auto_gain ? 'Auto Gain' : ''].filter(Boolean).join(' · ') : '';
      return `<article class="ff-preset"><header><b>${esc(p.name)}</b><span>${esc(p.folder)}</span></header>${eq}
        <p>${esc(p.what)}</p>${para('ff-when', 'Бери, когда:', p.use)}${para('ff-q4', 'Pro-Q 4:', p.q4)}${meta ? `<p class="ff-stat">${esc(meta)}</p>` : ''}${p.set ? setLine(p.set) : ''}${p.sat ? satBlock(p.sat) : ''}${p.vol ? volBlock(p.vol) : ''}${p.twin ? twinBlock(p.twin) : ''}
        ${pb ? `<details class="ff-pb"><summary>Полосы пресета (${pb.bands.length})</summary><ul>${pb.bands.map(window.FFParts.bandLine).join('')}</ul></details>` : ''}</article>`;
    })}</div>${g.presetsNote ? `<p class="mg-note">${esc(g.presetsNote)}</p>` : ''}`;
  }

  function diff(g) {
    return `<div class="ff-diff">${list(g.diff, d => `<article class="ff-dcard"><b>${esc(d.t)}</b>
      <dl><dt>Pro-Q 3</dt><dd>${esc(d.q3)}</dd><dt>Pro-Q 4</dt><dd>${esc(d.q4)}</dd></dl>${para('ff-dmean', 'Что это значит:', d.mean)}</article>`)}</div>
      ${g.diffNote ? `<p class="mg-note">${esc(g.diffNote)}</p>` : ''}`;
  }

  function cards(arr) {
    return `<div class="hacks">${list(arr, t => `<div class="hack"><b>${esc(t.t)}</b><p>${esc(t.d)}</p>${t.steps ? `<ol>${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}</div>`)}</div>`;
  }

  const SECTIONS = [
    ['idea', 'Как устроен', g => g.idea, idea],
    ['diff', g => g.diffTitle || 'Чем отличается', g => g.diff, diff],
    ['screen', 'Экран: что где', g => g.screens || g.colors, screens],
    ['shapes', g => g.shapesTitle || 'Формы фильтров', g => g.shapes, shapes],
    ['ctl', 'Каждая ручка', g => g.groups, groups],
    ['err', 'Ошибки', g => g.mistakes, mistakes],
    ['lessons', 'Уроки', g => g.lessons, g => g.lessons.map(lesson).join('')],
    ['parts', 'По партиям и стилям', g => g.parts, g => window.FFParts.render(g)],
    ['presets', 'Заводские пресеты', g => g.presets, presets],
    ['ableton', 'В Ableton', g => g.ableton, g => cards(g.ableton)],
    ['tricks', 'Фишки и горячие клавиши', g => g.tricks, g => cards(g.tricks)],
    ['pro', 'Как делают профи', g => g.pro, g => `<ul class="ff-pro">${list(g.pro, t => `<li><b>${esc(t.t)}</b> ${esc(t.d)}</li>`)}</ul>`],
  ];

  function hero(p) {
    return `<div class="phero" style="--pc:${esc(p.color)}">
      ${p.img ? `<div class="bgimg" style="background-image:url('${esc(p.img)}')"></div>` : ''}
      <div class="info"><div class="ty">${esc(p.type)}</div><h1>${esc(p.name)}</h1><div class="tl">${esc(p.tagline)}</div>
        <p class="wh">${esc(p.what)}</p>
        <div class="links"><a class="btn" href="${esc(p.manual)}" target="_blank" rel="noopener">Мануал FabFilter (PDF)</a>${p.help ? `<a class="btn" href="${esc(p.help)}" target="_blank" rel="noopener">Справка онлайн</a>` : ''}<span class="btn ff-ver">У тебя версия ${esc(p.version)}</span></div></div>
      <div class="media">${p.img ? `<img class="main" src="${esc(p.img)}" alt="Окно ${esc(p.name)}">` : `<div class="ff-ph">${esc(p.short)}</div>`}</div></div>`;
  }

  function markup(p, g) {
    const secs = SECTIONS.filter(([, , has]) => has(g)).map(([id, t, has, fn]) => [id, typeof t === 'function' ? t(g) : t, has, fn]);
    return `${hero(p)}
      <nav class="mg-toc ff-toc" aria-label="Разделы">${secs.map(([id, t], i) => `<button type="button" data-go="${id}">${i + 1}. ${esc(t)}</button>`).join('')}</nav>
      ${secs.map(([id, t, , fn], i) => `<section class="mg-block" id="s-${id}"><h3>${i + 1}. ${esc(t)}</h3>${fn(g)}</section>`).join('')}
      ${g.src ? `<p class="src">Источники: ${g.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : ''}`;
  }

  function bind(root, g) {
    root.addEventListener('click', ev => {
      const go = ev.target.closest('[data-go]');
      if (go) { const el = root.querySelector('#s-' + go.dataset.go); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const tab = ev.target.closest('[data-grp]');
      if (tab) {
        root.querySelectorAll('[data-grp]').forEach(b => b.classList.toggle('on', b === tab));
        root.querySelectorAll('[data-pane]').forEach(d => { d.hidden = d.dataset.pane !== tab.dataset.grp; });
      }
    });
    if (g.screens) window.FFScreen.bind(root, g.screens.filter(s => s.img));
    if (g.parts) window.FFParts.bind(root, g);
  }

  function mount(app, p) {
    app.innerHTML = `<div class="view" style="--pc:${esc(p.color)}"><a class="back" href="#">← Все плагины</a><div class="ff-page"><div class="empty"><span class="big">⏳</span>Загружаю инструкцию…</div></div></div>`;
    const box = app.querySelector('.ff-page');
    load(p).then(g => {
      box.innerHTML = markup(p, g);
      bind(box, g);
    }).catch(e => { box.innerHTML = `<div class="empty"><span class="big">⚠️</span>${esc(e.message)}. Обнови страницу.</div>`; });
  }

  window.FFGuide = { mount, load, markup, G };
})();
