// Zkušební náhrada za AI. PDF nečte, jen vrátí předem připravené odpovědi.
// Díky ní vyzkoušíš zbytek workflow zdarma a bez účtu.
// Nastavení: odpovedi (soubor JSON)

import { readFile } from 'node:fs/promises';

export default async function prectiUkazka(polozky, nastaveni) {
  const odpovedi = JSON.parse(await readFile(nastaveni.odpovedi, 'utf8'));

  return polozky.map(({ soubor }) => {
    if (!odpovedi[soubor]) {
      throw new Error(`Pro ${soubor} není připravená odpověď. Vlastní PDF umí přečíst jen skutečná AI.`);
    }
    return { soubor, ...odpovedi[soubor] };
  });
}
