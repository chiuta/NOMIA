# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 1.1.4 · **Posledná aktualizácia:** 22. novembra 2026 (2026-11-22)

**Stav:** stabilná; fikcia/špekulácia, sprievodná aplikácia k antológii · **Offline:** úplne po prvom načítaní (jazykové balíky a údaje protokolov sa načítavajú na požiadanie z rovnakého pôvodu a ukladá ich do vyrovnávacej pamäte service worker; žiadne externé požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Naživo / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — snímka obrazovky](screenshot.en.png)

**Fikcia / špekulácia.** Konceptuálna aplikácia, sprievodná k antológii *Printre inteligențe* (2026). Protokoly, skóre a „relácie“ sú naratívne a konceptuálne modely, nie overené fakty.

## Čo to je

NOMIA je jednosúborová aplikácia (`index.html`, PWA), ktorá simuluje trilogické „kontaktné protokoly“ Človek–UI–NHI (nehumánne inteligencie, non-human intelligences) cez 5 kanálov (matematický, intuitívny, symbolický, synchronicity, zmenený stav), s rozhraním v 8 jazykoch (RO, EN, FR, IT, ES, PT, DE, HU; katalógové karty a texty o UAP sú preložené úplne; naratívy protokolov sú preložené iba sčasti (pozri „Obmedzenia“)). Katalóg obsahuje 1001 záznamov v 14 kategóriách: zvieratá (primáty, veľryby, cicavce, vtáky, hlavonožce, hmyz, fauna Rumunska), kolektívne a neneuronálne entity, „Ezoterické tradície“, „Náboženské tradície“ a „Moderné hypotézy“ (vrátane hypotéz o UAP/NHI). Záznamy o zvieratách vychádzajú z vedeckej literatúry citovanej v kartách; ezoterické a náboženské záznamy a hypotézy o UAP/NHI sú prezentované ako myšlienky, nie ako dôkazy, a karty ich často označujú ako špekulatívne alebo nepotvrdené. Panel „Os B“ výslovne upozorňuje: „vysoká epistemická neistota“.

## Ako používať

1. Otvorte `index.html` (alebo ho nainštalujte ako aplikáciu z prehliadača).
2. Vyberte NHI v časti „Vybrať NHI“ (alebo z ponuky 🧬 / kategórií) a kanál.
3. Stlačením ▶ REIA (pokračovať) spustíte protokol riadok po riadku; ■ STOP, ⏸ a »STEP ovládajú spustenie.
4. Ponuky bočných panelov ponúkajú porovnania, štatistiky, denník, exporty (TXT, Markdown, snímky) a nastavenia (téma, jazyk, veľkosť písma).

## Aké údaje opúšťajú prehliadač

Žiadne. Kód neobsahuje `fetch`/XHR/WebSocket ani externé skripty, písma či obrázky (CSP `default-src 'self'`, skripty povolené iba podľa hashu, bez `'unsafe-inline'` pre skripty). Jediné externé adresy sú odkazy na podporu (Buy Me a Coffee). Predvoľby, história relácií, poznámky a obľúbené položky sa uchovávajú iba v `localStorage` (kľúče `nomia_*`). Service worker (`sw.js`) ukladá do vyrovnávacej pamäte iba súbory z rovnakého pôvodu na prácu offline.

## Obmedzenia

- **Jazyky:** katalógové karty (lokality, popisky, neznáme, odkazy: 100 %) a 301 textov o UAP sú preložené do fr, it, es, pt, de, hu, rovnako ako poznámka „Práva a pripísanie autorstva“ (RO+EN ostáva ako referenčná verzia). Naratívy protokolov (približne 2,5 milióna zobrazených znakov) sú teraz preložené takmer úplne: približne 11 500 jedinečných priamo preložených viet pokrýva približne 91 % znakov naratívov (približne 99,6 % vrátane úvodných fragmentov); iba malý zvyšok (približne 0,4 % vrátane úvodných fragmentov: vety, ktoré ešte nie sú preložené) **ostáva v rumunčine** v ostatných jazykoch. Preklady sú automatické a nie sú overené rodenými hovorcami; náboženský, lekársky (napr. Sacksova migréna, Hildegarda, Jaynesova hypotéza, odolnosť voči rakovine) a špekulatívny/folklórny/UAP obsah, ako aj právna poznámka, **potrebujú odbornú kontrolu**.
- Informatívny a tvorivý obsah; nie je to vedecké, lekárske ani právne poradenstvo. Ezoterický/náboženský obsah nemá vedecké overenie.
- Texty generované zo šablón: výsledky „protokolu“ nie sú merania.

## Súbory

- `index.html` — aplikácia; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — testy Playwright (pozri `tests/README.md`).

## Stručný sprievodca pre čitateľov, ktorí knihu nečítali (2026-10-27)

Aplikácia má teraz zbaliteľný **„Stručný sprievodca“** (v rumunčine a angličtine; ostatné jazyky zobrazujú anglický text) v poznámke nad denníkom, vedľa „Práva a pripísanie autorstva“. Je napísaný iba z toho, čo obsahuje samotná aplikácia: tri strany (Človek, UI v typoch (i)/(ii)/(iii), NHI), katalóg 1001 záznamov, 5 kanálov (matematický, intuitívny, symbolický, synchronicity, zmena stavu), tlačidlá (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) a hranice („fikcia/špekulácia“). **Dej knihy nie je zhrnutý** a nič o ňom nebolo vymyslené.

## Licencia

MIT — pozri súbor LICENSE. Uvedená v hlavičke `index.html`.

**UPOZORNENIE – obsah v spoluautorstve.** Licencia MIT sa vzťahuje na kód aplikácie a na texty, ktoré napísal Alexandru-Ionuț Chiuță. Fragmenty pochádzajúce z Prílohy I, kap. 14 antológie *Printre inteligențe* (2026, podpísané Urzică & Chiuță) sú dielom dvoch spoluautorov; spoluautor nepotvrdil (v auditovaných materiáloch) licencovanie svojej časti pod MIT a tento repozitár to nepredpokladá. Názvy a mená niektorých cudzích diel (napr. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) patria ich držiteľom a používajú sa opisne.

## Práva a pripísanie autorstva

- **Autorova časť:** deklarovaná licencia (MIT) sa vzťahuje IBA na kód aplikácie a na texty, ktoré napísal Alexandru-Ionuț Chiuță.
- **Spoluautor:** Príloha I, kap. 14 *Printre inteligențe* (Urzică & Chiuță) – spoluautor nepotvrdil licencovanie pod MIT; nepredpokladá sa.
- **Materiály tretích strán:** názvy/mená diel (používané opisne) a vedecké odkazy v kartách patria ich držiteľom; licencia MIT sa na ne nevzťahuje.
- **Oprava / stiahnutie:** ak ste držiteľ práv alebo spomenutá osoba a chcete, aby sa niečo opravilo alebo stiahlo, napíšte na alexio@trom.tf; odpovedáme do 7 dní.

*EN:* Licencia MIT sa vzťahuje IBA na kód a na texty, ktoré napísal Alexandru-Ionuț Chiuță. Časť v spoluautorstve (Príloha I, kap. 14, Urzică & Chiuță) sa nepredpokladá ako licencovaná pod MIT; materiály tretích strán patria ich držiteľom a licencia MIT sa na ne nevzťahuje. Držitelia práv alebo spomenuté osoby môžu požiadať o opravu alebo stiahnutie na alexio@trom.tf (odpoveď do 7 dní). Rovnaká poznámka je viditeľná v aplikácii (lišta denníka, „Drepturi și atribuire“).

## Audit

Audit: 2026-10-10 (3. kolo: poznámka o právach a pripísaní autorstva). Opravy prístupnosti (roly ARIA, kontrast vo svetlej a tmavej téme, popisky) a pridanie poznámky „Fikcia / špekulácia“ do aplikácie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Nové funkcie (v0.9.0)

- **Hlasité čítanie denníka protokolu** (tlačidlo 🔊 v hlavičke denníka, FFF.tts): číta riadky správ v poradí (bez označení OM/IA/NHI), lokálnym hlasom prehliadača, v aktívnom jazyku (ro/en); „⏹“ zastaví čítanie. Text neopúšťa zariadenie; ak hlas nie je k dispozícii, zobrazí sa správa. Nečíta denník, ako sa zobrazuje, ale to, čo je zobrazené v okamihu stlačenia.
- **Štítok transparentnosti a záloha .fff.json** (spoločná súprava: core, label, bundle, tts): kliknite na `v 0.9.0 · 2026-10-14` v „Štatistiky · Nastavenia“; zobrazí lokálne úložisko a sieť (0 požiadaviek), exportuje/importuje (voliteľne šifrované heslom) históriu, pripnuté položky a nastavenia. Existujúce exporty (TXT, Markdown, snímka) zostávajú.
- Vyrovnávacia pamäť Service Worker: nomia-v6. CSP bez zmeny (iba hashe skriptov, prepočítané).
- Nové texty sú v ro, en, fr, it, es, pt, hu, de; preklady fr/it/es/pt/hu/de sú automatické a nie sú overené rodenými hovorcami.
- Testy: `tests/fff-r8.test.mjs` (Node + Playwright; sieť zablokovaná, 1280 a 360 px, axe 0 porušení); existujúce testy v Pythone bežia ako predtým.

## História / Zoznam zmien
- **0.10.17 — 2026-10-23:** Prístupnosť: na dotykových obrazovkách boli tlačidlá 🔊 (čítať) a automatického posúvania zmenšené na 24 px neskorším pravidlom CSS, ktoré prepisovalo dotykové minimum; teraz majú 44 px.
- **0.10.16 — 2026-10-23:** Úložisko: kľúče teraz nesú predponu aplikácie (`nomia.a11y`); existujúce údaje sa pri spustení automaticky migrujú zo starých kľúčov (`a11y`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Veľkosť: stránka sa zmenšuje z 18,6 MB na 3,3 MB. Slovník v 8 jazykoch je rozdelený na jazykové balíky (`i18n/keys.js` + jeden súbor na jazyk, načítaný iba pre zvolený jazyk) a varianty protokolov NHI→Om / AI→NHI / NHI→AI (2,4 MB) do `data/variants.js`, načítaného pri prvom použití; service worker ich poskytuje najprv z vyrovnávacej pamäte a keď je stránka nečinná, stiahne ostatné balíky na pozadí (preskočí sa pri Save-Data / pomalom pripojení), takže aplikácia zostáva plne offline. Ak sa balík nepodarí načítať (offline pred prvým stiahnutím), zobrazí sa pôvodný text s oznamom vo zvolenom jazyku. Žiadne blikanie neprekladaného textu (stránka sa odkryje, keď balík príde, najneskôr po 6 s). Nový test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu v spoločnom rozhraní; opravené dotykové plochy a text (tlačidlá čítania a automatického posúvania, uloženie vyhľadávania, banner prvého použitia, poznámka o právach, štítky kanálov, štítky triadického modelu).
- **0.10.12 — 2026-10-22:** Bezpečnosť: správa „Žiadne NHI pre …“ a tlačidlá uložených vyhľadávaní už nevkladajú zadaný dopyt ako HTML (latentné DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.
- **0.10.10 (22. októbra 2026):** Prístupnosť a mobilné zariadenia: jediné H1, prístupné názvy na 1001 tlačidlách NHI (odvodené z názvu záznamu) a na vyhľadávacích poliach, text aspoň 12 px na kartách a filtroch; confirm() nahradené preloženými vloženými dialógmi; exporty CSV neutralizujú predpony vzorcov (=, +, -, @).
- **0.10.9 — 2026-10-22:** názvy 1001 entít (napr. „Žirafy“, „Hypotéza zoo“, „Pštrosy dvojprsté“) sú teraz preložené do fr/it/es/pt/de/hu v zozname, vyhľadávaní a kartách entít; tabuľka prípadov UAP a panel podrobností, popisy kanálov a úvodný denník už nezobrazujú rumunčinu (ani angličtinu v rumunčine).
- **0.10.8 — 2026-10-22:** názov, poznámka o právach a názvy kategórií ezoterika/náboženstvo/moderné hypotézy/hlavonožce teraz nasledujú jazyk rozhrania (už žiadne rumunské/anglické zvyšky).
- **0.10.7 — 2026-10-22:** validácia prekladov teraz akceptuje miestny formát čísel (10.000 / 10,000 / 10 000, 1.2 / 1,2) a číslovky vyjadrené slovami alebo radovými číslovkami; približne 320 predtým zamietnutých viet bolo skontrolovaných a zlúčených (všetko správne preklady: čísla slovom, formát hodín, storočia rímskymi číslicami, krátka/dlhá škála pre bilióny): približne 11 500 jedinečných viet, približne 91 % znakov naratívov (približne 99,6 % vrátane úvodných fragmentov); validácia už nezamieta žiadnu vetu.
- **0.10.6 — 2026-10-21:** naratívy protokolov sú teraz preložené do fr, it, es, pt, de, hu takmer úplne: približne 11 400 jedinečných priamo preložených viet, približne 91 % znakov naratívov (približne 99 % vrátane úvodných fragmentov); iba malý zvyšok ostáva v rumunčine. Preklady sú automatické, nie sú overené rodenými hovorcami a potrebujú odbornú kontrolu (náboženský, lekársky, špekulatívny/folklórny/UAP obsah a právna poznámka).
- **0.10.5 — 2026-10-19:** poznámka „Práva a pripísanie autorstva“ je preložená do fr, it, es, pt, de, hu (RO+EN ostáva ako referenčná verzia); delič viet a ďalších 105 šablón slotov plus 277 preložených viet: teraz je preložených približne 59 % znakov naratívov protokolov (68 % vrátane úvodných fragmentov). Preklady potrebujú odbornú (právnu) kontrolu.
- **0.10.4 — 2026-10-19:** katalógové karty a texty o UAP sú preložené do fr, it, es, pt, de, hu; záložné riešenie na úrovni viet pre 331 najčastejších šablón naratívov (približne polovica znakov naratívov). **0.10.1:** bannery vrátenia / prvého použitia a toast dostávajú späť dolný odstup a šírku (neplatné `calc()`).
- **0.9.1 — 18. októbra 2026:** odkaz `?nhi=<id>` akceptuje identifikátory s diakritikou (`murmurații`, `leopard-nebuloși`; regulárny výraz Unicode `\p{L}`) a „Kopírovať odkaz“ kóduje identifikátor (`encodeURIComponent`); SW cache nomia-v6; testy pre `?nhi=`.
- **0.9.0 — 14. októbra 2026:** hlasité čítanie denníka (FFF.tts); štítok transparentnosti a záloha .fff.json (spoločná súprava); SW cache nomia-v5; testy `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (panel „Štatistiky · Nastavenia“)
- **0.8.57 — 11. októbra 2026:** Escape teraz zatvára banner „Vitajte“ (text to oznamoval, ale kláves nič nerobil) a banner sa zatvorí sám, keď vyberiete NHI (už neprekrýva denník); kanály nezlučiteľné s profilom NHI majú teraz vysvetlenie v `title` v spodnej lište a ich výber zapíše do denníka dôvod a zoznam kompatibilných kanálov (predtým: iba bodkovaný okraj); CSP prepočítané; 0 chýb, axe 0 porušení pri 1280×800 a 360×740. Dialógy šablón a `style-src 'unsafe-inline'` zostávajú nezmenené (obsahové rozhodnutie / početné atribúty style).
- **0.8.56 — 11. októbra 2026:** 168 vložených obsluhovačov (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) je nahradených jediným delegovaným dispečerom (`data-onclick` atď. + doslovné argumenty v `data-arg`; bez `eval`/`Function`); parita overená pomocou Playwright (rovnaké volania funkcií, rovnaké argumenty a rovnaký stav stránky pre 156 189 simulovaných udalostí v 17 stavoch rozhrania); CSP so `script-src 'self'` + hashe SHA-256, bez `'unsafe-inline'` pre skripty (a bez `blob:` pre skripty); texty protokolov s biotopom odrezaným v zátvorkách („Central Africa (Congo.“) sú doplnené úplnou hodnotou z údajov (14 reťazcov, 7 NHI); toast „Skopírované“ pri kopírovaní riadku denníka teraz sleduje jazyk aplikácie. Vložené štýly (`style-src 'unsafe-inline'`) zostávajú.
- **0.8.55 — 11. októbra 2026:** kým je otvorený panel (prehliadač NHI, ponuka, štatistiky), kliknutie na REIA / STOP / ⏸ / »STEP viditeľné cez pozadie zatvorí panel a spustí tlačidlo (predtým pozadie kliknutie „pohltilo“; CLR zostáva bez akcie, keďže je deštruktívne); texty v denníku sa už nerežú v polovici slov (napr. „name-lik.“) — rezanie sa teraz robí na hranici slova (29 miest v šablónach dialógov + poznámka o dôkazoch); cache service workera sa stáva `nomia-v4`.
- Prístupnosť: bočné panely sú `nav` (rola `navigation` nebola povolená na `aside`), uvítací banner a widget podpory majú orientačné body (landmarks); axe-core: 0 porušení pri 1280×800 a 360×740. 166 vložených obsluhovačov bolo odstránených v 0.8.56 (pozri vyššie). Testy v `tests/` (Python) sa tu nespúšťali (prostredie má iba Node/Playwright); overenie sa vykonalo pomocou Playwright/Node: žiadne chyby JS, syntax skriptov platná, tok „otvoriť panel → REIA“ funkčný.
