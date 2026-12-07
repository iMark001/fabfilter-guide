/* Проверки данных гида: полнота инструкции, уроки, номера на скриншотах, пресеты, партии, раздел конфликтов,
   отсутствие длинных тире и имён из отчёта исследования. Данные грузятся как в браузере: через window.FF. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(ROOT, 'Рабочие материалы');

function loadAll() {
  const G = {};
  const ctx = { window: {}, console };
  ctx.self = ctx.window;
  ctx.window.FF = { addGuide: (id, part) => { G[id] = Object.assign(G[id] || { id }, part); } };
  vm.createContext(ctx);
  const run = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  run('data/plugins.js');
  ctx.window.FF.addGuide = (id, part) => { G[id] = Object.assign(G[id] || { id }, part); };
  const P = ctx.window.FF.PLUGINS;
  for (const p of P) for (const f of p.files || []) run(`data/guides/${f}`);
  run('data/conflicts.js');
  run('data/chains.js');
  return { P, G, C: ctx.window.FF.CONFLICTS, CH: ctx.window.FF.CHAINS, MA: ctx.window.FF.MASTER };
}
const { P, G, C, CH, MA } = loadAll();
const SHAPES = ['Bell', 'Low Shelf', 'Low Cut', 'High Shelf', 'High Cut', 'Notch', 'Band Pass', 'Tilt Shelf', 'Flat Tilt', 'All Pass'];
const filled = s => typeof s === 'string' && s.trim().length > 0;

test('у готового плагина все файлы на месте и инструкция полная', () => {
  for (const p of P.filter(x => x.ready)) {
    for (const f of p.files) assert.ok(fs.existsSync(path.join(ROOT, 'data/guides', f)), `${p.id}: нет файла ${f}`);
    if (p.img) assert.ok(fs.existsSync(path.join(ROOT, p.img)), `${p.id}: нет картинки ${p.img}`);
    const g = G[p.id];
    const FULL = ['idea', 'flow', 'colors', 'shapes', 'groups', 'mistakes', 'lessons', 'parts', 'presets', 'ableton', 'tricks', 'pro', 'src', 'screens'];
    const LITE = ['idea', 'flow', 'diff', 'colors', 'groups', 'mistakes', 'lessons', 'presets', 'ableton', 'tricks', 'src', 'screens'];
    for (const k of p.lite ? LITE : FULL) {
      assert.ok(g[k] && (typeof g[k] === 'string' || g[k].length || Object.keys(g[k]).length), `${p.id}: нет раздела ${k}`);
    }
  }
});

test('каждая ручка описана: где, за что отвечает', () => {
  for (const g of Object.values(G)) for (const gr of g.groups || []) for (const c of gr.items) {
    assert.ok(filled(c.n) && filled(c.does), `${g.id}/${gr.t}: ручка без названия или описания`);
  }
});

test('каждый урок: цель и шаги «действие + что увидишь или услышишь»', () => {
  for (const g of Object.values(G)) for (const l of g.lessons || []) {
    assert.ok(filled(l.t) && filled(l.goal), `${g.id}: урок без названия или цели`);
    assert.ok(l.steps.length >= 3, `${l.t}: меньше 3 шагов`);
    for (const s of l.steps) assert.ok(filled(s.do) && (filled(s.see) || filled(s.hear)), `${l.t}: шаг без действия или результата`);
    for (const b of (l.eq && l.eq.bands) || []) assert.ok(SHAPES.includes(b.shape), `${l.t}: неизвестная форма ${b.shape}`);
  }
});

test('каждый номер на скриншоте: внутри картинки, с названием и объяснением, без повторов', () => {
  for (const g of Object.values(G)) for (const s of g.screens || []) {
    assert.ok(fs.existsSync(path.join(ROOT, s.img)), `${s.id}: нет картинки ${s.img}`);
    const seen = new Set();
    for (const p of s.pins) {
      assert.ok(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100, `${s.id}:${p.n} вне картинки`);
      assert.ok(filled(p.t) && filled(p.d), `${s.id}:${p.n} без текста`);
      assert.ok(!seen.has(p.n), `${s.id}: номер ${p.n} повторяется`);
      seen.add(p.n);
    }
    assert.deepEqual([...seen], Array.from({ length: s.pins.length }, (_, i) => i + 1), `${s.id}: номера не по порядку`);
  }
});

test('партии: известные формы, стили из списка, у каждой полосы объяснение', () => {
  for (const g of Object.values(G)) {
    if (!g.parts) continue;
    const ids = new Set(g.parts.styles.map(s => s.id));
    for (const part of g.parts.list) {
      assert.ok(part.bands || part.set, `${part.id}: нет ни полос, ни настроек`);
      for (const b of part.bands || []) {
        assert.ok(SHAPES.includes(b.shape), `${part.id}: форма ${b.shape}`);
        assert.ok(filled(b.why), `${part.id}: полоса ${b.shape} без объяснения`);
      }
      for (const x of part.set || []) assert.ok(filled(x.k) && filled(x.v) && filled(x.why), `${part.id}: настройка без объяснения`);
      for (const [sid, sv] of Object.entries(part.styles || {})) {
        assert.ok(ids.has(sid), `${part.id}: неизвестный стиль ${sid}`);
        assert.ok(filled(sv.t), `${part.id}/${sid}: пустой текст`);
      }
    }
  }
});

test('пресеты Pro-Q 4 на сайте совпадают с файлами заводских пресетов', { skip: !fs.existsSync(path.join(WORK, 'пресеты/proq4.json')) }, () => {
  const src = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(WORK, 'пресеты/proq4.json'), 'utf8')).map(p => [`${p.folder}/${p.name}`, p]));
  const g = G.proq4;
  for (const p of g.presets) {
    const key = `${p.folder}/${p.name}`;
    assert.ok(src[key], `нет пресета ${key}`);
    const a = g.presetBands[key].bands, b = src[key].bands;
    assert.equal(a.length, b.length, `${key}: число полос`);
    a.forEach((x, i) => {
      for (const k of ['shape', 'hz', 'gain', 'q', 'place', 'dyn']) assert.deepEqual(x[k], b[i][k], `${key} полоса ${i + 1}: ${k}`);
    });
  }
});

test('страница «чем отличается»: у каждого отличия есть Pro-Q 3, Pro-Q 4 и что это значит', () => {
  for (const p of P.filter(x => x.lite)) {
    assert.ok(P.some(x => x.id === p.lite && x.ready), `${p.id}: нет готовой страницы ${p.lite}`);
    for (const d of G[p.id].diff) assert.ok(filled(d.t) && filled(d.q3) && filled(d.q4) && filled(d.mean), `${p.id}: неполное отличие ${d.t}`);
  }
});

test('пресеты Pro-Q 3 на сайте совпадают с файлами заводских пресетов', { skip: !fs.existsSync(path.join(WORK, 'пресеты/proq3.json')) }, () => {
  const all = JSON.parse(fs.readFileSync(path.join(WORK, 'пресеты/proq3.json'), 'utf8'));
  const src = Object.fromEntries(all.map(p => [`${p.folder}/${p.name}`, p]));
  const g = G.proq3;
  assert.equal(g.presetsCount, all.length, 'число пресетов');
  for (const p of g.presets) {
    const key = `${p.folder}/${p.name}`;
    assert.ok(src[key], `нет пресета ${key}`);
    assert.ok(filled(p.what) && filled(p.use) && filled(p.q4), `${key}: без описания`);
    const a = g.presetBands[key].bands, b = src[key].bands;
    assert.equal(a.length, b.length, `${key}: число полос`);
    a.forEach((x, i) => {
      for (const k of ['shape', 'hz', 'gain', 'q', 'slope', 'place', 'dyn']) assert.deepEqual(x[k], b[i][k], `${key} полоса ${i + 1}: ${k}`);
    });
  }
});

test('пресеты Pro-L 2 на сайте совпадают с файлами пресетов', { skip: !fs.existsSync(path.join(WORK, 'пресеты/prol2.json')) }, () => {
  const src = JSON.parse(fs.readFileSync(path.join(WORK, 'пресеты/prol2.json'), 'utf8'));
  const by = Object.fromEntries(src.map(p => [`${p.folder || 'Корень'}/${p.name}`, p]));
  const g = G.prol2;
  assert.equal(g.presetsCount, src.length, 'число пресетов');
  for (const p of g.presets) {
    const s = by[`${p.folder}/${p.name}`];
    assert.ok(s, `нет пресета ${p.folder}/${p.name}`);
    for (const k of Object.keys(p.set)) assert.deepEqual(p.set[k], s[k], `${p.name}: ${k}`);
    assert.ok(filled(p.what) && filled(p.use), `${p.name}: без описания`);
  }
  const styles = Object.values(g.presetStyles).reduce((a, b) => a + b, 0);
  assert.equal(styles, src.length, 'стили по пресетам');
});

const SAT = path.join(WORK, 'пресеты/saturn2.json');
test('пресеты Saturn 2 на сайте совпадают с файлами пресетов', { skip: !fs.existsSync(SAT) }, () => {
  const src = JSON.parse(fs.readFileSync(SAT, 'utf8'));
  const by = Object.fromEntries(src.map(p => [`${p.folder || 'Корень'}/${p.name}`, p]));
  const g = G.saturn2;
  assert.equal(g.presetsRead, src.length, 'прочитано пресетов');
  assert.equal(g.presetsWithXY, src.filter(p => p.sources.xy).length, 'пресетов со слайдерами или XY');
  for (const p of g.presets) {
    const s = by[`${p.folder}/${p.name}`];
    assert.ok(s, `нет пресета ${p.folder}/${p.name}`);
    for (const k of ['input', 'output', 'mix', 'ms', 'linear']) assert.equal(p.sat[k], s[k], `${p.name}: ${k}`);
    assert.equal(p.sat.bands.length, s.bands.length, `${p.name}: число полос`);
    p.sat.bands.forEach((b, i) => {
      const t = s.bands[i];
      assert.deepEqual([b.style, b.drive, b.dyn, b.mix, b.level], [t.style, t.drive, t.dynamics, t.mix, t.level], `${p.name}: полоса ${i + 1}`);
      if ('to' in b) assert.equal(b.to, t.xover_hz, `${p.name}: раздел полосы ${i + 1}`);
    });
    assert.ok(filled(p.what) && filled(p.use), `${p.name}: без описания`);
  }
});

test('Saturn 2: числа у стилей искажения совпадают с заводскими пресетами', { skip: !fs.existsSync(SAT) }, () => {
  const bands = JSON.parse(fs.readFileSync(SAT, 'utf8')).flatMap(p => p.bands);
  const fams = G.saturn2.shapes.flatMap(s => s.fam);
  assert.equal(new Set(fams).size, 28, 'все 28 стилей ровно по разу');
  for (const sh of G.saturn2.shapes) {
    const n = bands.filter(b => sh.fam.includes(b.style)).length;
    assert.match(sh.stat, new RegExp(`(^|\\D)${n} полос[аы]? из ${bands.length}(\\D|$)`), `${sh.n}: ждали ${n} из ${bands.length}`);
  }
  for (const b of bands) assert.ok(fams.includes(b.style), `стиль ${b.style} не описан`);
});

const VOL = path.join(WORK, 'пресеты/volcano3.json');
test('пресеты Volcano 3 на сайте совпадают с файлами пресетов', { skip: !fs.existsSync(VOL) }, () => {
  const src = JSON.parse(fs.readFileSync(VOL, 'utf8'));
  const by = Object.fromEntries(src.map(p => [`${p.folder || 'Корень'}/${p.name}`, p]));
  const g = G.volcano3;
  assert.equal(g.presetsRead, src.length, 'прочитано пресетов');
  assert.equal(g.presetsWithXY, src.filter(p => p.sources.xy).length, 'пресетов со слайдерами или XY');
  for (const p of g.presets) {
    const s = by[`${p.folder}/${p.name}`];
    assert.ok(s, `нет пресета ${p.folder}/${p.name}`);
    for (const k of ['input', 'output', 'mix', 'mode', 'hq', 'automute']) assert.equal(p.vol[k], s[k], `${p.name}: ${k}`);
    assert.equal(p.vol.filters.length, s.filters.length, `${p.name}: число фильтров`);
    p.vol.filters.forEach((f, i) => {
      const t = s.filters[i];
      const k = ['shape', 'style', 'slope', 'hz', 'peak', 'drive', 'level'];
      assert.deepEqual(k.map(x => f[x]), k.map(x => t[x]), `${p.name}: фильтр ${i + 1}`);
    });
    assert.ok(filled(p.what) && filled(p.use), `${p.name}: без описания`);
  }
});

test('Volcano 3: числа у стилей и форм совпадают с заводскими пресетами', { skip: !fs.existsSync(VOL) }, () => {
  const filters = JSON.parse(fs.readFileSync(VOL, 'utf8')).flatMap(p => p.filters);
  const styles = G.volcano3.shapes.map(s => s.n);
  assert.equal(new Set(styles).size, 11, 'все 11 стилей ровно по разу');
  for (const sh of G.volcano3.shapes) {
    const n = filters.filter(f => f.style === sh.n).length;
    assert.match(sh.stat, new RegExp(`(^|\\D)${n} фильтр(а|ов)? из ${filters.length}(\\D|$)`), `${sh.n}: ждали ${n} из ${filters.length}`);
  }
  for (const f of filters) assert.ok(styles.includes(f.style), `стиль ${f.style} не описан`);
  const shape = G.volcano3.groups.flatMap(g => g.items).find(c => c.n.startsWith('Shape'));
  for (const s of new Set(filters.map(f => f.shape))) {
    const n = filters.filter(f => f.shape === s).length;
    assert.match(shape.preset, new RegExp(`${s} ${n}(\\D|$)`), `форма ${s}: ждали ${n}`);
  }
});

test('раздел «Конфликт дорожек» полный', () => {
  for (const k of ['tagline', 'lead', 'what', 'see', 'pairs', 'fixes', 'mistakes', 'src']) assert.ok(C[k], `нет ${k}`);
  for (const s of C.see) assert.ok(filled(s.do) && (filled(s.see) || filled(s.hear)), 'шаг без результата');
  for (const f of C.fixes) assert.ok(filled(f.t) && filled(f.d), 'способ без описания');
});

test('ссылки на источники ведут на https', () => {
  const all = [...Object.values(G).flatMap(g => g.src || []), ...C.src, ...CH.src, ...MA.src];
  for (const [t, u] of all) assert.ok(filled(t) && /^https:\/\//.test(u), `плохая ссылка ${t} ${u}`);
  for (const p of P) assert.ok(/^https:\/\//.test(p.manual), `${p.id}: ссылка на мануал`);
});

test('в текстах сайта нет длинных тире', () => {
  const files = ['index.html', 'data/plugins.js', 'data/conflicts.js', 'data/chains.js', ...fs.readdirSync(path.join(ROOT, 'data/guides')).map(f => `data/guides/${f}`)];
  for (const f of files) assert.ok(!fs.readFileSync(path.join(ROOT, f), 'utf8').includes('—'), `длинное тире в ${f}`);
});

test('на сайте нет имён из отчёта исследования', { skip: !fs.existsSync(path.join(WORK, 'исследование/имена.txt')) }, () => {
  const names = fs.readFileSync(path.join(WORK, 'исследование/имена.txt'), 'utf8').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
  const files = ['index.html', 'data/plugins.js', 'data/conflicts.js', 'data/chains.js', ...fs.readdirSync(path.join(ROOT, 'data/guides')).map(f => `data/guides/${f}`)];
  for (const f of files) {
    const txt = fs.readFileSync(path.join(ROOT, f), 'utf8').toLowerCase();
    for (const n of names) assert.ok(!txt.includes(n.toLowerCase()), `имя «${n}» в ${f}`);
  }
});

const TWIN = path.join(WORK, 'пресеты/twin3.json');
test('пресеты Twin 3 на сайте совпадают с файлами пресетов', { skip: !fs.existsSync(TWIN) }, () => {
  const src = JSON.parse(fs.readFileSync(TWIN, 'utf8'));
  const by = Object.fromEntries(src.map(p => [`${p.folder || 'Корень'}/${p.name}`, p]));
  const g = G.twin3;
  assert.equal(g.presetsRead, src.length, 'прочитано пресетов');
  assert.equal(g.presetsWithXY, src.filter(p => p.sources.xy).length, 'пресетов со слайдерами или XY');
  for (const p of g.presets) {
    const s = by[`${p.folder}/${p.name}`];
    assert.ok(s, `нет пресета ${p.folder}/${p.name}`);
    assert.equal(p.twin.osc.length, s.osc.filter(o => o.on).length, `${p.name}: число генераторов`);
    assert.equal(p.twin.flt.length, s.filters.filter(f => f.on).length, `${p.name}: число фильтров`);
    p.twin.osc.forEach((o, i) => assert.ok(o.startsWith(s.osc.filter(x => x.on)[i].wave), `${p.name}: генератор ${i + 1}`));
    p.twin.flt.forEach((f, i) => assert.ok(f.startsWith(`${s.filters.filter(x => x.on)[i].shape}: ${s.filters.filter(x => x.on)[i].style}`), `${p.name}: фильтр ${i + 1}`));
    assert.equal(p.twin.slots, s.slots.length, `${p.name}: слоты`);
    assert.equal(!!p.twin.lines.find(l => l.startsWith('Арпеджиатор')), !!s.arp, `${p.name}: арпеджиатор`);
    assert.ok(filled(p.what) && filled(p.use), `${p.name}: без описания`);
  }
});

test('Twin 3: числа у стилей фильтра совпадают с заводскими пресетами', { skip: !fs.existsSync(TWIN) }, () => {
  const filters = JSON.parse(fs.readFileSync(TWIN, 'utf8')).flatMap(p => p.filters);
  const styles = G.twin3.shapes.map(s => s.n);
  assert.equal(new Set(styles).size, 11, 'все 11 стилей ровно по разу');
  for (const sh of G.twin3.shapes) {
    const n = filters.filter(f => f.style === sh.n).length;
    assert.match(sh.stat, new RegExp(`(^|\\D)${n} фильтр(а|ов)? из ${filters.length}(\\D|$)`), `${sh.n}: ждали ${n} из ${filters.length}`);
  }
  for (const f of filters) assert.ok(styles.includes(f.style), `стиль ${f.style} не описан`);
});

test('цепочки и мастеринг заполнены полностью', () => {
  const ids = new Set(P.filter(p => p.ready).map(p => p.id));
  const step = (s, where) => {
    assert.ok(filled(s.dev) && filled(s.set) && filled(s.why), `${where}: устройство, настройка и зачем`);
    assert.ok(s.plug === null || ids.has(s.plug), `${where}: ссылка на плагин ${s.plug}`);
  };
  for (const r of [...CH.rules, ...CH.ableton]) assert.ok(filled(r.t) && filled(r.d), `правило ${r.t}`);
  assert.equal(CH.chains.length, 9);
  assert.equal(new Set(CH.chains.map(c => c.id)).size, CH.chains.length, 'id цепочек не повторяются');
  for (const c of CH.chains) {
    assert.ok(filled(c.name) && filled(c.icon) && filled(c.dont) && c.steps.length >= 3, `цепочка ${c.id}`);
    c.steps.forEach((s, i) => step(s, `${c.id} шаг ${i + 1}`));
  }
  MA.chain.forEach((s, i) => step(s, `мастер шаг ${i + 1}`));
  assert.equal(MA.chain.at(-1).plug, 'prol2', 'на мастере Pro-L 2 последним');
  assert.equal(CH.chains.find(c => c.id === 'master').steps.at(-1).plug, 'prol2', 'в цепочке «Мастер» Pro-L 2 последним');
  for (const t of MA.targets) assert.ok(['where', 'lufs', 'tp', 'note'].every(k => filled(t[k])), `цель ${t.where}`);
  for (const s of [...MA.steps, ...MA.export]) assert.ok(filled(s.do) && (filled(s.see) || filled(s.hear)), `шаг ${s.do}`);
  for (const m of [...CH.mistakes, ...MA.mistakes]) assert.ok(filled(m.dont) && filled(m.then) && filled(m.fix), `ошибка ${m.dont}`);
});

test('пресеты из цепочек есть в заводских', { skip: !fs.existsSync(path.join(WORK, 'пресеты/proq4.json')) }, () => {
  const USED = {
    proq4: ['EDM Kick 1 - Punch', 'Push Pad into Background', 'Bright Vocals with De-Ess', 'Drumbus Punch', 'Send FX Cleanup', 'Notches for Delay Send', 'Mix Mud Removal 130Hz', 'Mix Deharsh 4kHz', 'Cut Low Side'],
    prol2: ['Kick It SM', 'Bass - Limiter 1', 'Vocals - Natural Limiting', 'Percussion - Transient Choke', 'Drum Bus - Punchimus Maximus', 'Default Setting'],
    saturn2: ['Saturate and Color O', 'Warm Tube Base - 4 Bands SM', 'Phat Tape and Comp bM', 'Dynamic Warm Transformer bM', 'Faster Master O'],
    volcano3: ['LFO Wah Wah bM', 'Arpeggio 1 bM', 'MS Trance Gate 1 bM', 'Running Man bM', 'Beat Filter 1 bM'],
  };
  const txt = fs.readFileSync(path.join(ROOT, 'data/chains.js'), 'utf8');
  for (const [plug, names] of Object.entries(USED)) {
    const have = new Set(JSON.parse(fs.readFileSync(path.join(WORK, `пресеты/${plug}.json`), 'utf8')).map(p => p.name));
    for (const n of names) {
      assert.ok(have.has(n), `${plug}: нет заводского пресета ${n}`);
      const short = n.replace(/ - Punch$| 130Hz$| 4kHz$/, '');
      assert.ok(txt.includes(short), `${plug}: пресет ${short} не упомянут в цепочках`);
    }
  }
});

test('страницы цепочек и мастеринга собираются без пустых мест', () => {
  const ctx = { window: {}, console };
  ctx.self = ctx.window;
  vm.createContext(ctx);
  for (const f of ['js/util.js', 'data/chains.js', 'js/chains.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  const { chainsMarkup, masterMarkup } = ctx.window.FFChains;
  const ch = chainsMarkup(ctx.window.FF.CHAINS), ma = masterMarkup(ctx.window.FF.MASTER);
  for (const [name, html] of [['цепочки', ch], ['мастеринг', ma]]) {
    assert.ok(!/undefined|NaN|\[object/.test(html), `${name}: пустые места`);
    assert.ok(!html.includes('—'), `${name}: длинное тире`);
  }
  assert.equal((ch.match(/class="ff-fixc" id="s-c-/g) || []).length, 9, 'девять карточек цепочек');
  assert.equal((ch.match(/data-go="c-/g) || []).length, 9, 'девять кнопок партий');
  assert.ok(ch.includes('href="#p-proq4"') && ma.includes('href="#p-prol2"'), 'устройства ведут на страницы плагинов');
  assert.equal((ma.match(/<tr><td/g) || []).length, ctx.window.FF.MASTER.targets.length, 'строки таблицы целей');
});

const SORT = path.join(WORK, 'исследование/FabFilter в проектах SORT (07.12.2026).md');
test('цифры по разобранным проектам совпадают с отчётом', { skip: !fs.existsSync(SORT) }, () => {
  const r = fs.readFileSync(SORT, 'utf8');
  const sec = name => r.split('\n## ').find(s => s.startsWith(name)) || '';
  const num = (txt, re) => { const m = txt.match(re); assert.ok(m, `в отчёте нет ${re}`); return m.slice(1).map(Number); };
  const total = num(r, /разбор (\d+) проектов-треков/)[0];
  const L = sec('FabFilter Pro-L 2'), S = sec('FabFilter Saturn\n'), M = sec('Мастер-канал');
  const [lp] = num(L, /Проектов: (\d+) из/), [last] = num(L, /последним (\d+)/);
  const [u, e, g] = [num(L, /Перед ним стоит: Utility (\d+)/)[0], num(L, /EQ Eight (\d+)/)[0], num(L, /Glue (\d+)/)[0]];
  const [lim] = num(M, /Limiter (\d+)/), [lastL2] = num(M, /FabFilter Pro-L 2 (\d+)/);
  const prol2 = G.prol2.pro[0].d, sat = G.saturn2.pro[0].d, rule = CH.rules.find(x => x.t === 'Лимитер последним').d;
  assert.ok(prol2.includes(`В ${total} разобранных`) && prol2.includes(`минимум в ${lp}`) && prol2.includes(`В ${last} из ${lp}`), 'Pro-L 2: проекты и место');
  assert.ok(prol2.includes(`Utility (${u}), EQ Eight (${e}), Glue (${g})`) && prol2.includes(`Limiter (${lim} из ${total})`), 'Pro-L 2: соседи и мастер');
  assert.ok(rule.includes(`лимитер в ${lim + lastL2}: стоковый Limiter в ${lim}, Pro-L 2 в ${lastL2}`), 'правило цепочек');
  const [sp, st] = num(S, /Проектов: (\d+) из \d+, дорожек: (\d+)/), [sg] = num(S, /Glue (\d+)/), [sd] = num(S, /drums-group (\d+)/);
  assert.ok(sat.includes(`в ${sp} проектах на ${st} дорожках: ${sd} раза на барабанной группе, и ${sg} раз из ${st} сразу после Glue`), 'Saturn');
});
