// SPOUŠTĚČ: přečte soubor s workflow a předá ho motoru.
// Použití: node spust.js workflow/nezaplacene-faktury.json

import { readFile } from 'node:fs/promises';
import { nactiKroky, spustWorkflow } from './motor.js';

const cesta = process.argv[2];

if (!cesta) {
  console.log('Napiš, co spustit. Například: node spust.js workflow/nezaplacene-faktury.json');
  process.exit(1);
}

try {
  const workflow = JSON.parse(await readFile(cesta, 'utf8'));
  console.log(`\nSpouštím: ${workflow.nazev}\n`);

  const vysledek = await spustWorkflow(workflow, await nactiKroky());

  if (vysledek.uspech) {
    console.log('\nHotovo. Výsledná data:');
    console.table(vysledek.data);
  } else {
    console.log('\nWorkflow se zastavilo na chybě.');
    process.exitCode = 1;
  }
} catch (chyba) {
  console.log(`Workflow nejde spustit: ${chyba.message}`);
  process.exitCode = 1;
}
