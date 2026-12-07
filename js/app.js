/* Главная и переходы: #p-<id> страница плагина, #conflicts конфликты дорожек, #chains цепочки, #master мастеринг, пусто: главная. */
(function () {
  'use strict';
  const { esc, PLUGINS } = window.FF;
  const app = document.getElementById('app');

  const QUICK = [
    { href: '#conflicts', t: 'Конфликт дорожек', d: 'Как в Pro-Q 4 увидеть, что кик спорит с басом, а пэд с вокалом, и кто кому уступает.', ready: true },
    { href: '#master', t: 'Мастер на клубную громкость', d: 'Pro-L 2 на мастере: громкость в LUFS, True Peak, экспорт из Live.', ready: true },
    { href: '#chains', t: 'Цепочки в Ableton', d: 'Порядок плагинов на кике, басе, группах и мастере.', ready: true },
    { href: '#p-proq3', t: 'Pro-Q 3 или Pro-Q 4', d: 'Чем отличаются и когда нужен старый.' },
  ];

  function card(p, i) {
    const soon = !p.ready && !window.FF_SHOW_ALL;
    return `<a class="pcard${p.big ? ' big' : ''}${soon ? ' soon' : ''}" href="#p-${esc(p.id)}" style="--pc:${esc(p.color)};animation-delay:${i * 60}ms">
      <div class="ph">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : `<div class="ff-ph">${esc(p.short)}</div>`}<span class="tag">${esc(p.type)}${soon ? ' · скоро' : ''}</span></div>
      <div class="bd"><span class="go" aria-hidden="true">→</span><h3>${esc(p.short)}</h3><div class="ty">${esc(p.tagline)}</div><p>${esc(p.what)}</p></div></a>`;
  }

  function home() {
    const page = q => PLUGINS.find(p => `#p-${p.id}` === q.href);
    const ready = q => q.ready || (page(q) && page(q).ready) || window.FF_SHOW_ALL;
    app.innerHTML = `<div class="view">
      <section class="hero ff-hero"><div>
        <span class="eyebrow"><i></i>FabFilter · Ableton Live 12</span>
        <h1><span class="grad">FabFilter</span><br>рабочий гид</h1>
        <p>Что за что отвечает в каждом плагине, какая линия на экране что значит, уроки «сделай в Ableton → что увидишь», настройки по партиям и стилям электронной музыки, заводские пресеты и фишки.</p>
        <div class="steps"><span><b>1</b>Выбери плагин</span><span><b>2</b>Разберись с экраном</span><span><b>3</b>Пройди уроки в Ableton</span></div>
      </div></section>
      <div class="sec-h"><div><h2>Быстрые входы</h2><p>Задачи, с которыми чаще всего приходят к этим плагинам</p></div></div>
      <div class="ff-quick">${QUICK.map(q => `<a class="ff-q${ready(q) ? '' : ' soon'}" href="${esc(q.href)}"><b>${esc(q.t)}</b><p>${esc(q.d)}</p>${ready(q) ? '' : '<span>скоро</span>'}</a>`).join('')}</div>
      <div class="sec-h"><div><h2>Плагины</h2><p>Шесть плагинов, установленных у тебя. Эквалайзер и лимитер разобраны глубже всех.</p></div></div>
      <div class="grid ff-grid">${PLUGINS.map(card).join('')}</div></div>`;
  }

  function notReady(p) {
    app.innerHTML = `<div class="view"><a class="back" href="#">← Все плагины</a><div class="empty"><span class="big">🛠️</span>Инструкция по ${esc(p.short)} в работе.</div></div>`;
  }

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (h.startsWith('p-') || !h ? 'home' : h)));
    window.scrollTo(0, 0);
    if (h.startsWith('p-')) {
      const p = PLUGINS.find(x => x.id === h.slice(2));
      if (p && (p.ready || window.FF_SHOW_ALL)) return window.FFGuide.mount(app, p);
      if (p) return notReady(p);
    }
    if (h === 'conflicts') return window.FFConflicts.mount(app);
    if (h === 'chains') return window.FFChains.mountChains(app);
    if (h === 'master') return window.FFChains.mountMaster(app);
    home();
  }

  window.addEventListener('hashchange', route);
  route();
})();
