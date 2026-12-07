/* Скриншот окна плагина с номерами (решение Артёма 07.12.2026: картинки со справки FabFilter + наши метки).
   Данные экрана: {id, img, title, note, pins:[{n, x, y, t, d}]}; x и y в процентах от картинки, чтобы метки
   стояли на месте при любой ширине. Нажал номер: описание под картинкой; список всех меток ниже (удобно на телефоне). */
(function () {
  'use strict';
  const esc = window.FF.esc;

  function pin(p, sid) {
    return `<button type="button" class="pin" style="left:${+p.x}%;top:${+p.y}%" data-pin="${esc(sid)}:${esc(p.n)}"
      aria-label="${esc(p.n)}. ${esc(p.t)}">${esc(p.n)}</button>`;
  }

  function render(s) {
    const first = s.pins[0];
    return `<figure class="scr" data-scr="${esc(s.id)}">
      <figcaption><b>${esc(s.title)}</b>${s.note ? `<span>${esc(s.note)}</span>` : ''}</figcaption>
      <div class="scr-img"><img src="${esc(s.img)}" alt="${esc(s.alt || s.title)}" loading="lazy">${s.pins.map(p => pin(p, s.id)).join('')}</div>
      <div class="scr-say" aria-live="polite"><b><i>${esc(first.n)}</i>${esc(first.t)}</b><p>${esc(first.d)}</p></div>
      <ol class="scr-list">${s.pins.map(p => `<li><button type="button" data-pin="${esc(s.id)}:${esc(p.n)}"><i>${esc(p.n)}</i><span><b>${esc(p.t)}</b> ${esc(p.d)}</span></button></li>`).join('')}</ol>
    </figure>`;
  }

  function show(fig, s, n) {
    const p = s.pins.find(x => String(x.n) === String(n));
    if (!p) return;
    fig.querySelectorAll('.pin').forEach(b => b.classList.toggle('on', b.dataset.pin === `${s.id}:${p.n}`));
    fig.querySelector('.scr-say').innerHTML = `<b><i>${esc(p.n)}</i>${esc(p.t)}</b><p>${esc(p.d)}</p>`;
  }

  /* Одна подписка на корень: клики по меткам на картинке и в списке. */
  function bind(root, screens) {
    const byId = Object.fromEntries(screens.map(s => [s.id, s]));
    root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-pin]');
      if (!b) return;
      const [sid, n] = b.dataset.pin.split(':');
      const fig = b.closest('.scr');
      if (!fig || !byId[sid]) return;
      show(fig, byId[sid], n);
      if (b.closest('.scr-list')) fig.querySelector('.scr-img').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    root.querySelectorAll('.scr').forEach(fig => {
      const s = byId[fig.dataset.scr];
      if (s) show(fig, s, s.pins[0].n);
    });
  }

  window.FFScreen = { render, bind };
})();
