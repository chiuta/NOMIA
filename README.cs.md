# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 1.1.4 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní; beletrie/spekulace, doprovodná aplikace k antologii · **Offline:** plně funkční po prvním načtení (jazykové balíčky a data protokolů se načítají na vyžádání ze stejného původu a service worker je ukládá do mezipaměti; žádné externí požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živá verze / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — snímek obrazovky](screenshot.en.png)

**Beletrie / spekulace.** Konceptuální aplikace, doprovodná k antologii *Printre inteligențe* (2026). Protokoly, skóre a „sezení“ jsou narativní a konceptuální modely, nikoli ověřená fakta.

## Co to je

NOMIA je jednosouborová aplikace (`index.html`, PWA), která simuluje trilogické „kontaktní protokoly“ člověk–UI–NHI (nelidské inteligence) v 5 kanálech (matematický, intuice, symbolický, synchronicity, změněný stav) s rozhraním v 8 jazycích (RO, EN, FR, IT, ES, PT, DE, HU; katalogové karty a texty o UAP jsou přeloženy zcela; narativy protokolů jsou přeloženy jen částečně (viz „Omezení“)). Katalog obsahuje 1001 záznamů ve 14 kategoriích: zvířata (primáti, kytovci, savci, ptáci, hlavonožci, hmyz, fauna Rumunska), kolektivní a neneuronální entity, „Esoterické tradice“, „Náboženské tradice“ a „Moderní hypotézy“ (včetně hypotéz o UAP/NHI). Záznamy o zvířatech vycházejí z vědecké literatury citované na kartách; esoterické a náboženské záznamy a hypotézy o UAP/NHI jsou prezentovány jako myšlenky, nikoli jako důkazy, a karty je často označují jako spekulativní nebo nepotvrzené. Panel „Osa B“ výslovně upozorňuje: „vysoká epistemická nejistota“.

## Jak používat

1. Otevřete `index.html` (nebo ji nainstalujte jako aplikaci z prohlížeče).
2. Vyberte NHI v „Choose NHI“ (nebo z nabídky 🧬 / kategorií) a kanál.
3. Stiskem ▶ REIA (pokračovat) spusťte protokol řádek po řádku; běh ovládají ■ STOP, ⏸ a »STEP.
4. Nabídky v postranním panelu poskytují srovnání, statistiky, záznam, exporty (TXT, Markdown, snímky) a nastavení (motiv, jazyk, velikost písma).

## Jaká data opouštějí prohlížeč

Žádná. Kód neobsahuje `fetch`/XHR/WebSocket ani externí skripty, písma či obrázky (CSP `default-src 'self'`, skripty povoleny pouze podle hashe, žádné `'unsafe-inline'` pro skripty). Jedinými externími adresami jsou odkazy na podporu (Buy Me a Coffee). Předvolby, historie sezení, poznámky a oblíbené položky se ukládají pouze do `localStorage` (klíče `nomia_*`). Service worker (`sw.js`) ukládá do mezipaměti pouze soubory ze stejného původu pro offline provoz.

## Omezení

- **Jazyky:** katalogové karty (lokality, popisky, neznámé, reference: 100 %) a 301 textů o UAP jsou přeloženy do fr, it, es, pt, de, hu, stejně jako poznámka „Práva a atribuce“ (RO+EN zůstává jako referenční verze). Narativy protokolů (asi 2,5 milionu zobrazených znaků) jsou nyní přeloženy téměř zcela: asi 11 500 jedinečných vět přeložených přímo pokrývá asi 91 % znaků narativů (asi 99,6 % včetně úvodních fragmentů); jen malý zbytek (asi 0,4 % včetně úvodních fragmentů: dosud nepřeložené věty) **zůstává v ostatních jazycích v rumunštině**. Překlady jsou automatické a nebyly ověřeny rodilými mluvčími; náboženský, lékařský (např. Sacksova migréna, Hildegarda, Jaynesova hypotéza, odolnost vůči rakovině) a spekulativní/folklorní/UAP obsah, stejně jako právní poznámka, **vyžadují odbornou revizi**.
- Informativní a tvůrčí obsah; nejde o vědecké, lékařské ani právní poradenství. Esoterický/náboženský obsah nemá vědecké ověření.
- Texty generované ze šablon: výsledky „protokolu“ nejsou měření.

## Soubory

- `index.html` — aplikace; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — testy Playwright (viz `tests/README.md`).

## Stručný průvodce pro čtenáře, kteří knihu nečetli (2026-10-27)

Aplikace nyní obsahuje sbalitelný **„Stručný průvodce“** (rumunsky a anglicky; ostatní jazyky zobrazují anglický text) v poznámce nad záznamem, vedle „Práva a atribuce“. Je napsán pouze z toho, co obsahuje samotná aplikace: tři strany (člověk, UI v typech (i)/(ii)/(iii), NHI), katalog 1001 záznamů, 5 kanálů (matematický, intuice, symbolický, synchronicity, změna stavu), tlačítka (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) a meze („beletrie/spekulace“). **Děj knihy není shrnut** a nic o něm nebylo vymyšleno.

## Licence

MIT — viz soubor LICENSE. Deklarována v záhlaví `index.html`.

**UPOZORNĚNÍ – obsah vytvořený ve spoluautorství.** Licence MIT se vztahuje na kód aplikace a na texty napsané Alexandru-Ionuțem Chiuțou. Úryvky pocházející z Přílohy I, kap. 14 antologie *Printre inteligențe* (2026, podepsané Urzică & Chiuță) jsou dílem dvou spoluautorů; spoluautor (v auditovaných materiálech) nepotvrdil licencování svého podílu pod MIT a tento repozitář je nepředpokládá. Názvy a jména některých děl třetích stran (např. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) patří jejich držitelům a jsou používány popisně.

## Práva a atribuce

- **Autorův podíl:** deklarovaná licence (MIT) se vztahuje POUZE na kód aplikace a na texty napsané Alexandru-Ionuțem Chiuțou.
- **Spoluautor:** Příloha I, kap. 14 knihy *Printre inteligențe* (Urzică & Chiuță) – spoluautor nepotvrdil licencování pod MIT; nepředpokládá se.
- **Materiály třetích stran:** názvy/jména děl (používaná popisně) a vědecké reference na kartách patří jejich držitelům; licence MIT se na ně nevztahuje.
- **Oprava / stažení:** pokud jste držitelem práv nebo zmíněnou osobou a přejete si něco opravit či stáhnout, napište na alexio@trom.tf; odpovíme do 7 dnů.

*EN:* Licence MIT se vztahuje POUZE na kód a na texty napsané Alexandru-Ionuțem Chiuțou. U části vytvořené ve spoluautorství (Příloha I, kap. 14, Urzică & Chiuță) se licencování pod MIT nepředpokládá; materiály třetích stran patří jejich držitelům a licence MIT se na ně nevztahuje. Držitelé práv nebo zmíněné osoby mohou požádat o opravu či stažení na alexio@trom.tf (odpověď do 7 dnů). Stejná poznámka je viditelná v aplikaci (lišta záznamu, „Drepturi și atribuire“).

## Audit

Audit: 2026-10-10 (kolo 3: poznámka o právech a atribuci). Opravy přístupnosti (role ARIA, kontrast ve světlém a tmavém motivu, popisky) a přidání poznámky „Beletrie / spekulace“ do aplikace.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Nové funkce (v0.9.0)

- **Hlasité čtení záznamu protokolu** (tlačítko 🔊 v záhlaví záznamu, FFF.tts): čte řádky zpráv popořadě (bez štítků OM/IA/NHI) místním hlasem prohlížeče v aktivním jazyce (ro/en); „⏹“ čtení zastaví. Text neopouští zařízení; pokud není k dispozici hlas, zobrazí se zpráva. Nečte záznam průběžně, jak se objevuje, ale to, co je zobrazeno v okamžiku stisku.
- **Štítek transparentnosti a záloha .fff.json** (společná sada: core, label, bundle, tts): klikněte na `v 0.9.0 · 2026-10-14` v „Statistiky · Nastavení“; zobrazí lokální úložiště a síť (0 požadavků), exportuje/importuje (volitelně šifrovaně heslem) historii, připnuté položky a nastavení. Stávající exporty (TXT, Markdown, snímek) zůstávají.
- Cache Service Workeru: nomia-v6. CSP beze změny (pouze hashe skriptů, přepočtené).
- Nové texty jsou v ro, en, fr, it, es, pt, hu, de; překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími.
- Testy: `tests/fff-r8.test.mjs` (Node + Playwright; síť blokována, 1280 a 360 px, axe 0 porušení); stávající testy v Pythonu běží jako dříve.

## Historie / Seznam změn
- **0.10.17 — 2026-10-23:** Přístupnost: na dotykových obrazovkách byla tlačítka 🔊 (čtení) a automatického posunu zmenšena na 24 px pozdějším pravidlem CSS přebíjejícím dotykové minimum; nyní mají 44 px.
- **0.10.16 — 2026-10-23:** Úložiště: klíče nyní nesou prefix aplikace (`nomia.a11y`); stávající data se při spuštění automaticky migrují ze starého klíče/klíčů (`a11y`) a starší zálohy `.fff.json` lze nadále importovat (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Velikost: stránka se zmenšuje z 18,6 MB na 3,3 MB. Slovník v 8 jazycích je rozdělen na jazykové balíčky (`i18n/keys.js` + jeden soubor na jazyk, načítaný pouze pro zvolený jazyk) a varianty protokolů NHI→Om / AI→NHI / NHI→AI (2,4 MB) do `data/variants.js`, načítaného při prvním použití; service worker je poskytuje s prioritou mezipaměti a po uklidnění stránky stahuje ostatní balíčky na pozadí (přeskočeno při Save-Data / pomalém připojení), takže aplikace zůstává plně offline. Pokud se balíček nepodaří načíst (offline dříve, než byl kdy stažen), zobrazí se původní text s upozorněním ve zvoleném jazyce. Žádné probliknutí nepřeloženého textu (stránka se odhalí po příchodu balíčku, nejpozději po 6 s). Nový test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: dotykové cíle a minimální velikost textu ve sdíleném rozhraní; opraveny dotykové cíle a texty (tlačítka čtení a automatického posunu, uložení hledání, banner prvního použití, poznámka o právech, štítky kanálů, štítky triadického modelu).
- **0.10.12 — 2026-10-22:** Zabezpečení: zpráva „No NHI for …“ a tlačítka uložených hledání již nevkládají zadaný dotaz jako HTML (latentní DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.
- **0.10.10 (22. října 2026):** Přístupnost a mobilní zařízení: jediné H1, přístupné názvy na 1001 tlačítkách NHI (odvozené z názvu záznamu) a na vyhledávacích polích, text nejméně 12 px na kartách a filtrech; confirm() nahrazeno přeloženými vloženými dialogy; exporty CSV neutralizují předpony vzorců (=, +, -, @).
- **0.10.9 — 2026-10-22:** názvy 1001 entit (např. „Giraffes“, „The Zoo Hypothesis“, „Common Ostriches“) jsou nyní přeloženy do fr/it/es/pt/de/hu v seznamu, vyhledávání a kartách entit; tabulka případů UAP a detailní panel, popisky kanálů a úvodní záznam již nezobrazují rumunštinu (ani angličtinu v rumunštině).
- **0.10.8 — 2026-10-22:** název, poznámka o právech a názvy kategorií esoterické/náboženské/moderní hypotézy/hlavonožci nyní sledují jazyk rozhraní (žádné další zbytky rumunštiny/angličtiny).
- **0.10.7 — 2026-10-22:** validace překladů nyní přijímá místní formát čísel (10.000 / 10,000 / 10 000, 1.2 / 1,2) a číslovky vyjádřené slovy nebo řadové číslovky; asi 320 dříve zamítnutých vět bylo přezkoumáno a sloučeno (všechny správné překlady: čísla slovy, formát času, století římskými číslicemi, krátká/dlouhá škála pro biliony): asi 11 500 jedinečných vět, asi 91 % znaků narativů (asi 99,6 % včetně úvodních fragmentů); validace již nezamítá žádnou větu.
- **0.10.6 — 2026-10-21:** narativy protokolů jsou nyní přeloženy do fr, it, es, pt, de, hu téměř zcela: asi 11 400 jedinečných vět přeložených přímo, asi 91 % znaků narativů (asi 99 % včetně úvodních fragmentů); jen malý zbytek zůstává v rumunštině. Překlady jsou automatické, neověřené rodilými mluvčími a vyžadují odbornou revizi (náboženský, lékařský, spekulativní/folklorní/UAP obsah a právní poznámka).
- **0.10.5 — 2026-10-19:** poznámka „Práva a atribuce“ je přeložena do fr, it, es, pt, de, hu (RO+EN zůstává jako referenční verze); dělič vět a dalších 105 šablon slotů plus 277 přeložených vět: asi 59 % znaků narativů protokolů je nyní přeloženo (68 % včetně úvodních fragmentů). Překlady vyžadují odbornou (právní) revizi.
- **0.10.4 — 2026-10-19:** katalogové karty a texty UAP jsou přeloženy do fr, it, es, pt, de, hu; záložní řešení na úrovni vět pro 331 nejčastějších šablon narativů (asi polovina znaků narativů). **0.10.1:** bannery vrácení / prvního použití a toast opět získávají dolní odsazení a šířku (neplatné `calc()`).
- **0.9.1 — 18. října 2026:** odkaz `?nhi=<id>` přijímá id s diakritikou (`murmurații`, `leopard-nebuloși`; Unicode regex `\p{L}`) a „Kopírovat odkaz“ kóduje id (`encodeURIComponent`); cache SW nomia-v6; testy pro `?nhi=`.
- **0.9.0 — 14. října 2026:** hlasité čtení záznamu (FFF.tts); štítek transparentnosti a záloha .fff.json (společná sada); cache SW nomia-v5; testy `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** verze a datum poslední aktualizace se zobrazují v aplikaci (panel „Statistiky · Nastavení“)
- **0.8.57 — 11. října 2026:** Escape nyní zavírá banner „Vítejte“ (text to uváděl, ale klávesa nic nedělala) a banner se zavře sám, když vyberete NHI (již nezakrývá záznam); kanály nekompatibilní s profilem NHI mají nyní vysvětlení v `title` ve spodní liště a jejich výběr zapíše do záznamu důvod a seznam kompatibilních kanálů (dříve: jen tečkovaný okraj); CSP přepočteno; 0 chyb, axe 0 porušení při 1280×800 a 360×740. Dialogy šablon a `style-src 'unsafe-inline'` zůstávají beze změny (rozhodnutí o obsahu / četné atributy style).
- **0.8.56 — 11. října 2026:** 168 inline handlerů (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) je nahrazeno jediným delegovaným dispatcherem (`data-onclick` atd. + doslovné argumenty v `data-arg`; žádné `eval`/`Function`); shoda ověřena pomocí Playwright (stejná volání funkcí, stejné argumenty a stejný stav stránky pro 156 189 simulovaných událostí napříč 17 stavy rozhraní); CSP s `script-src 'self'` + hashe SHA-256, žádné `'unsafe-inline'` pro skripty (ani `blob:` pro skripty); texty protokolů s biotopem useknutým uvnitř závorek („Central Africa (Congo.“) jsou doplněny úplnou hodnotou z dat (14 řetězců, 7 NHI); toast „Copied“ při kopírování řádku záznamu nyní sleduje jazyk aplikace. Inline styly (`style-src 'unsafe-inline'`) zůstávají.
- **0.8.55 — 11. října 2026:** dokud je otevřen list (NHI Browser, nabídka, statistiky), klik na REIA / STOP / ⏸ / »STEP viditelné přes pozadí list zavře a tlačítko spustí (dříve pozadí klik „pohltilo“; CLR zůstává bez akce, protože je destruktivní); texty v záznamu se již neořezávají uprostřed slov (např. „name-lik.“) — ořez se nyní provádí na hranici slova (29 míst v šablonách dialogů + poznámka o důkazech); cache service workeru se mění na `nomia-v4`.
- Přístupnost: postranní panely jsou `nav` (role `navigation` nebyla na `aside` povolena), uvítací banner a widget podpory mají landmarky; axe-core: 0 porušení při 1280×800 a 360×740. 166 inline handlerů bylo odstraněno ve verzi 0.8.56 (viz výše). Testy v `tests/` (Python) zde nebyly spuštěny (prostředí má pouze Node/Playwright); ověření proběhlo pomocí Playwright/Node: žádné chyby JS, platná syntaxe skriptů, funkční tok „otevřený list → REIA“.
