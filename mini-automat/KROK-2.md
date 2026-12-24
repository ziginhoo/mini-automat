# Krok 2: faktury z PDF

Workflow vezme PDF faktury, vypíše z nich údaje do tabulky a sporné faktury dá stranou člověku.

    najdi PDF -> přečti údaje -> zkontroluj -> ulož vše -> nech jen sporné -> ulož sporné

## Část A: vyzkoušej to zdarma

1. Stáhni si změny z GitHubu: ve VS Code otevři Terminal ve složce, kde je `spust.js`, a napiš `git pull`. Tvůj krok `priorita` ani upravený recept se nezmění.
2. Nainstaluj dva balíčky (hotový kód od jiných lidí). Jejich seznam je v `package.json`, takže stačí jednou napsat:

       npm.cmd install

   Dokud to neuděláš, nepůjde spustit žádný recept. Motor totiž načítá všechny kroky najednou a nový krok tyhle balíčky potřebuje.
3. Podívej se do `data/faktury-pdf` a otevři si čtyři vymyšlené faktury. U dvou je něco špatně. Poznáš co?
4. Spusť:

       node spust.js workflow/faktury-ukazka.json

5. Ve složce `vystup` otevři `faktury-ukazka.csv` (všechny faktury) a `ke-kontrole-ukazka.csv` (jen sporné).

V části A se žádná AI nevolá. Krok `precti-ukazka` vrací odpovědi, které jsou předem napsané v `data/ukazkove-odpovedi.json`.

## Co si z toho odnést

**Kroky se dají vyměnit.** Porovnej `workflow/faktury-ukazka.json` a `workflow/faktury-ai.json`. Hlavní rozdíl je v jednom kroku: `precti-ukazka` proti `precti-ai`. Zbytek neví, odkud údaje přišly. (Liší se ještě názvy výstupních souborů.)

**AI čte, pravidla kontrolují.** AI si poradí s různým vzhledem faktur i se skenem, ale může se splést. Sčítání a chybějící údaje proto hlídá obyčejný kód v `kroky/zkontroluj-fakturu.js`. Ten se chová pokaždé stejně a nic nestojí. Kontrola ale nezachytí všechno, například špatně přečtené jméno dodavatele.

**AI musí odpovědět v daném tvaru.** V `kroky/precti-ai.js` najdi `Faktura = z.object`. Je to seznam polí, která chceme zpět. Bez něj by AI mohla pokaždé odpovědět jinak a další krok by si s tím neporadil.

## Úkoly

**1. Použij svůj krok znovu.** Zkopíruj z receptu `nezaplacene-faktury.json` svůj krok „Urči prioritu“ a vlož ho do `faktury-ukazka.json` mezi „Zkontroluj údaje“ a „Ulož všechny faktury“. Kód kroku neměň. Funguje, protože i tady má každá faktura pole `celkem`.

**2. Přidej vlastní pravidlo.** Faktury nad 10 000 Kč má vždy vidět člověk. V `kroky/zkontroluj-fakturu.js` přidej za bod 5 bod 6 a v receptu dej kroku „Zkontroluj údaje“ nastavení `{ "tolerance": 1, "limit": 10000 }`. Správně pak budou ke kontrole tři faktury místo dvou.

<details>
<summary>Řešení úkolu 2</summary>

```js
    // 6. Velké částky vždy uvidí člověk.
    if (celkem > nastaveni.limit) duvody.push('částka nad limit');
```

</details>

## Část B: skutečná AI (placená)

Do téhle části se pusť, až budeš chtít za AI platit. Používej jen vymyšlené faktury. Obsah PDF odchází do služby Anthropic, takže skutečné faktury firem patří až do doby, kdy to s nimi budeš mít domluvené.

**Kolik to stojí.** Ceny k 23. 12. 2026 za milion tokenů (token je kousek slova). Odhad počítá s jednostránkovou fakturou, tedy asi 3 000 až 6 000 tokenů na vstupu a 400 až 1 000 na výstupu. Skutečnou spotřebu vypíše program u každé faktury.

| Model | Vstup | Výstup | Odhad na 1 fakturu | Odhad na 100 faktur |
|---|---|---|---|---|
| `claude-opus-5-6` (nastavený) | $4 | $20 | $0.02 až $0.05 | $2 až $5 |
| `claude-haiku-5-5` | $0.10 | $0.50 | kolem $0.001 | do $0.15 |

Model změníš v receptu `faktury-ai.json`. Zkus oba na stejných čtyřech fakturách. Když Haiku přečte všechno správně, stačí levnější.

**Postup**

1. Založ si účet na https://platform.claude.com. Je to něco jiného než předplatné aplikace Claude.
2. V nastavení plateb (https://platform.claude.com/settings/billing) zjisti, jestli máš kredit na vyzkoušení. Pokud ne, dobij malou částku a automatické dobíjení nech vypnuté. Kredit platí rok a nevrací se.
3. Vytvoř si API klíč. Je to heslo, kterým se program přihlásí. Nikomu ho neposílej a nevkládej ho ani do chatu.
4. Ve VS Code vytvoř vedle `spust.js` soubor s názvem `.env` a do něj jediný řádek, za rovnítko vlož svůj klíč:

       ANTHROPIC_API_KEY=

5. Spusť:

       node --env-file=.env spust.js workflow/faktury-ai.json

6. Porovnej `vystup/faktury-ai.csv` s fakturami v PDF.
