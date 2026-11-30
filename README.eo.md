# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 1.1.4 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; fikcio/spekulado, kunulo de la antologio · **Eksterrete:** kompleta post la unua ŝargo (lingvopakaĵoj kaj protokoldatenoj ŝargiĝas laŭbezone de la sama origino kaj estas konservataj de la service worker; neniuj eksteraj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rekte / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — screenshot](screenshot.en.png)

**Fikcio / spekulado.** Koncepta aplikaĵo, kunulo de la antologio *Printre inteligențe* (2026). La protokoloj, poentoj kaj "sesioj" estas rakontaj kaj konceptaj modeloj, ne kontrolitaj faktoj.

## Kio ĝi estas

NOMIA estas unudosiera aplikaĵo (`index.html`, PWA), kiu simulas trilogikajn "kontaktoprotokolojn" Homo–AI–NHI (nehomaj inteligentoj) tra 5 kanaloj (matematika, intuicio, simbola, sinkronecoj, ŝanĝita stato), kun interfaco en 8 lingvoj (RO, EN, FR, IT, ES, PT, DE, HU; la katalogaj fiŝoj kaj la tekstoj pri UAP estas tute tradukitaj; la protokolaj rakontoj estas nur parte tradukitaj (vidu "Limigoj")). La katalogo enhavas 1001 enskribojn en 14 kategorioj: bestoj (primatoj, cetacoj, mamuloj, birdoj, cefalopodoj, insektoj, faŭno de Rumanio), kolektivaj kaj nenervĉelaj entoj, "Esoteraj tradicioj", "Religiaj tradicioj" kaj "Modernaj hipotezoj" (inkluzive de hipotezoj pri UAP/NHI). La enskriboj pri bestoj baziĝas sur scienca literaturo cititaj en la fiŝoj; la esoteraj kaj religiaj enskriboj kaj la hipotezoj pri UAP/NHI estas prezentitaj kiel ideoj, ne kiel pruvoj, kaj la fiŝoj ofte markas ilin kiel spekulaciaj aŭ nekonfirmitaj. La panelo "Akso B" eksplicite avertas: "alta epistemologia necerteco".

## Kiel uzi

1. Malfermu `index.html` (aŭ instalu ĝin kiel aplikaĵon el la retumilo).
2. Elektu NHI el "Elekti NHI" (aŭ el la menuo 🧬 / kategorioj) kaj kanalon.
3. Premu ▶ REIA (daŭrigi) por ruli la protokolon linio post linio; ■ STOP, ⏸ kaj »STEP regas la rulon.
4. La flankaj menuoj proponas komparojn, statistikojn, protokolon, eksportojn (TXT, Markdown, momentfotoj) kaj agordojn (etoso, lingvo, tipara grandeco).

## Kiuj datenoj foriras el la retumilo

Neniuj. La kodo enhavas neniun `fetch`/XHR/WebSocket kaj neniujn eksterajn skriptojn, tiparojn aŭ bildojn (CSP `default-src 'self'`, skriptoj permesataj nur per haŝo, sen `'unsafe-inline'` por skriptoj). La nuraj eksteraj adresoj estas la subtenaj ligiloj (Buy Me a Coffee). Preferoj, sesihistorio, notoj kaj favoratoj estas konservataj nur en `localStorage` (ŝlosiloj `nomia_*`). La service worker (`sw.js`) konservas nur samoriginajn dosierojn por eksterreta funkciado.

## Limigoj

- **Lingvoj:** la katalogaj fiŝoj (lokoj, bildotekstoj, nekonataĵoj, referencoj: 100%) kaj la 301 tekstoj pri UAP estas tradukitaj al fr, it, es, pt, de, hu, same kiel la noto "Rajtoj kaj atribuo" (RO+EN konserviĝas kiel referenca versio). La protokolaj rakontoj (ĉirkaŭ 2,5 milionoj da montrataj signoj) nun estas tradukitaj preskaŭ tute: ĉirkaŭ 11 500 unikaj rekte tradukitaj frazoj kovras ĉirkaŭ 91% de la rakontaj signoj (ĉirkaŭ 99,6% se oni kalkulas la komencajn fragmentojn); nur malgranda restaĵo (ĉirkaŭ 0,4% se oni kalkulas la komencajn fragmentojn: ankoraŭ netradukitaj frazoj) **restas en la rumana** en la aliaj lingvoj. La tradukoj estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj; la religia, medicina (ekz. migreno de Sacks, Hildegard, hipotezo de Jaynes, rezisto kontraŭ kancero) kaj spekulacia/folklora/UAP enhavo, same kiel la jura noto, **bezonas fakan revizion**.
- Informa kaj kreiva enhavo; ĝi ne estas scienca, medicina aŭ jura konsilo. La esotera/religia enhavo ne havas sciencan validigon.
- Tekstoj generitaj el ŝablonoj: la rezultoj de la "protokolo" ne estas mezuroj.

## Dosieroj

- `index.html` — la aplikaĵo; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — Playwright-testoj (vidu `tests/README.md`).

## Mallonga gvidilo por legantoj, kiuj ne legis la libron (2026-10-27)

La aplikaĵo nun havas faldeblan **"Mallongan gvidilon"** (en la rumana kaj angla; aliaj lingvoj montras la anglan tekston) en la noto super la protokolo, apud "Rajtoj kaj atribuo". Ĝi estas verkita nur el tio, kion la aplikaĵo mem enhavas: la tri partioj (Homo, AI en tipoj (i)/(ii)/(iii), NHI), la katalogo de 1001 enskriboj, la 5 kanaloj (matematika, intuicio, simbola, sinkronecoj, ŝanĝo de stato), la butonoj (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) kaj la limoj ("fikcio/spekulado"). **La intrigo de la libro ne estas resumita** kaj nenio pri ĝi estis inventita.

## Licenco

MIT — vidu la dosieron LICENSE. Deklarita en la kapo de `index.html`.

**NOTO – kunaŭtora enhavo.** La MIT-licenco validas por la aplikaĵa kodo kaj por la tekstoj verkitaj de Alexandru-Ionuț Chiuță. La fragmentoj devenantaj el Aneksaĵo I, Ĉap. 14 de la antologio *Printre inteligențe* (2026, subskribita Urzică & Chiuță) estas verko de du kunaŭtoroj; la kunaŭtoro ne konfirmis (en la reviziitaj materialoj) MIT-licencadon por sia parto, kaj ĉi tiu deponejo ne supozas ĝin. La titoloj kaj nomoj de kelkaj verkoj de triaj personoj (ekz. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) apartenas al iliaj posedantoj kaj estas uzataj priskribe.

## Rajtoj kaj atribuo

- **La parto de la aŭtoro:** la deklarita licenco (MIT) validas NUR por la aplikaĵa kodo kaj por la tekstoj verkitaj de Alexandru-Ionuț Chiuță.
- **Kunaŭtoro:** Aneksaĵo I, Ĉap. 14 de *Printre inteligențe* (Urzică & Chiuță) – la kunaŭtoro ne konfirmis MIT-licencadon; ĝi ne estas supozata.
- **Materialoj de triaj personoj:** titoloj/nomoj de verkoj (uzataj priskribe) kaj la sciencaj referencoj en la fiŝoj apartenas al iliaj posedantoj; la MIT-licenco ne kovras ilin.
- **Korekto / retiro:** se vi estas rajtoposedanto aŭ menciita persono kaj deziras, ke io estu korektita aŭ retirita, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.

*EN:* The MIT licence applies ONLY to the code and to texts written by Alexandru-Ionuț Chiuță. The co-authored part (Annex I, Ch. 14, Urzică & Chiuță) is not assumed to be MIT-licensed; third-party materials belong to their holders and are not covered by the MIT licence. Rights holders or persons mentioned may request correction or withdrawal at alexio@trom.tf (reply within 7 days). The same note is visible in the app (log bar, "Drepturi și atribuire").

## Revizio

Revizio: 2026-10-10 (ronda 3: noto pri rajtoj kaj atribuo). Korektoj de alirebleco (ARIA-roloj, kontrasto en la helaj kaj malhelaj etosoj, etikedoj) kaj aldono de la noto "Fikcio / spekulado" en la aplikaĵo.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Novaj funkcioj (v0.9.0)

- **Voĉlegado de la protokolo** (la butono 🔊 en la kapo de la protokolo, FFF.tts): legas la mesaĝliniojn laŭorde (sen la etikedoj OM/IA/NHI), per la loka voĉo de la retumilo, en la aktiva lingvo (ro/en); "⏹" haltigas ĝin. La teksto ne forlasas la aparaton; se ne ekzistas voĉo, aperas mesaĝo. Ĝi ne legas la protokolon dum ĝi aperas, sed tion, kio estas montrata en la momento de premo.
- **Travidebla etikedo kaj rezerva kopio .fff.json** (komuna ilaro: core, label, bundle, tts): klaku sur `v 0.9.0 · 2026-10-14` en "Statistikoj · Agordoj"; ĝi montras la lokan konservadon kaj la reton (0 petoj), eksportas/importas (laŭvole pasvorte ĉifrite) la historion, alpinglitaĵojn kaj agordojn. La ekzistantaj eksportoj (TXT, Markdown, momentfoto) restas.
- Kaŝmemoro de Service Worker: nomia-v6. CSP senŝanĝa (nur la skriptaj haŝoj, rekalkulitaj).
- La novaj tekstoj estas en ro, en, fr, it, es, pt, hu, de; la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne denaske kontrolitaj.
- Testoj: `tests/fff-r8.test.mjs` (Node + Playwright; reto blokita, 1280 kaj 360 px, axe 0 malobservoj); la ekzistantaj Python-testoj funkcias kiel antaŭe.

## Historio / Ŝanĝoprotokolo
- **0.10.17 — 2026-10-23:** Alirebleco: sur tuŝekranoj la butonoj 🔊 (legi) kaj aŭtomata rulumo estis malgrandigitaj al 24 px de pli posta CSS-regulo, kiu superskribis la tuŝan minimumon; nun ili estas 44 px.
- **0.10.16 — 2026-10-23:** Konservado: la ŝlosiloj nun portas la aplikaĵan prefikson (`nomia.a11y`); ekzistantaj datenoj migras aŭtomate ĉe starto el la malnova(j) ŝlosilo(j) (`a11y`), kaj pli malnovaj `.fff.json`-rezervkopioj ankoraŭ importiĝas (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Pezo: la paĝo malpeziĝas de 18,6 MB al 3,3 MB. La 8-lingva vortaro estas dividita en lingvopakaĵojn (`i18n/keys.js` + unu dosiero por lingvo, ŝargita nur por la elektita lingvo) kaj la protokolvariantoj NHI→Om / AI→NHI / NHI→AI (2,4 MB) en `data/variants.js`, ŝargita ĉe la unua uzo; la service worker servas ilin unue el la kaŝmemoro kaj, kiam la paĝo estas senokupa, elŝutas la aliajn pakaĵojn fone (preterlasite kun Save-Data / malrapidaj konektoj), tiel ke la aplikaĵo restas tute eksterreta. Se pakaĵo ne povas esti ŝargita (eksterrete antaŭ ol ĝi iam estis elŝutita), la originala teksto estas montrata kun sciigo en la elektita lingvo. Neniu ekbrilo de netradukita teksto (la paĝo montriĝas kiam la pakaĵo alvenas, plejmulte post 6 s). Nova testo: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco en la komuna interfaco; korektitaj tuŝceloj kaj teksto (butonoj de legado kaj aŭtomata rulumo, konservo de serĉo, unuuza rubando, jura noto, kanaletikedoj, etikedoj de la triada modelo).
- **0.10.12 — 2026-10-22:** Sekureco: la mesaĝo “Neniu NHI por …” kaj la butonoj de konservitaj serĉoj ne plu enmetas la tajpitan serĉon kiel HTML (latenta DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.
- **0.10.10 (22 oktobro 2026):** Alirebleco kaj poŝtelefono: unusola H1, alireblaj nomoj sur la 1001 NHI-butonoj (derivitaj el la nomo de la enskribo) kaj sur la serĉkampoj, teksto de almenaŭ 12 px sur kartoj kaj filtriloj; confirm() anstataŭigita per tradukitaj enliniaj dialogoj; CSV-eksportoj neŭtraligas formulprefiksojn (=, +, -, @).
- **0.10.9 — 2026-10-22:** la 1001 nomoj de entoj (ekz. “Giraffes”, “The Zoo Hypothesis”, “Common Ostriches”) nun estas tradukitaj en fr/it/es/pt/de/hu en la listo, serĉo kaj fiŝoj de entoj; la tabelo de UAP-kazoj kaj la detala panelo, la kanalaj ŝvebaj klarigoj kaj la startprotokolo ne plu montras la rumanan (aŭ la anglan en la rumana).
- **0.10.8 — 2026-10-22:** la titolo, la jura noto kaj la nomoj de la kategorioj esoteraj/religiaj/modernaj hipotezoj/cefalopodoj nun sekvas la interfacan lingvon (ne plu restaĵoj rumanaj/anglaj).
- **0.10.7 — 2026-10-22:** la validigo de tradukoj nun akceptas la lokan nombroformaton (10.000 / 10,000 / 10 000, 1.2 / 1,2) kaj nombrojn esprimitajn per vortoj aŭ ordaj nombroj; ĉirkaŭ 320 antaŭe rifuzitaj frazoj estis kontrolitaj kaj kunfanditaj (ĉiuj ĝustaj tradukoj: literumitaj nombroj, horloĝa formato, jarcentoj per romiaj ciferoj, mallonga/longa skalo por duiliardoj): ĉirkaŭ 11 500 unikaj frazoj, ĉirkaŭ 91% de la rakontaj signoj (ĉirkaŭ 99,6% se oni kalkulas la komencajn fragmentojn); neniu frazo plu estas rifuzita de la validigo.
- **0.10.6 — 2026-10-21:** la protokolaj rakontoj nun estas tradukitaj al fr, it, es, pt, de, hu preskaŭ tute: ĉirkaŭ 11 400 unikaj rekte tradukitaj frazoj, ĉirkaŭ 91% de la rakontaj signoj (ĉirkaŭ 99% se oni kalkulas la komencajn fragmentojn); nur malgranda restaĵo restas en la rumana. La tradukoj estas aŭtomataj, ne kontrolitaj de denaskaj parolantoj, kaj bezonas fakan revizion (religia, medicina, spekulacia/folklora/UAP enhavo kaj la jura noto).
- **0.10.5 — 2026-10-19:** la noto "Rajtoj kaj atribuo" estas tradukita al fr, it, es, pt, de, hu (RO+EN konserviĝas kiel referenca versio); frazdividilo kaj 105 pliaj ŝablonoj de lokoj plus 277 tradukitaj frazoj: ĉirkaŭ 59% de la signoj de la protokolaj rakontoj nun estas tradukitaj (68% se oni kalkulas la komencajn fragmentojn). La tradukoj bezonas fakan (juran) revizion.
- **0.10.4 — 2026-10-19:** la katalogaj fiŝoj kaj la UAP-tekstoj estas tradukitaj al fr, it, es, pt, de, hu; frazonivela rezerva solvo por la 331 plej oftaj rakontaj ŝablonoj (ĉirkaŭ duono de la rakontaj signoj). **0.10.1:** la malfaro-/unuuzaj rubandoj kaj la toast reakiras sian malsupran deŝovon kaj larĝon (nevalida `calc()`).
- **0.9.1 — 18 oktobro 2026:** la ligilo `?nhi=<id>` akceptas id-ojn kun diakritaj signoj (`murmurații`, `leopard-nebuloși`; Unicode-regex `\p{L}`), kaj "Kopii ligilon" kodigas la id (`encodeURIComponent`); SW-kaŝmemoro nomia-v6; testoj por `?nhi=`.
- **0.9.0 — 14 oktobro 2026:** voĉlegado de la protokolo (FFF.tts); travidebla etikedo kaj rezerva kopio .fff.json (komuna ilaro); SW-kaŝmemoro nomia-v5; testoj `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (la panelo "Statistikoj · Agordoj")
- **0.8.57 — 11 oktobro 2026:** Escape nun fermas la rubandon "Bonvenon" (la teksto anoncis tion, sed la klavo faris nenion), kaj la rubando fermiĝas mem kiam oni elektas NHI (ĝi ne plu kovras la protokolon); kanaloj nekongruaj kun la profilo de NHI nun havas la klarigon en la `title` en la malsupra breto, kaj ilia elekto skribas en la protokolon la kialon kaj la liston de kongruaj kanaloj (antaŭe: nur punktita rando); CSP rekalkulita; 0 eraroj, axe 0 malobservoj ĉe 1280×800 kaj 360×740. La ŝablonaj dialogoj kaj `style-src 'unsafe-inline'` restas senŝanĝaj (enhava decido / multaj style-atributoj).
- **0.8.56 — 11 oktobro 2026:** la 168 enliniaj traktiloj (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) estas anstataŭigitaj per unu delegita dispeĉero (`data-onclick` ktp. + laŭvortaj argumentoj en `data-arg`; sen `eval`/`Function`); egaleco kontrolita per Playwright (samaj funkciovokoj, samaj argumentoj kaj sama paĝostato por 156 189 simulitaj eventoj, en 17 interfacaj statoj); CSP kun `script-src 'self'` + SHA-256-haŝoj, sen `'unsafe-inline'` por skriptoj (kaj sen `blob:` por skriptoj); la protokolaj tekstoj kun la vivejo detranĉita inter krampoj ("Central Africa (Congo.") estas kompletigitaj per la plena valoro el la datenoj (14 ĉenoj, 7 NHI); la toast "Kopiite" dum kopiado de protokollinio nun sekvas la lingvon de la aplikaĵo. La enliniaj stiloj (`style-src 'unsafe-inline'`) restas.
- **0.8.55 — 11 oktobro 2026:** dum fiŝo (NHI-foliumilo, menuo, statistikoj) estas malfermita, klako sur REIA / STOP / ⏸ / »STEP videblaj tra la fono fermas la fiŝon kaj ekigas la butonon (antaŭe la fono "glutis" la klakon; CLR restas neaktiva, ĉar ĝi estas detrua); la tekstoj en la protokolo ne plu estas detranĉataj meze de vortoj (ekz. "name-lik.") — detranĉo nun okazas ĉe vortlimo (29 lokoj en la dialogaj ŝablonoj + la pruva noto); la kaŝmemoro de la service worker fariĝas `nomia-v4`.
- Alirebleco: la flankaj kolumnoj estas `nav` (la rolo `navigation` ne estis permesita sur `aside`), la bonveniga rubando kaj la subtena fenestraĵo havas orientpunktojn; axe-core: 0 malobservoj ĉe 1280×800 kaj 360×740. La 166 enliniaj traktiloj estis forigitaj en 0.8.56 (vidu supre). La testoj en `tests/` (Python) ne estis rulitaj ĉi tie (la medio havas nur Node/Playwright); kontrolo okazis per Playwright/Node: neniuj JS-eraroj, valida skripta sintakso, funkcia fluo "malfermita fiŝo → REIA".
