# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 1.1.4 · **Palutni noverimos:** 22 noemvrie 2026

**Statusi:** stabili; fikciune/spekulacia, kolegi aplikacia la antologia · **Offline:** sa, palal o ukhto angluno ladimos (le limbakere pakete thaj le datenca le protokolenge ladin pe kana si nevoja anda o ulavno than thaj sikren pe ando service worker; ni jek avrutni mangipe)

Limbi le interfejsosko: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Zivo / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — screenshot](screenshot.en.png)

**Fikciune / spekulacia.** Jekh konceptualno aplikacia, kolegi la antologia *Printre inteligențe* (2026). Le protokolia, le punktia thaj le „sesiuni” si naratîve thaj konceptuale modelia, na verifikime faktia.

## So si

NOMIA si jekh aplikacia ando jekh file (`index.html`, PWA), save simulil trilogika „protokolia le kontaktoske” Manuş–IA–NHI (na-manušikane inteligenci) pe 5 kanalia (matematikano, intuicia, simbolikano, sinkroniciti, andrunó rig bishlimos), le interfejsosa pe 8 limbi (RO, EN, FR, IT, ES, PT, DE, HU; le fişe le katalogosko thaj le teksturi pa UAP si sa terdžimè; le naratîve le protokolenge si terdžimè numa kotor (dikh „Limiti”)). O katalogo si 1001 intrime ande 14 kategorie: zvere (primati, cetaceea, sisutorea, čiriklia, cefalopoda, insekti, fauna la Romaniaki), kolektive thaj na-neuronale suštenca, „Ezoterike tradicii”, „Religiune tradicii” thaj „Modernoe ipotezi” (maj but ipotezi pa UAP/NHI). Le intrime pa zvere si bazime pe e sikavni literatura, citime ande le fişe; le ezoterike thaj religiune intrime thaj le ipotezi pa UAP/NHI si sikade sar ideji, na sar dokazia, thaj le fişe but drom phenen kaj si spekulative vaj na kinlaripe. O panel „Axa B” phenel sikado: „bari epistemika na-sigurimos”.

## Sar te lines les

1. Putr `index.html` (vaj instalis les sar aplikacia andar o browser).
2. Vaçar jekh NHI andar „Choose NHI” (vaj andar o meniu 🧬 / le kategorie) thaj jekh kanalo.
3. Žmuk ▶ REIA (phirel majdur), te phirel o protokolo rindo pe rindo; ■ STOP, ⏸ thaj »STEP kontrolin o phirimos.
4. Le meniurea le rigatar del le paralelimata, le statistiki, jekh žurnalo, eksporturi (TXT, Markdown, snapshots) thaj setingi (tema, limba, bariimos le literengo).

## Save datenca ikljon andar o browser

Nikon. O kodo na si les `fetch`/XHR/WebSocket thaj ni avrutne skriptia, fonturi vaj fotografie (CSP `default-src 'self'`, le skriptia si alaude numa pe hash, bi `'unsafe-inline'` le skriptenge). Le jekhe avrutne adresi si le linkia le zhutimaske (Buy Me a Coffee). Le preferinci, o istoriko le sesiunengo, le notiçe thaj le favoriti ačhon numa ando `localStorage` (le čhibane `nomia_*`). O service worker (`sw.js`) sikravel numa le file anda o ulavno than, te kerel bi interneto.

## Limiti

- **Limbi:** le fişe le katalogosko (thana, diskripcie, na-džanle, referinci: 100%) thaj le 301 teksturi pa UAP si terdžimè ande fr, it, es, pt, de, hu, thaj sasa si thaj e nota „Čačimata thaj atribucia” (RO+EN ačhile sar referinca versia). Le naratîve le protokolenge (kuti 2,5 milioane sikade literi) si akana terdžimè kuti sa: kuti 11 500 unikalo lafi, terdžimè direkt, avile pe kuti 91% anda le literi le naratîvenge (kuti 99,6% te ginas thaj le angluno kotora); numa jekh cîni resto (kuti 0,4% te ginas le angluno kotora: lafi na-ke terdžimè) **ačhel pe romaniki** ande le avre limbi. Le terdžimata si automatike thaj na verifikime le nativonça; le religiune, medicinale (sar: Sacks migrena, Hildegard, ipoteza le Jaynes, rezistenca la kancerosko) thaj spekulative/folklorike/UAP kontentia, sasa sar e juridika nota, **kamen specialistongi verificaçia**.
- Informativno thaj kreativo kontentia; na si siencifiko, medicinako vaj juridiko sfato. O ezoterikano/religiuno kontentia nane les siencifiko validacia.
- Teksturi generime andar šabloni: le rezultatia le „protokolosko” na si măsurimata.

## File

- `index.html` — i aplikacia; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — Playwright testia (dikh `tests/README.md`).

## Cîni ghid le genengenge save na genen i kniga (2026-10-27)

I aplikacia si akana la jekh paćutni **„Cîni ghid”** (romaniki thaj anglikano; ande le avre limbi sikavel e anglikani tekst) ando nota opral o žurnalo, paš o „Čačimata thaj atribucia”. Si çhindi numa anda so si ande i aplikacia: le trin rigi (Manuş, IA pe tipuri (i)/(ii)/(iii), NHI), o katalogo le 1001 intrimenca, le 5 kanalia (matematikano, intuicia, simbolikano, sinkroniciti, bishlimos le stareskoro), le butonia (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) thaj le limiti („fikciune/spekulacia”). **O sujeto la kniga na si phendo pe cîni** thaj ništo pa leste na si ličardo.

## Licenca

MIT — dikh o file LICENSE. Phendi ando kap le `index.html`.

**NOTA – kontentia ko-autorime.** I licenca MIT phirel pe o kodo la aplikacia thaj pe le teksturi çhindine le Alexandru-Ionuț Chiuță. Le kotora save avena andar o Aneksa I, Kap. 14 la antologia *Printre inteligențe* (2026, semnime Urzică & Chiuță) si buti le duje ko-autorongi; o ko-autoro na ćeřdas sigurno (ande le verifikime materiale) i licenca MIT le piro kotor, thaj kava repozitorio na lel la pe leste. Le sikavne thaj le anava vaj varesave avre ćirdine butjakere (sar: *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) si le lengre ćirdinenge thaj si ichardine sar diskripcia.

## Čačimata thaj atribucia

- **O kotor le autoroskoro:** i phendi licenca (MIT) phirel NUMA pe o kodo la aplikacia thaj pe le teksturi çhindine le Alexandru-Ionuț Chiuță.
- **Ko-autoro:** Aneksa I, Kap. 14 la *Printre inteligențe* (Urzică & Chiuță) – o ko-autoro na ćeřdas sigurno i licenca MIT; na si lelo pe leste.
- **Materiale le trito rigatar:** le sikavne/anava le butjakere (ichardine sar diskripcia) thaj le sienifike referinci ande le fişe si le lengre ćirdinenge; i licenca MIT na pokrinel len.
- **Ćeřipe / lelipe pale:** te san ćirdino le čačimatesko vaj ćirdino manuş phendo thaj kames te ćeren vareso vaj te lel pale, ćin ko alexio@trom.tf; ame ladžaras ando 7 dzives.

*EN:* I licenca MIT phirel NUMA pe o kodo thaj pe le teksturi çhindine le Alexandru-Ionuț Chiuță. O ko-autorime kotor (Aneksa I, Kap. 14, Urzică & Chiuță) na si lelo kaj si licencime MIT; le materiale le trito rigatar si le lengre ćirdinenge thaj na si pokrime la licenca MIT. Le ćirdine le čačimatenge vaj le phende manuşa šaj manglen ćeřipe vaj lelipe pale ko alexio@trom.tf (ladžipe ando 7 dzives). I ićî nota dikhelpe ando aplikacia (o rindo le žurnalosko, „Drepturi și atribuire”).

## Audito

Audito: 2026-10-10 (rundi 3: nota pa čačimata thaj atribucia). Ćeřde le akcesibilitetoske (ARIA roli, kontrasto ande le sviatlo thaj tunjarič temi, etiketi) thaj e nota „Fikciune / spekulacia” pherdi ande i aplikacia.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Nevi funkcii (v0.9.0)

- **Genipe le žurnalosko le protokolosko ando hangi** (o buton 🔊 ando kap le žurnalosko, FFF.tts): ginel le rindia le mesažengere pe rând (bi le etiketi OM/IA/NHI), le lokalo glaso le browserosko, ando aktivo limba (ro/en); „⏹” skurdel les. O tekst na ikljol andar o aparato; te nane glaso, ikljol jekh mesažo. Na ginel o žurnalo sar sikavel pe, ale so si sikado ando momento kana žmukes.
- **Etiketa le transparencaki thaj kopia .fff.json** (kolektivo kit: core, label, bundle, tts): žmuk pe `v 0.9.0 · 2026-10-14` ande „Statistics · Settings”; sikavel o lokalo ličardipe thaj i rjat (0 mangipe), eksportil/importil (opcional kriptime le parolaça) o istoriko, le pinuri thaj le setingi. Le existente eksporturi (TXT, Markdown, snapshot) ačhon.
- Cache le Service Worker: nomia-v6. CSP bi ćeřipe (numa le hashuri le skriptenge, pale kalkulime).
- Le neve teksturi si ande ro, en, fr, it, es, pt, hu, de; le terdžimata fr/it/es/pt/hu/de si automatike thaj na verifikime le nativonça.
- Testia: `tests/fff-r8.test.mjs` (Node + Playwright; rjat phanlo, 1280 thaj 360 px, axe 0 violacii); le existente Python testia phirena sar angloda.

## Istoria / Changelog
- **0.10.17 — 2026-10-23:** Akcesibilitet: pe le touch ekrani le butonia 🔊 (genipe) thaj auto-scroll sas cîne ko 24 px la jekha pale CSS regulaça save pherdas o touch minimum; akana si 44 px.
- **0.10.16 — 2026-10-23:** Ličardipe: le čhibane akana si le prefiksi la aplikacia (`nomia.a11y`); le existente datenca migrinen korkoro ando startup andar o purano čhibano (`a11y`), thaj le phurane kopie `.fff.json` importin pale (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Kilo: i pagina perel anda 18,6 MB ko 3,3 MB. O ličnik le 8 limbengo si čhindo ande limbakere pakete (`i18n/keys.js` + jekh file pe limba, ladino numa pe i limba vaçardi) thaj le variantia le protokolenge NHI→Om / AI→NHI / NHI→AI (2,4 MB) ande `data/variants.js`, ladino ko angluno xasnaripe; o service worker del len cache-first thaj, kana i pagina si laćhi, ladel le avre pakete ando fundo (na ladel le Save-Data / pe zurale lungo konekcie), aşa i aplikacia ačhel sa offline. Te jekh paket na šaj te ladel pe (offline angla te ladelas les), sikavel pe o originalo tekst le jekha nota ande i vaçardi limba. Na si flash le na-terdžime teksturoske (i pagina putrel kana avel o paket, maksimum palal 6 s). Neva test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: touch ţinte thaj minimum bariimos le teksturoske ando partajime interfejso; touch ţinte thaj teksturi ćeřde (le butonia le genipeske thaj auto-scroll, ličar le rodipe, o banner le angluno xasnaripe, e nota le čačimatenge, le etiketi le kanalengere, le etiketi le triadika modeloske).
- **0.10.12 — 2026-10-22:** Siguranca: o mesažo „No NHI for …” thaj le butonia le ličarde rodipengere na thon pale o likhlo rodipe sar HTML (latento DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 600 000 iteracii, apărare kontra clickjacking.
- **0.10.10 (22 oktombrie 2026):** Akcesibilitet thaj mobile: jekh H1, akcesibile anava pe le 1001 butonia NHI (lele andar o nav le intrimaske) thaj pe le rodipeskere roja, tekst ma tikno sar 12 px pe le kartia thaj filtria; confirm() pale thodo le terdžime inline dialogonça; le CSV eksporturi neutralizin le prefiksi le formulenge (=, +, -, @).
- **0.10.9 — 2026-10-22:** le 1001 anava le suštengere (sar „Giraffes”, „The Zoo Hypothesis”, „Common Ostriches”) si akana terdžimè ande fr/it/es/pt/de/hu ando lisi, rodipe thaj le fişe le suštengere; i tabela le UAP kazurengiri thaj o panel le detaliengo, le tooltipuri le kanalengere thaj o startup žurnalo na maj sikaven romaniki (vaj anglikani ande romaniko interfejso).
- **0.10.8 — 2026-10-22:** o titlo, e nota le čačimatenge thaj le anava le kategoriengere ezoterike/religiune/modernoe ipotezi/cefalopoda si akana pala i limba le interfejsosko (na maj si resturi romanikane/anglikane).
- **0.10.7 — 2026-10-22:** i validacia le terdžimatengiri akana lel o lokalo formato le numerengo (10.000 / 10,000 / 10 000, 1.2 / 1,2) thaj le numerali ćhindine ando lafi vaj ordinale; kuti 320 lafi vaćardine angloda si dikhle thaj ekhetanime (sa laćhe terdžimata: numera ando lafi, formato le orakoro, vekura ande romane numera, cîni/lungi skala le trilionenge): kuti 11 500 unikalo lafi, kuti 91% anda le literi le naratîvenge (kuti 99,6% te ginas le angluno kotora); ni jekh lafi na maj vaćarel la validacia.
- **0.10.6 — 2026-10-21:** le naratîve le protokolenge si akana terdžimè ande fr, it, es, pt, de, hu kuti sa: kuti 11 400 unikalo lafi, terdžimè direkt, kuti 91% anda le literi le naratîvenge (kuti 99% te ginas le angluno kotora); numa jekh cîni resto ačhel pe romaniki. Le terdžimata si automatike, na verifikime le nativonça thaj kamen specialistongi verificaçia (religiuno, medicinako, spekulativo/folklorikano/UAP kontentia thaj e juridika nota).
- **0.10.5 — 2026-10-19:** e nota „Čačimata thaj atribucia” si terdžimè ande fr, it, es, pt, de, hu (RO+EN ačhile sar referinca versia); splitter le lafengo thaj 105 maj but šabloni le slotongere plus 277 terdžimè lafi: kuti 59% anda le literi le naratîvenge le protokolengere si akana terdžimè (68% te ginas le angluno kotora). Le terdžimata kamen specialistongi (juridika) verificaçia.
- **0.10.4 — 2026-10-19:** le fişe le katalogosko thaj le teksturi UAP si terdžimè ande fr, it, es, pt, de, hu; fallback pe nivelo le lafengo le 331 maj ćirdine naratîve šabloniengo (kuti jekh jekhimos le literengo le naratîvenge). **0.10.1:** le banneri undo / angluno xasnaripe thaj o toast pale lel lengo tele offset thaj bariimos (nasvalo `calc()`).
- **0.9.1 — 18 oktombrie 2026:** o linko `?nhi=<id>` lel id-uri le diakritikonça (`murmurații`, `leopard-nebuloși`; Unicode regex `\p{L}`), thaj „Copy link” kodil o id (`encodeURIComponent`); SW cache nomia-v6; testia le `?nhi=`.
- **0.9.0 — 14 oktombrie 2026:** genipe le žurnalosko ando hangi (FFF.tts); etiketa le transparencaki thaj kopia .fff.json (kolektivo kit); SW cache nomia-v5; testia `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** i versia thaj i data le palutne noverimaski si sikade ando aplikacia (o panel „Statistics · Settings”)
- **0.8.57 — 11 oktombrie 2026:** Escape akana phandel o banner „Welcome” (o tekst phenelas kaj kerel, ale i klavisa ništo na kerelas), thaj o banner phandel pe korkoro kana vaçares jekh NHI (na maj ačhavel o žurnalo); le kanalia na-kompatibile le profilosa le NHI-eske si akana la eksplikaçia ando `title` ando tele rindo, thaj kana vaçares len, ramol ando žurnalo i resto thaj o lisi le kompatibile kanalengo (angloda: numa jekh punktuime xarto); CSP pale kalkulime; 0 greşeli, axe 0 violacii ko 1280×800 thaj 360×740. Le dialogia le šabloniengere thaj `style-src 'unsafe-inline'` ačhon bi ćeřipe (vaçaripe le kontentoske / but style atributia).
- **0.8.56 — 11 oktombrie 2026:** le 168 inline handleria (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) si pale thode jekha delegata dispečerosa (`data-onclick` etc. + literale argumentia ando `data-arg`; bi `eval`/`Function`); paritetia verifikime le Playwrightosa (le jekhe funkcii vaćarde, le jekhe argumentia thaj o jekh stari la pagina pe 156 189 simulime evenimentia, pe 17 stari le interfejsosko); CSP le `script-src 'self'` + SHA-256 hash-urenca, bi `'unsafe-inline'` le skriptenge (thaj bi `blob:` le skriptenge); le teksturi le protokolengere le habitatosa čhindo andre ando parantezi („Central Africa (Congo.”) si pherde la pherdi vrednosta andar o data (14 rindia, 7 NHI); o toast „Copied” kana kopiis jekh rindo le žurnalosko akana lel i limba la aplikaciaki. Le inline stilia (`style-src 'unsafe-inline'`) ačhon.
- **0.8.55 — 11 oktombrie 2026:** ko dojekh sheet (NHI Browser, meniu, statistiki) si putrdo, jekh klik pe REIA / STOP / ⏸ / »STEP dikhlo pal o backdrop phandel o sheet thaj kamel o buton (angloda, o backdrop „xalas” o klik; CLR ačhel bi aktioni, sar destruktivno); le teksturi ando žurnalo na maj si čhinde ando maškar le lafengo (sar „name-lik.”) — akana o čhinipe si ko ćiro le lafesko (29 thana ande le šabloni le dialogonengere + e nota le dokazoski); o cache le service worker-eskoro avel `nomia-v4`.
- Akcesibilitet: le rigatune panelia si `nav` (o rolo `navigation` na sas alaudo pe `aside`), o banner le bahtalo avilean thaj o widget le zhutimaske si le landmark-urenca; axe-core: 0 violacii ko 1280×800 thaj 360×740. Le 166 inline handleria si lele ando 0.8.56 (dikh opral). Le testia ande `tests/` (Python) na si phirde adaj (o ambijento si les numa Node/Playwright); verifikaçia ćerdi Playwright/Node: ni jekh JS greşeala, sintaksa le skriptengiri laćhi, o fluxo „putr sheet → REIA” funkcionil.
