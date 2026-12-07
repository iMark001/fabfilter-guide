/* Кривые эквалайзера для схем гида (как дисплей Pro-Q: 10 Гц…30 кГц, жёлтая итоговая кривая, точки полос).
   Формулы: аналоговые прототипы (колокол и полки по RBJ, срезы по Баттерворту с крутизной N дБ/окт).
   Это иллюстрация «как примерно выглядит», а не точная копия Pro-Q: у FabFilter своя трактовка Q (мануал Pro-Q 4, Band controls).
   UMD: в браузере window.EqDraw, в node require(). */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EqDraw = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const F_MIN = 10, F_MAX = 30000;
  const LOG_MIN = Math.log10(F_MIN), LOG_SPAN = Math.log10(F_MAX) - LOG_MIN;
  const GRID_HZ = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
  const PLACE_COLOR = { Stereo: '#ffd23f', Left: '#ffffff', Right: '#ff5a5a', Mid: '#5ee07a', Side: '#4da3ff' };

  const db = x => 20 * Math.log10(Math.max(x, 1e-9));
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cutOrder = slope => Math.max(0.25, (Number(slope) || 12) / 6);

  function bellDb(w, g, q) {
    const A = Math.pow(10, g / 40), x = 1 - w * w;
    const num = x * x + Math.pow(w * A / q, 2), den = x * x + Math.pow(w / (A * q), 2);
    return 10 * Math.log10(num / den);
  }
  /* Полки RBJ: |H(jw)|² как отношение модулей комплексных многочленов. */
  function shelfDb(w, g, q, low) {
    const A = Math.pow(10, g / 40), k = Math.sqrt(A) / q;
    const mag2 = (re, im) => re * re + im * im;
    const w2 = w * w;
    if (low) return 10 * Math.log10(A * A * mag2(A - w2, k * w) / mag2(1 - A * w2, k * w));
    return 10 * Math.log10(A * A * mag2(1 - A * w2, k * w) / mag2(A - w2, k * w));
  }

  /* Вклад одной полосы в дБ на частоте f. b: {shape, hz, gain, q, slope, on}. */
  function bandDb(b, f, extraGain) {
    if (b.on === false) return 0;
    const w = f / b.hz, q = b.q || 1, g = (b.gain || 0) + (extraGain || 0), n = cutOrder(b.slope);
    switch (b.shape) {
      case 'Bell': return bellDb(w, g, q);
      case 'Low Shelf': return shelfDb(w, g, Math.min(q, 2) * 0.71, true);
      case 'High Shelf': return shelfDb(w, g, Math.min(q, 2) * 0.71, false);
      case 'Low Cut': return b.slope === 'Brickwall' ? (f < b.hz ? -120 : 0) : db(1 / Math.sqrt(1 + Math.pow(1 / w, 2 * n)));
      case 'High Cut': return b.slope === 'Brickwall' ? (f > b.hz ? -120 : 0) : db(1 / Math.sqrt(1 + Math.pow(w, 2 * n)));
      case 'Notch': { const x = 1 - w * w; return 10 * Math.log10((x * x + 1e-6) / (x * x + Math.pow(w / q, 2))); }
      case 'Band Pass': { const x = 1 - w * w, r = Math.pow(w / q, 2); return 10 * Math.log10(r / (x * x + r)) * n / 2; }
      case 'Tilt Shelf': return shelfDb(w, g / 2, 0.5, false) + shelfDb(w, -g / 2, 0.5, true);
      case 'Flat Tilt': return Math.max(-1, Math.min(1, Math.log2(w) / 5)) * g / 2;
      default: return 0; // All Pass: громкость не меняет
    }
  }

  const totalDb = (bands, f, useDyn) => bands.reduce((s, b) => s + bandDb(b, f, useDyn && b.dyn ? b.dyn : 0), 0);
  const xOf = (f, w) => (Math.log10(f) - LOG_MIN) / LOG_SPAN * w;
  const fOf = (x, w) => Math.pow(10, LOG_MIN + x / w * LOG_SPAN);
  const hzLabel = f => (f >= 1000 ? `${+(f / 1000).toFixed(f % 1000 ? 1 : 0)}k` : `${Math.round(f)}`);

  function path(fn, w, h, range) {
    const pts = [];
    for (let x = 0; x <= w; x += 2) {
      const v = Math.max(-range * 1.05, Math.min(range * 1.05, fn(fOf(x, w))));
      pts.push(`${x.toFixed(1)},${(h / 2 - v / range * (h / 2)).toFixed(1)}`);
    }
    return 'M' + pts.join('L');
  }
  /* Схематичный спектр дорожки: точки [Гц, дБ относительно 0] → сглаженная заливка снизу. */
  function spectrumPath(pts, w, h, range) {
    const y = v => h / 2 - v / range * (h / 2);
    const fn = f => {
      if (f <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) {
        if (f <= pts[i][0]) {
          const [f0, v0] = pts[i - 1], [f1, v1] = pts[i];
          const t = (Math.log(f) - Math.log(f0)) / (Math.log(f1) - Math.log(f0));
          return v0 + (v1 - v0) * (0.5 - Math.cos(Math.PI * t) / 2);
        }
      }
      return pts[pts.length - 1][1];
    };
    return `${path(fn, w, h, range)}L${w},${h}L0,${h}Z`;
  }

  function grid(w, h, range) {
    const v = GRID_HZ.map(f => `<line x1="${xOf(f, w).toFixed(1)}" y1="0" x2="${xOf(f, w).toFixed(1)}" y2="${h}" class="eq-g"/>
      <text x="${(xOf(f, w) + 3).toFixed(1)}" y="${h - 4}" class="eq-t">${hzLabel(f)}</text>`).join('');
    const step = range > 12 ? 10 : range > 6 ? 6 : 3;
    let hz = '';
    for (let d = -range + step; d < range; d += step) {
      const y = (h / 2 - d / range * (h / 2)).toFixed(1);
      hz += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" class="${d === 0 ? 'eq-0' : 'eq-g'}"/><text x="${w - 4}" y="${(+y - 3).toFixed(1)}" class="eq-t eq-r">${d > 0 ? '+' : ''}${d}</text>`;
    }
    return v + hz;
  }

  /* Группы итоговых кривых: [{place, bands}]. Только стерео-полосы: одна жёлтая кривая. */
  function curveGroups(bands) {
    const st = bands.filter(b => !b.place || b.place === 'Stereo');
    const places = [...new Set(bands.map(b => b.place).filter(pl => pl && pl !== 'Stereo'))];
    const out = places.map(pl => ({ place: pl, bands: st.concat(bands.filter(b => b.place === pl)) }));
    if (st.length || !out.length) out.unshift({ place: 'Stereo', bands: st });
    return out;
  }

  /* opts: {w,h,range,spectra:[{pts,cls,label}],collide:[[f1,f2]],focus:n,labels} */
  function svg(bands, opts) {
    const o = Object.assign({ w: 640, h: 220, range: 12, spectra: [], collide: [], labels: true }, opts || {});
    const { w, h, range } = o;
    const y = v => h / 2 - v / range * (h / 2);
    const zones = o.collide.map(([a, b]) => `<rect x="${xOf(a, w).toFixed(1)}" y="0" width="${(xOf(b, w) - xOf(a, w)).toFixed(1)}" height="${h}" class="eq-col"/>`).join('');
    const spectra = o.spectra.map(s => `<path d="${spectrumPath(s.pts, w, h, range)}" class="eq-sp ${esc(s.cls || '')}"/>`
      + (s.label ? `<text x="${xOf(s.at || s.pts[1][0], w).toFixed(1)}" y="${(y(s.labelDb != null ? s.labelDb : Math.max(...s.pts.map(p => p[1]))) - 6).toFixed(1)}" class="eq-sl ${esc(s.cls || '')}">${esc(s.label)}</text>` : '')).join('');
    const one = bands.map((b, i) => `<path d="${path(f => bandDb(b, f), w, h, range)}" class="eq-band${o.focus === i + 1 ? ' on' : ''}" style="--bc:${PLACE_COLOR[b.place] || PLACE_COLOR.Stereo}"/>`).join('');
    /* Как в Pro-Q: полосы на одних каналах складываются в свою итоговую кривую своего цвета (мануал, Stereo options).
       Жёлтая: полосы на оба канала. Зелёная Mid, синяя Side и т. д.: эти полосы плюс общие. */
    const groups = curveGroups(bands);
    const curve = (bb, useDyn, cls, place) => `<path d="${path(f => totalDb(bb, f, useDyn), w, h, range)}" class="${cls}" style="--tc:${PLACE_COLOR[place]}"/>`;
    const dyn = groups.filter(g => g.bands.some(b => b.dyn)).map(g => curve(g.bands, true, 'eq-dyn', g.place)).join('');
    const total = groups.map(g => curve(g.bands, false, 'eq-total', g.place)).join('');
    const dots = o.labels ? bands.map((b, i) => {
      const own = (groups.find(g => g.place === (b.place || 'Stereo')) || groups[0]).bands;
      const cx = xOf(b.hz, w), gy = ['Bell', 'Low Shelf', 'High Shelf', 'Tilt Shelf', 'Flat Tilt'].includes(b.shape) ? y(b.gain || 0) : y(totalDb(own, b.hz, false));
      return `<g class="eq-dot${b.dyn ? ' dyn' : ''}${b.spectral ? ' spec' : ''}" style="--bc:${PLACE_COLOR[b.place] || PLACE_COLOR.Stereo}"><circle cx="${cx.toFixed(1)}" cy="${Math.max(9, Math.min(h - 9, gy)).toFixed(1)}" r="9"/><text x="${cx.toFixed(1)}" y="${(Math.max(9, Math.min(h - 9, gy)) + 4).toFixed(1)}">${esc(b.n || i + 1)}</text></g>`;
    }).join('') : '';
    return `<svg class="eqsvg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.aria || 'Схема кривой эквалайзера')}">${grid(w, h, range)}${zones}${spectra}${one}${dyn}${total}${dots}</svg>`;
  }

  return { bandDb, totalDb, svg, curveGroups, xOf, fOf, hzLabel, PLACE_COLOR, F_MIN, F_MAX };
});
