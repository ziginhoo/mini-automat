import test from 'node:test';
import assert from 'node:assert/strict';
import { nactiKroky, spustWorkflow } from '../motor.js';

const ticho = () => {};

test('výstup kroku je vstupem dalšího', async () => {
  const kroky = { start: () => [1, 2], zdvojnasob: (p) => p.map((x) => x * 2) };
  const workflow = { kroky: [{ nazev: 'A', typ: 'start' }, { nazev: 'B', typ: 'zdvojnasob' }] };
  const v = await spustWorkflow(workflow, kroky, ticho);
  assert.equal(v.uspech, true);
  assert.deepEqual(v.data, [2, 4]);
});

test('po chybě se další krok nespustí', async () => {
  let spusteno = false;
  const kroky = {
    chyba: () => { throw new Error('ups'); },
    dalsi: () => { spusteno = true; return []; },
  };
  const workflow = { kroky: [{ nazev: 'A', typ: 'chyba' }, { nazev: 'B', typ: 'dalsi' }] };
  const v = await spustWorkflow(workflow, kroky, ticho);
  assert.equal(v.uspech, false);
  assert.equal(v.zaznam[0].zprava, 'ups');
  assert.equal(spusteno, false);
});

test('neznámý typ a krok bez return skončí chybou', async () => {
  for (const kroky of [{}, { x: () => {} }]) {
    const v = await spustWorkflow({ kroky: [{ nazev: 'A', typ: 'x' }] }, kroky, ticho);
    assert.equal(v.uspech, false);
  }
});

test('filtr a DPH počítají správně', async () => {
  const kroky = await nactiKroky();
  const faktury = [
    { cislo: '1', castka: 3150.5, zaplaceno: false },
    { cislo: '2', castka: 100, zaplaceno: true },
  ];
  const nezaplacene = kroky.filtruj(faktury, { pole: 'zaplaceno', hodnota: false });
  const [f] = kroky['pridej-dph'](nezaplacene, { sazba: 21 });
  assert.equal(nezaplacene.length, 1);
  assert.equal(f.dph, 661.61);
  assert.equal(f.celkem, 3812.11);
});
