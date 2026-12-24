// Najde ve složce všechna PDF. Z každého souboru vznikne jedna položka.
// Nastavení: slozka

import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

export default async function najdiPdf(polozky, nastaveni) {
  const soubory = await readdir(nastaveni.slozka);

  return soubory
    .filter((soubor) => soubor.toLowerCase().endsWith('.pdf'))
    .sort()
    .map((soubor) => ({ soubor, cesta: join(nastaveni.slozka, soubor) }));
}
