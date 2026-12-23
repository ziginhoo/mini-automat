// Uloží položky do tabulky CSV, kterou otevřeš v Excelu.
// Nastavení: soubor

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

function bunka(hodnota) {
  // Český Excel čeká desetinnou čárku.
  if (typeof hodnota === 'number') return String(hodnota).replace('.', ',');
  if (typeof hodnota === 'boolean') return hodnota ? 'ano' : 'ne';
  return `"${String(hodnota ?? '').replaceAll('"', '""')}"`;
}

export default async function ulozCsv(polozky, nastaveni) {
  const sloupce = Object.keys(polozky[0] ?? {});
  const radky = [
    sloupce.map(bunka).join(';'),
    ...polozky.map((polozka) => sloupce.map((sloupec) => bunka(polozka[sloupec])).join(';')),
  ];

  await mkdir(dirname(nastaveni.soubor), { recursive: true });
  // Znak \uFEFF na začátku řekne Excelu, že má správně zobrazit háčky a čárky.
  await writeFile(nastaveni.soubor, '\uFEFF' + radky.join('\r\n'), 'utf8');

  return polozky; // data posíláme beze změny dál
}
