// Ke každé faktuře přidá pole "priorita".
// Nastavení: limit (částka s DPH)

export default function priorita(polozky, nastaveni) {
  return polozky.map((polozka) => {
    let uroven = 'běžná';

    if (polozka.celkem > nastaveni.limit) {
      uroven = 'vysoká';
    }

    return { ...polozka, priorita: uroven };
  });
}