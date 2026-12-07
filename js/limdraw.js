/* Схема дисплея Pro-L 2: вход (светлый), выход (тёмно-синий), подавление (красное сверху), громкость (тонкая
   оранжевая), потолок Output (пунктир). Сигнал условный: это схема, не настоящий звук.
   UMD: в браузере window.LimDraw, в node require() для тестов. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LimDraw = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = 240;
  const BOTTOM = -30;

  /* Условный уровень дорожки до Gain, дБ: удары кика, хэты между ними, «тело» микса. */
  function signal(kind) {
    const out = [];
    for (let i = 0; i < N; i++) {
      const beat = i % 30, off = (i + 15) % 30;
      const body = -20 + 2.5 * Math.sin(i * 0.7) + 1.5 * Math.sin(i * 2.3);
      let v = body;
      if (kind === 'dense') v = -13 + 2 * Math.sin(i * 0.9) + 1.5 * Math.sin(i * 3.1);
      if (beat < 12) v = Math.max(v, (kind === 'dense' ? -4 : -6) - beat * 1.1);
      if (off < 4) v = Math.max(v, -12 - off * 2);
      out.push(v);
    }
    return out;
  }

  /* Подавление: сразу на пике (lookahead), отпускает со скоростью rel дБ за точку. */
  function limit(input, gain, ceiling, rel) {
    const gr = [];
    let g = 0;
    for (let i = 0; i < input.length; i++) {
      const need = Math.max(0, input[i] + gain - ceiling);
      g = Math.max(need, g - rel);
      gr.push(g);
    }
    return { inG: input.map(v => v + gain), gr, out: input.map((v, i) => v + gain - gr[i]) };
  }

  function loudness(out, win) {
    const pw = out.map(v => Math.pow(10, v / 10));
    return out.map((_, i) => {
      const a = Math.max(0, i - win);
      const s = pw.slice(a, i + 1);
      return 10 * Math.log10(s.reduce((x, y) => x + y, 0) / s.length);
    });
  }

  function svg(o = {}) {
    const w = o.w || 760, h = o.h || 210, pad = 34;
    const gain = o.gain == null ? 6 : o.gain, ceiling = o.ceiling == null ? -1 : o.ceiling;
    const r = limit(signal(o.kind), gain, ceiling, o.rel || 0.6);
    const x = i => (i / (N - 1)) * (w - pad);
    const y = db => (Math.min(0, Math.max(BOTTOM, db)) / BOTTOM) * h;
    const area = arr => `M0,${h} ` + arr.map((v, i) => `L${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ') + ` L${x(N - 1).toFixed(1)},${h} Z`;
    const line = arr => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const grPath = `M0,0 ` + r.gr.map((v, i) => `L${x(i).toFixed(1)},${(y(-v)).toFixed(1)}`).join(' ') + ` L${x(N - 1).toFixed(1)},0 Z`;
    const grid = [0, -6, -12, -18, -24].map(d => `<line class="ld-grid" x1="0" x2="${w - pad}" y1="${y(d)}" y2="${y(d)}"/><text class="ld-db" x="${w - pad + 4}" y="${y(d) + 4}">${d}</text>`).join('');
    const parts = [
      grid,
      o.input === false ? '' : `<path class="ld-in" d="${area(r.inG)}"/>`,
      `<path class="ld-out" d="${area(r.out)}"/>`,
      `<path class="ld-gr" d="${grPath}"/>`,
      `<line class="ld-ceil" x1="0" x2="${w - pad}" y1="${y(ceiling)}" y2="${y(ceiling)}"/>`,
      o.loud === false ? '' : `<path class="ld-loud" d="${line(loudness(r.out, 30))}"/>`,
    ];
    return `<svg class="ld" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.aria || 'Схема дисплея Pro-L 2')}">${parts.join('')}</svg>`;
  }

  const LEGEND = [
    ['ld-k-in', 'Светлое', 'вход (после Gain)'],
    ['ld-k-out', 'Тёмно-синее', 'выход'],
    ['ld-k-gr', 'Красное сверху', 'сколько срезано'],
    ['ld-k-loud', 'Тонкая оранжевая', 'громкость'],
    ['ld-k-ceil', 'Пунктир', 'потолок Output'],
  ];
  const legend = () => `<ul class="ld-legend">${LEGEND.map(([c, t, d]) => `<li><i class="${c}"></i><b>${t}</b> ${d}</li>`).join('')}</ul>`;

  return { svg, legend, signal, limit, loudness };
});
