/* «По партиям и стилям» (формула гида UAD: партия → стиль → настройки с объяснением).
   Данные: g.parts = { styles:[{id,name,color}], list:[{id,name,icon,bands:[{…, why}],note,styles:{<стиль>:{t, bands?}}}] }.
   Числа: стартовые точки, «доводи на слух». */
(function () {
  'use strict';
  const { esc } = window.FF;
  const GAIN_SHAPES = ['Bell', 'Low Shelf', 'High Shelf', 'Tilt Shelf', 'Flat Tilt'];
  const RU = { Bell: 'Колокол', 'Low Shelf': 'Полка низ', 'Low Cut': 'Срез низа', 'High Shelf': 'Полка верх', 'High Cut': 'Срез верха',
    Notch: 'Режекция', 'Band Pass': 'Полосовой', 'Tilt Shelf': 'Наклон', 'Flat Tilt': 'Плоский наклон', 'All Pass': 'Фазовый' };

  const hz = f => (f >= 1000 ? `${+(f / 1000).toFixed(f % 1000 ? 1 : 0)} кГц` : `${Math.round(f)} Гц`);
  const sign = v => (v > 0 ? `+${v}` : `${v}`.replace('-', '−'));

  function bandText(b) {
    const parts = [`${b.shape}`, hz(b.hz)];
    if (GAIN_SHAPES.includes(b.shape) && b.gain) parts.push(`${sign(b.gain)} дБ`);
    if (['Low Cut', 'High Cut'].includes(b.shape)) parts.push(b.slope === 'Brickwall' ? 'Brickwall' : `${b.slope || 12} дБ/окт`);
    else if (b.q && b.shape !== 'All Pass') parts.push(`Q ${b.q}`);
    if (b.dyn) parts.push(`${b.spectral ? 'спектральная' : 'динамика'} ${sign(b.dyn)} дБ${b.ext_sc ? ' от сайдчейна' : ''}`);
    if (b.place && b.place !== 'Stereo') parts.push(b.place);
    if (b.on === false) parts.push('выключена');
    return parts.join(', ');
  }
  const bandLine = (b, i) => `<li><i>${esc(b.n || i + 1)}</i>${esc(bandText(b))}${b.why ? `<span>${esc(b.why)}</span>` : ''}</li>`;

  function render(g) {
    const P = g.parts;
    return `<p class="mg-note">${esc(P.intro || 'Выбери партию и стиль: увидишь стартовые настройки, каждую с объяснением и что меняется в этом стиле. Числа: точка старта, дальше доводи на слух.')}</p>
      <div class="picker ff-picker">
        <div class="pstep"><h3><span class="num">1</span>Партия</h3><div class="chips">${P.list.map(p => `<button type="button" class="chip" data-part="${esc(p.id)}"><span class="ic">${esc(p.icon || '')}</span>${esc(p.name)}</button>`).join('')}</div></div>
        <div class="pstep"><h3><span class="num">2</span>Стиль</h3><div class="chips">${P.styles.map(s => `<button type="button" class="chip style-chip" style="--c:${esc(s.color)}" data-style="${esc(s.id)}">${esc(s.name)}<small>${esc(s.desc || '')}</small></button>`).join('')}</div></div>
      </div><div class="ff-pres" aria-live="polite"></div>`;
  }

  function result(g, partId, styleId) {
    const P = g.parts, part = P.list.find(p => p.id === partId), st = P.styles.find(s => s.id === styleId);
    if (!part) return '<div class="empty"><span class="big">👆</span>Выбери партию</div>';
    const sv = st && part.styles ? part.styles[st.id] : null;
    const set = (sv && sv.set) || part.set;
    const bands = set ? null : (sv && sv.bands) || part.bands;
    const body = set
      ? `${part.lim ? `<div class="ff-eq">${window.LimDraw.svg(Object.assign({ aria: part.name }, part.lim, sv && sv.lim))}${window.LimDraw.legend()}</div>` : ''}
        <ul class="ff-bands">${set.map((x, i) => `<li><i>${i + 1}</i>${esc(x.k)}: ${esc(x.v)}${x.why ? `<span>${esc(x.why)}</span>` : ''}</li>`).join('')}</ul>`
      : `<div class="ff-eq">${window.EqDraw.svg(bands, { w: 760, h: 230, range: part.range || 12, aria: part.name })}</div>
        <ul class="ff-bands">${bands.map(bandLine).join('')}</ul>`;
    return `<div class="result"><div class="rhead" style="--sc:${esc(st ? st.color : '#ffd23f')}"><span class="t">${esc(part.name)}${st ? ` · ${esc(st.name)}` : ''}</span>
        ${part.note ? `<span class="note">${esc(part.note)}</span>` : ''}</div>
      ${body}
      ${sv ? `<p class="ff-style"><b>${esc(st.name)}:</b> ${esc(sv.t)}</p>` : st ? '<p class="mg-note">Для этого стиля база без изменений.</p>' : '<p class="mg-note">Выбери стиль, чтобы увидеть, что в нём меняется.</p>'}
      ${part.dont ? `<p class="mg-cerr"><b>Не делай:</b> ${esc(part.dont)}</p>` : ''}</div>`;
  }

  function bind(root, g) {
    let cur = { part: g.parts.list[0].id, style: null };
    const out = root.querySelector('.ff-pres');
    const paint = () => {
      root.querySelectorAll('[data-part]').forEach(b => b.classList.toggle('on', b.dataset.part === cur.part));
      root.querySelectorAll('[data-style]').forEach(b => b.classList.toggle('on', b.dataset.style === cur.style));
      out.innerHTML = result(g, cur.part, cur.style);
    };
    root.querySelector('.ff-picker').addEventListener('click', ev => {
      const p = ev.target.closest('[data-part]'), s = ev.target.closest('[data-style]');
      if (p) cur = { ...cur, part: p.dataset.part };
      if (s) cur = { ...cur, style: cur.style === s.dataset.style ? null : s.dataset.style };
      if (p || s) paint();
    });
    paint();
  }

  window.FFParts = { render, bind, bandLine, bandText, RU };
})();
