# Hravík

[Stáhnout Hravíka pro hraní bez internetu](https://github.com/nazgulov/test_na_hrani/raw/refs/heads/main/Hravik.html)

Stažený soubor otevřete v prohlížeči.

České hry pro předškolní děti. Bublinky procvičují míření prstem, Pexeso zapamatování polohy obrázků a Co dál? rozpoznávání opakujících se řad.

## Spuštění

V adresáři projektu spusťte `python3 -m http.server 8000`. Na mobilu nebo tabletu ve stejné důvěryhodné Wi-Fi síti otevřete v prohlížeči `http://IP-ADRESA-POČÍTAČE:8000/`. Pro vzdálený přístup nahrajte index.html, style.css, games.js, strazci.html a adresáře fonts a speech na statický HTTPS hosting.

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

## Noc zombíků

Samostatná arkáda pro starší děti v sekci Školáci 6+. Je dostupná i bez denního cvičení a nepočítá se do něj. Hráč podrží prst nebo tlačítko myši nad herní plochou a tažením zamíří. Každá třetí vlna končí obrem, který při průchodu městem vezme všechny tři životy.

Za běžného zombíka získá hráč 3 mince, za rychlíka 5 a za obra 20. Jiskra, Trojhvězda i Mrazík mají deset úrovní. Vylepšení zvyšují sílu a rychlost. Mince, výbava a dosažená vlna se ukládají do místního úložiště prohlížeče. Po prohře se opakuje aktuální vlna.

## Robot Bít

Volná programovací hra pro děti od 6 do 8 let je v sekci Školáci 6+ pod denními hrami. Deset tras učí plánovat pořadí příkazů, otáčet se z pohledu robota a opakovat skupinu kroků. Robot postupuje ve směru modré šipky. Na políčku s krystalem použijte Seber. Příkazy mezi Opakuj a Konec se provedou dvakrát.

Start spustí celý program. Po kroku provede jediný příkaz. Ťuknutím na příkaz v programu jej odeberete. Po úpravě robot začíná z výchozí pozice. Poprvé za každou dokončenou trasu získáte jednu hvězdu. Čísla splněných tras se ukládají do místního úložiště pod klíčem hravik.robot.

## [Veselá váha](https://nazgulov.github.io/test_na_hrani/#vaha)

Volná matematická hra pro děti od 6 do 8 let. Číslo na kostce určuje její hmotnost. Těžší miska klesá a na každé misce je vidět součet. Cílem je dostat obě misky do stejné výšky.

V úlohách 1 až 6 ťukni na kostku nebo ji přetáhni na pravou misku. V úlohách 7 až 12 rozděl všechny kostky mezi obě misky. Můžeš také ťuknout na kostku a potom na misku. Na každou se vejdou nejvýše tři kostky. Kostky ze zadání zůstávají na místě. Přidanou kostku vrátíš ťuknutím nebo přetažením dolů.

Tlačítko Rada navrhne jeden tah podle aktuálního rozložení. Za první vyřešení každé úlohy získáš hvězdu. Hra si ukládá splněné úkoly v prohlížeči pod klíčem `hravik.balance` a neovlivňuje denní výzvu.

## [Strážci města](https://nazgulov.github.io/test_na_hrani/strazci.html)

V nabídce Školáci 6+ vyberte pod kartou Noc zombíků hru Strážci města. Hra je pro děti od 7 let a je dostupná bez denního cvičení. Z úvodu hry nebo z pauzy se tlačítkem Hravík vrátíte do výběru her. Oba směry fungují i v souboru `Hravik.html` bez připojení k internetu.

### Autíčko

Na úvodní obrazovce vyber **Autíčko**. V garáži zvol mapu **Město**, **Les** s cestou ve tvaru osmičky nebo **Poušť** s okruhem a zkratkami. Vyber obtížnost a stiskni **Vyjet**. Řiď levým kroužkem, šipkami, klávesami WASD nebo podržením myši ve směru jízdy. Pravým kroužkem s bleskem nebo mezerníkem zapneš turbo.

- **Běžná obtížnost** má 3 vlny a 21 zombíků. Za každého získáš 2 mince.
- **Těžká obtížnost** má 4 vlny a 46 rychlejších zombíků. Za každého získáš 3 mince. Obrněnce v helmě přejeď s turbem nebo mu nejdřív sestřel helmu. Při obyčejném nárazu do obrněnce přijdeš o srdíčko.

Když stojíš nebo jedeš příliš pomalu, zombíci ti mohou ubrat srdíčko. Na začátku další vlny se jedno chybějící srdíčko doplní. Za rychlé zásahy v řadě dostaneš až pětinásobek bodů.

V garáži začínáš s 15 mincemi. Každé vylepšení má tři stupně za 15, 35 a 60 mincí.

- **Rychlost** zvýší rychlost jízdy i turba až o 36 %.
- **Zbraň** za jízdy automaticky střílí na blízké zombíky. Další stupně prodlužují dostřel a zkracují čas mezi výstřely.
- **Pancíř** přidává po jednom srdíčku až do osmi.

Mince ti zůstanou i po prohře. Vylepšení platí na všech mapách. Rekord se ukládá v prohlížeči zvlášť pro každou mapu a obtížnost. Garáž má vlastní mince a jízda neovlivní postup v hlavní hře.
