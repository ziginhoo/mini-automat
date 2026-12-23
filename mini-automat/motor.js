// MOTOR: srdce systému. Vezme workflow a spustí jeho kroky jeden po druhém.
// Co jeden krok vrátí, to dostane další krok na vstupu.

import { readdir } from 'node:fs/promises';

// Načte všechny kroky ze složky "kroky". Název souboru = typ kroku.
// Díky tomu stačí nový krok uložit do složky a motor ho sám najde.
export async function nactiKroky() {
  const slozka = new URL('./kroky/', import.meta.url);
  const kroky = {};

  for (const soubor of await readdir(slozka)) {
    if (!soubor.endsWith('.js')) continue;
    const modul = await import(new URL(soubor, slozka));
    kroky[soubor.replace('.js', '')] = modul.default;
  }

  return kroky;
}

// Spustí celé workflow. Vrací data z posledního kroku a záznam o průběhu.
export async function spustWorkflow(workflow, kroky, vypis = console.log) {
  let data = []; // první krok začíná s prázdným seznamem
  const zaznam = [];

  for (const [index, krok] of workflow.kroky.entries()) {
    const popis = `${index + 1}. ${krok.nazev}`;
    const vstup = data.length;

    try {
      const funkce = kroky[krok.typ];
      if (typeof funkce !== 'function') {
        throw new Error(`Neznámý typ kroku "${krok.typ}". Dostupné: ${Object.keys(kroky).join(', ')}`);
      }

      const vysledek = await funkce(data, krok.nastaveni ?? {});
      if (!Array.isArray(vysledek)) {
        throw new Error('Krok musí vrátit seznam. Nechybí v něm "return"?');
      }

      data = vysledek;
      zaznam.push({ krok: krok.nazev, stav: 'ok', vstup, vystup: data.length });
      vypis(`OK     ${popis} (položek: ${vstup} -> ${data.length})`);
    } catch (chyba) {
      // Když krok selže, další už nespouštíme: pracovaly by se špatnými daty.
      zaznam.push({ krok: krok.nazev, stav: 'chyba', vstup, zprava: chyba.message });
      vypis(`CHYBA  ${popis}: ${chyba.message}`);
      return { uspech: false, data, zaznam };
    }
  }

  return { uspech: true, data, zaznam };
}
