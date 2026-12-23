# Mini automat

Malý systém, který spouští kroky za sebou a předává mezi nimi data. Stejný základní princip má n8n.

## Spuštění na Windows

1. Nainstaluj Node.js (verzi LTS) z https://nodejs.org. Je to program, který spouští JavaScript mimo prohlížeč.
2. Rozbal ZIP a otevři složku `mini-automat`, ve které vidíš soubor `spust.js`.
3. Klikni do adresního řádku Průzkumníka, napiš `cmd` a stiskni Enter. Otevře se příkazový řádek přímo v této složce.
4. Napiš:

       node spust.js workflow/nezaplacene-faktury.json

Uvidíš čtyři řádky začínající `OK` a tabulku se třemi fakturami. Ve složce `vystup` vznikne `nezaplacene.csv`, který otevřeš v Excelu. Před dalším spuštěním ho v Excelu zavři, jinak do něj program nemůže zapsat.

## Jak to funguje

| Část | Co dělá | V n8n |
|---|---|---|
| `workflow/*.json` | Recept: které kroky, v jakém pořadí a s jakým nastavením | Workflow |
| `kroky/*.js` | Jednotlivé kroky, každý umí jednu věc | Node |
| `motor.js` | Čte recept a spouští kroky | Execution engine |
| `spust.js` | Zapne motor z příkazového řádku | Tlačítko pro spuštění |

Mezi kroky putuje **seznam položek**. V ukázce je jedna položka jedna faktura:

    načti faktury (5) -> nech nezaplacené (3) -> dopočítej DPH (3) -> ulož tabulku (3)

Každý krok je funkce se dvěma vstupy a jedním výstupem:

    export default function nazev(polozky, nastaveni) {
      return polozky; // seznam pro další krok
    }

- `polozky` je seznam od předchozího kroku.
- `nastaveni` jsou hodnoty z receptu, třeba sazba DPH. Stejný krok tak použiješ víckrát s jiným nastavením.

Soubory si přečti v tomto pořadí: recept ve `workflow`, potom `kroky/filtruj.js`, nakonec `motor.js`.

## Vyzkoušej si

**Rozcvička.** V receptu změň `"hodnota": false` na `true` a spusť ho znovu. Které faktury zbyly? Pak změnu vrať.

**Rozbij to.** V receptu přepiš typ `filtruj` na `filtrujj` a spusť ho. Přečti si chybu a všimni si, že další kroky se nespustily. Pak to oprav.

**Hlavní úkol: vlastní krok.** Vytvoř krok `priorita`, který ke každé faktuře přidá pole `priorita`. Bude v něm `vysoká`, když je `celkem` větší než zadaný limit, jinak `běžná`.

1. Zkopíruj `kroky/pridej-dph.js` jako `kroky/priorita.js` a uprav ho.
2. Do receptu ho přidej mezi „Dopočítej DPH“ a „Ulož tabulku“ s nastavením `{ "limit": 15000 }`. Mezi kroky v receptu musí být čárka.
3. Spusť recept. Prioritu `vysoká` mají mít faktury 2026-002 a 2026-005.

Řešení je v souboru `RESENI.md`. Nejdřív to zkus bez něj.
