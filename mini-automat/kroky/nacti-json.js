// Načte seznam položek ze souboru JSON.
// Nastavení: soubor

import { readFile } from 'node:fs/promises';

export default async function nactiJson(polozky, nastaveni) {
  const text = await readFile(nastaveni.soubor, 'utf8');
  return JSON.parse(text);
}
