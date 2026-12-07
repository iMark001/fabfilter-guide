import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const E = require('../js/eqdraw.js');

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test('колокол даёт заданное усиление ровно на своей частоте', () => {
  near(E.bandDb({ shape: 'Bell', hz: 1000, gain: 6, q: 1 }, 1000), 6, 0.01, '+6 дБ');
  near(E.bandDb({ shape: 'Bell', hz: 250, gain: -4, q: 2 }, 250), -4, 0.01, '−4 дБ');
});

test('колокол почти не трогает частоты далеко от центра', () => {
  near(E.bandDb({ shape: 'Bell', hz: 1000, gain: 6, q: 1 }, 50), 0, 0.2, '50 Гц');
});

test('срез низа: −3 дБ на частоте среза, крутизна 12 дБ/окт на октаву ниже', () => {
  const lc = { shape: 'Low Cut', hz: 100, slope: 12 };
  near(E.bandDb(lc, 100), -3, 0.05, 'частота среза');
  near(E.bandDb(lc, 25) - E.bandDb(lc, 50), -12, 0.5, 'октава ниже');
});

test('срез 24 дБ/окт круче, чем 12', () => {
  assert.ok(E.bandDb({ shape: 'Low Cut', hz: 100, slope: 24 }, 40) < E.bandDb({ shape: 'Low Cut', hz: 100, slope: 12 }, 40));
});

test('полки доходят до заданного усиления на краю и не трогают другой край', () => {
  near(E.bandDb({ shape: 'High Shelf', hz: 5000, gain: 6, q: 1 }, 25000), 6, 0.6, 'верх');
  near(E.bandDb({ shape: 'High Shelf', hz: 5000, gain: 6, q: 1 }, 50), 0, 0.2, 'низ');
  near(E.bandDb({ shape: 'Low Shelf', hz: 120, gain: -3, q: 1 }, 15), -3, 0.4, 'низ полки');
});

test('выключенная полоса и All Pass не меняют громкость', () => {
  assert.equal(E.bandDb({ shape: 'Bell', hz: 1000, gain: 6, on: false }, 1000), 0);
  assert.equal(E.bandDb({ shape: 'All Pass', hz: 1000 }, 1000), 0);
});

test('svg рисует итоговую кривую, точки и зоны конфликтов', () => {
  const s = E.svg([{ shape: 'Low Cut', hz: 30, slope: 24 }, { shape: 'Bell', hz: 300, gain: -3, q: 1.5, dyn: -3 }], { collide: [[60, 120]] });
  assert.match(s, /class="eq-total"/);
  assert.match(s, /class="eq-dyn"/);
  assert.match(s, /class="eq-col"/);
  assert.equal((s.match(/class="eq-dot/g) || []).length, 2);
});

test('шкала частот: 10 Гц слева, 30 кГц справа', () => {
  near(E.xOf(10, 600), 0, 1e-9, 'лево');
  near(E.xOf(30000, 600), 600, 1e-9, 'право');
  near(E.fOf(E.xOf(1000, 600), 600), 1000, 1e-6, 'обратно');
});

test('итоговые кривые по группам каналов, как в Pro-Q: Mid и Side отдельно, общие полосы входят в обе', () => {
  const only = E.curveGroups([{ shape: 'Bell', hz: 100, gain: 3 }]);
  assert.deepEqual(only.map(g => g.place), ['Stereo']);
  const ms = E.curveGroups([{ shape: 'Low Cut', hz: 30 }, { shape: 'Low Cut', hz: 120, place: 'Side' }, { shape: 'Bell', hz: 500, gain: -2, place: 'Mid' }]);
  assert.deepEqual(ms.map(g => g.place), ['Stereo', 'Side', 'Mid']);
  assert.equal(ms[1].bands.length, 2, 'Side: общий срез + свой');
  const noSt = E.curveGroups([{ shape: 'Bell', hz: 500, gain: -2, place: 'Mid' }]);
  assert.deepEqual(noSt.map(g => g.place), ['Mid'], 'без общих полос жёлтой кривой нет');
});
