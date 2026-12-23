# Řešení hlavního úkolu

Soubor `kroky/priorita.js`:

```js
// Podle pole "celkem" označí důležité faktury.
// Nastavení: limit

export default function priorita(polozky, nastaveni) {
  return polozky.map((polozka) => ({
    ...polozka,
    priorita: polozka.celkem > nastaveni.limit ? 'vysoká' : 'běžná',
  }));
}
```

Zápis `podmínka ? A : B` znamená: když podmínka platí, použij A, jinak B.

Do receptu mezi „Dopočítej DPH“ a „Ulož tabulku“:

```json
{
  "nazev": "Urči prioritu",
  "typ": "priorita",
  "nastaveni": { "limit": 15000 }
},
```
