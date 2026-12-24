# Plán projektu

Stavíme malý systém, který spouští kroky za sebou a předává mezi nimi data, podobně jako n8n. Plán má čtyři kroky.

Stav k 23. 12. 2026: krok 1 je hotový, krok 2 je rozpracovaný, kroky 3 a 4 nezačaly.

Hotovou položku odškrtneš tak, že v tomto souboru přepíšeš `[ ]` na `[x]`.

## Krok 1: jádro systému (hotovo)

Program, který přečte recept a spustí podle něj jednotlivé kroky. Návod je v `README.md`.

- [x] Motor, který spouští kroky za sebou
- [x] Ukázkový recept: přehled nezaplacených faktur
- [x] Vlastní krok `priorita`

## Krok 2: faktury z PDF (rozpracováno)

Z PDF faktur vznikne tabulka a sporné faktury jdou ke kontrole člověku. Návod je v `KROK-2.md`.

**Část A: zdarma, s připravenými odpověďmi**

- [x] Napsat kroky, recepty a čtyři vymyšlené faktury
- [ ] Sloučit pull request a stáhnout změny k sobě (`git pull`)
- [ ] Nainstalovat balíčky (`npm.cmd install`)
- [ ] Spustit ukázku `workflow/faktury-ukazka.json`
- [ ] Úkol 1: použít krok `priorita` i tady
- [ ] Úkol 2: přidat vlastní pravidlo pro velké částky

**Část B: skutečná AI (placená)**

- [ ] Rozhodnout, jestli ji vyzkoušet a s jakým modelem
- [ ] Vytvořit API klíč a uložit ho do souboru `.env`
- [ ] Přečíst čtyři vymyšlené faktury skutečnou AI a porovnat výsledek s PDF

## Krok 3: vizuální rozhraní (nezačalo)

Místo psaní receptů v souboru kroky propojíš v prohlížeči.

- [ ] Zobrazit recept v prohlížeči jako propojené kroky
- [ ] Spustit recept tlačítkem a vidět, co prošlo a co selhalo
- [ ] Přidávat, propojovat a nastavovat kroky přímo v prohlížeči

## Krok 4: ukázka a zpětná vazba (nezačalo)

- [ ] Připravit demo na vymyšlených datech
- [ ] Ukázat demo a posbírat zpětnou vazbu
- [ ] Podle zpětné vazby vybrat, co dál, například rezervace
