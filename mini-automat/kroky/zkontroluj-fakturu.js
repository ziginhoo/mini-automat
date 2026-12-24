// Zkontroluje údaje obyčejnými pravidly, bez AI. Přidá pole "stav" a "duvod".
// AI se může splést, proto jí nevěříme naslepo.
// Nastavení: tolerance (o kolik se smí lišit součet kvůli zaokrouhlení)

const POVINNE = ['cislo', 'dodavatel', 'ico', 'vystaveno', 'splatnost', 'zaklad', 'dph', 'celkem', 'mena'];

export default function zkontrolujFakturu(polozky, nastaveni) {
  const videne = new Set(); // sem si píšeme faktury, které už byly

  return polozky.map((faktura) => {
    const duvody = [];

    // 1. Nechybí nějaký údaj?
    const chybi = POVINNE.filter((pole) => faktura[pole] === null || faktura[pole] === '');
    if (chybi.length > 0) duvody.push(`chybí: ${chybi.join(', ')}`);

    // 2. Sedí součet?
    const { zaklad, dph, celkem } = faktura;
    if (zaklad !== null && dph !== null && celkem !== null) {
      const rozdil = Math.abs(zaklad + dph - celkem);
      if (rozdil > nastaveni.tolerance) duvody.push(`součet nesedí o ${rozdil.toFixed(2)}`);
    }

    // 3. Má IČO osm číslic a jsou data ve správném tvaru?
    if (faktura.ico && !/^\d{8}$/.test(faktura.ico)) duvody.push('IČO nemá 8 číslic');
    for (const pole of ['vystaveno', 'splatnost']) {
      if (faktura[pole] && !jeDatum(faktura[pole])) duvody.push(`${pole} není platné datum`);
    }

    // 4. Není tu stejná faktura dvakrát?
    if (faktura.cislo) {
      const klic = `${faktura.ico ?? faktura.dodavatel}|${faktura.cislo}`;
      if (videne.has(klic)) duvody.push('možná duplicita');
      videne.add(klic);
    }

    // 5. Upozornila AI sama na něco nejasného?
    if (faktura.poznamka) duvody.push(`poznámka: ${faktura.poznamka}`);
        // 6. Faktury nad limitem vždy uvidí člověk.
    if (faktura.celkem > nastaveni.limit) duvody.push('částka nad limit');
    
    return {
      ...bezVzorcu(faktura),
      stav: duvody.length === 0 ? 'v pořádku' : 'ke kontrole',
      duvod: duvody.join('; '),
    };
    
  });
}

function jeDatum(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const datum = new Date(`${text}T00:00:00Z`);
  // Druhá podmínka odhalí i nesmysly jako 31. února.
  return !Number.isNaN(datum.getTime()) && datum.toISOString().startsWith(text);
}

// Text začínající =, +, - nebo @ by Excel mohl spustit jako vzorec.
// Apostrof na začátku tomu zabrání.
function bezVzorcu(faktura) {
  const dvojice = Object.entries(faktura).map(([pole, hodnota]) => {
    const nebezpecny = typeof hodnota === 'string' && /^[=+\-@\t\r]/.test(hodnota);
    return [pole, nebezpecny ? `'${hodnota}` : hodnota];
  });
  return Object.fromEntries(dvojice);
}
