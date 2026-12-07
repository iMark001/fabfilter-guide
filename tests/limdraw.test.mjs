/* Схема дисплея Pro-L 2: выход не выше потолка, подавление не отрицательное, в SVG нет NaN. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const L = require('../js/limdraw.js');

test('выход схемы не выше потолка, подавление от нуля', () => {
  for (const kind of ['kick', 'dense']) for (const gain of [0, 6, 12]) {
    const r = L.limit(L.signal(kind), gain, -1, 0.6);
    assert.ok(r.out.every(v => v <= -1 + 1e-9), `${kind} ${gain}: выход выше потолка`);
    assert.ok(r.gr.every(v => v >= 0), `${kind} ${gain}: подавление меньше нуля`);
  }
});

test('SVG схемы без NaN и с подписью', () => {
  const s = L.svg({ gain: 9, ceiling: -1, kind: 'dense', aria: 'проверка <b>' });
  assert.ok(!s.includes('NaN'));
  assert.ok(s.includes('проверка &lt;b&gt;'));
  assert.ok(L.legend().includes('потолок'));
});
