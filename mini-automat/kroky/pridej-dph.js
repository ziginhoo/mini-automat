// Ke každé položce dopočítá DPH a cenu s DPH z pole "castka".
// Nastavení: sazba (v procentech)

// Zaokrouhlení na haléře.
const zaokrouhli = (cislo) => Math.round(cislo * 100) / 100;

export default function pridejDph(polozky, nastaveni) {
  return polozky.map((polozka) => {
    if (typeof polozka.castka !== 'number') {
      throw new Error(`Faktura ${polozka.cislo} nemá částku jako číslo.`);
    }

    const dph = zaokrouhli((polozka.castka * nastaveni.sazba) / 100);

    // "...polozka" zkopíruje všechna původní pole, pak přidáme dvě nová.
    return { ...polozka, dph, celkem: zaokrouhli(polozka.castka + dph) };
  });
}
