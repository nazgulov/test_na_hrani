# Hravík

[Stáhnout Hravíka pro hraní bez internetu](https://github.com/nazgulov/test_na_hrani/raw/refs/heads/main/Hravik.html)

Stažený soubor otevřete v prohlížeči.

České hry pro předškolní děti. Bublinky procvičují míření prstem, Pexeso zapamatování polohy obrázků a Co dál? rozpoznávání opakujících se řad.

## Spuštění

V adresáři projektu spusťte `python3 -m http.server 8000`. Na mobilu nebo tabletu ve stejné důvěryhodné Wi-Fi síti otevřete v prohlížeči `http://IP-ADRESA-POČÍTAČE:8000/`. Pro vzdálený přístup nahrajte index.html, style.css, games.js a adresáře fonts a speech na statický HTTPS hosting.

Aplikace nepotřebuje sestavení, účet ani databázi. Počet hvězdiček a volbu zvuku ukládá do localStorage daného prohlížeče, pokud je dostupné. Licence písem jsou v adresáři fonts.

## Školáci 6+

- **Počítání** – šest příkladů na sčítání a odčítání do 10 a do 20.
- **Číselné řady** – pět řad s krokem +1, +2, −1, +3 a −2.
- **Písmenka** – tři velká tiskací písmena za kolo. Písmeno lze vybrat v nabídce, prst se vede od zeleného bodu. Po přerušení tahu pokračujte od bodu.
- **Slovíčka** – pět obrázků se slovy od tří do šesti písmen. Nápověda ukáže další písmeno.

- **Angličtina** – šest slov z třiceti. Vyber obrázek, přečti si překlad a zopakuj slovo. Tlačítko se slovem zapne zvuk a přehraje výslovnost. Soubory MP3 v adresáři speech obsahují lidské nahrávky americké angličtiny z projektu GCompris (viz speech/credits.html) a jsou součástí offline verze.

Příkaz `python3 offline.py` vytvoří v nadřazeném adresáři samostatný soubor `Hravik.html` včetně písem a licencí.

## Včelí let

V nabídce Školáci 6+ se let odemkne po dokončení jednoho celého kola každé z pěti školáckých her během stejného místního kalendářního dne. Počet pokusů o let je poté do půlnoci neomezený. Ťuknutí do oblohy zvedne včelku. Každý průlet mezi dvěma květy přidá bod za daný let.

Datum posledního dokončení každé hry se ukládá do localStorage. Bez přístupu k úložišti zůstane postup jen do zavření nebo obnovení stránky. Mezi zařízeními se nesynchronizuje. O půlnoci se let uzamkne, celkový počet hvězdiček zůstane zachován.
