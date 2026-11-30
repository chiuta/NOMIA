# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 1.1.4 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm; trillim/spekulim, shoqërues i antologjisë · **Jashtë linje:** i plotë pas ngarkimit të parë (paketat e gjuhëve dhe të dhënat e protokolleve ngarkohen sipas kërkesës nga i njëjti burim dhe ruhen në memorien e përkohshme nga service worker; pa kërkesa të jashtme)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Drejtpërdrejt / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — screenshot](screenshot.en.png)

**Trillim / spekulim.** Një aplikacion konceptual, shoqërues i antologjisë *Printre inteligențe* (2026). Protokollet, pikët dhe "seancat" janë modele narrative dhe konceptuale, jo fakte të verifikuara.

## Çfarë është

NOMIA është një aplikacion me një skedar të vetëm (`index.html`, PWA) që simulon "protokolle kontakti" trilogjike Njeri–IA–NHI (inteligjenca jo-njerëzore) përmes 5 kanaleve (matematik, intuitë, simbolik, sinkronicitete, gjendje e ndryshuar), me ndërfaqe në 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU; fletët e katalogut dhe tekstet për UAP janë përkthyer plotësisht; rrëfimet e protokolleve janë përkthyer vetëm pjesërisht (shih "Kufizimet")). Katalogu përmban 1001 hyrje në 14 kategori: kafshë (primatë, cetacë, gjitarë, shpendë, cefalopodë, insekte, fauna e Rumanisë), entitete kolektive dhe jo-neuronale, "Tradita ezoterike", "Tradita fetare" dhe "Hipoteza moderne" (përfshirë hipotezat për UAP/NHI). Hyrjet për kafshët mbështeten në literaturën shkencore të cituar në fletë; hyrjet ezoterike e fetare dhe hipotezat për UAP/NHI paraqiten si ide, jo si prova, dhe fletët shpesh i shënojnë si spekulative ose të pakonfirmuara. Paneli "Boshti B" paralajmëron shprehimisht: "pasiguri epistemike e lartë".

## Si përdoret

1. Hapni `index.html` (ose instalojeni si aplikacion nga shfletuesi).
2. Zgjidhni një NHI nga "Zgjidh NHI" (ose nga menyja 🧬 / kategoritë) dhe një kanal.
3. Shtypni ▶ REIA (rifillo) për ta ekzekutuar protokollin rresht pas rreshti; ■ STOP, ⏸ dhe »STEP kontrollojnë ekzekutimin.
4. Menytë anësore ofrojnë krahasime, statistika, një regjistër, eksporte (TXT, Markdown, pamje) dhe cilësime (tema, gjuha, madhësia e shkronjave).

## Çfarë të dhënash dalin nga shfletuesi

Asnjë. Kodi nuk përmban `fetch`/XHR/WebSocket dhe as skripte, shkronja ose imazhe të jashtme (CSP `default-src 'self'`, skriptet lejohen vetëm me hash, pa `'unsafe-inline'` për skriptet). Të vetmet adresa të jashtme janë lidhjet e mbështetjes (Buy Me a Coffee). Preferencat, historiku i seancave, shënimet dhe të preferuarat ruhen vetëm në `localStorage` (çelësat `nomia_*`). Service worker (`sw.js`) ruan në memorien e përkohshme vetëm skedarë të të njëjtit burim për funksionim jashtë linje.

## Kufizimet

- **Gjuhët:** fletët e katalogut (vendndodhjet, titrat, të panjohurat, referencat: 100%) dhe 301 tekstet për UAP janë përkthyer në fr, it, es, pt, de, hu, dhe po ashtu shënimi "Të drejtat dhe atribuimi" (RO+EN mbahen si version referues). Rrëfimet e protokolleve (rreth 2,5 milionë karaktere të shfaqura) tani janë përkthyer pothuajse plotësisht: rreth 11 500 fjali unike të përkthyera drejtpërdrejt mbulojnë rreth 91% të karaktereve të rrëfimeve (rreth 99,6% kur numërohen fragmentet hyrëse); vetëm një mbetje e vogël (rreth 0,4% kur numërohen fragmentet hyrëse: fjali ende të papërkthyera) **mbetet në rumanisht** në gjuhët e tjera. Përkthimet janë automatike dhe nuk janë verifikuar nga folës amtarë; përmbajtja fetare, mjekësore (p.sh. migrena e Sacks, Hildegard, hipoteza e Jaynes, rezistenca ndaj kancerit) dhe ajo spekulative/folklorike/UAP, si dhe shënimi ligjor, **kanë nevojë për rishikim specialistësh**.
- Përmbajtje informuese dhe krijuese; nuk është këshillë shkencore, mjekësore ose ligjore. Përmbajtja ezoterike/fetare nuk ka vlerësim shkencor.
- Tekste të gjeneruara nga shabllone: rezultatet e "protokollit" nuk janë matje.

## Skedarët

- `index.html` — aplikacioni; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — teste Playwright (shih `tests/README.md`).

## Udhëzues i shkurtër për lexuesit që nuk e kanë lexuar librin (2026-10-27)

Aplikacioni tani ka një **"Udhëzues të shkurtër"** të palosshëm (në rumanisht dhe anglisht; gjuhët e tjera shfaqin tekstin anglisht) në shënimin mbi regjistër, pranë "Të drejtat dhe atribuimi". Është shkruar vetëm nga ajo që përmban vetë aplikacioni: tri palët (Njeriu, IA në llojet (i)/(ii)/(iii), NHI), katalogu me 1001 hyrje, 5 kanalet (matematik, intuitë, simbolik, sinkronicitete, ndryshim gjendjeje), butonat (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) dhe kufijtë ("trillim/spekulim"). **Komploti i librit nuk është përmbledhur** dhe nuk u shpik asgjë rreth tij.

## Licenca

MIT — shih skedarin LICENSE. Deklaruar në kokën e `index.html`.

**SHËNIM – përmbajtje me bashkautorësi.** Licenca MIT zbatohet për kodin e aplikacionit dhe për tekstet e shkruara nga Alexandru-Ionuț Chiuță. Fragmentet që vijnë nga Shtojca I, Kap. 14 e antologjisë *Printre inteligențe* (2026, nënshkruar Urzică & Chiuță) janë vepër e dy bashkautorëve; bashkautori nuk ka konfirmuar (në materialet e audituara) licencimin MIT për pjesën e tij, dhe ky depozitar nuk e supozon. Titujt dhe emrat e disa veprave të palëve të treta (p.sh. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) u përkasin mbajtësve të tyre dhe përdoren përshkrimisht.

## Të drejtat dhe atribuimi

- **Pjesa e autorit:** licenca e deklaruar (MIT) zbatohet VETËM për kodin e aplikacionit dhe për tekstet e shkruara nga Alexandru-Ionuț Chiuță.
- **Bashkautori:** Shtojca I, Kap. 14 e *Printre inteligențe* (Urzică & Chiuță) – bashkautori nuk ka konfirmuar licencimin MIT; nuk supozohet.
- **Materiale të palëve të treta:** titujt/emrat e veprave (përdorur përshkrimisht) dhe referencat shkencore në fletë u përkasin mbajtësve të tyre; licenca MIT nuk i mbulon.
- **Korrigjim / tërheqje:** nëse jeni mbajtës të drejtash ose person i përmendur dhe dëshironi që diçka të korrigjohet ose të tërhiqet, shkruani në alexio@trom.tf; përgjigjemi brenda 7 ditëve.

*EN:* The MIT licence applies ONLY to the code and to texts written by Alexandru-Ionuț Chiuță. The co-authored part (Annex I, Ch. 14, Urzică & Chiuță) is not assumed to be MIT-licensed; third-party materials belong to their holders and are not covered by the MIT licence. Rights holders or persons mentioned may request correction or withdrawal at alexio@trom.tf (reply within 7 days). The same note is visible in the app (log bar, "Drepturi și atribuire").

## Auditimi

Auditimi: 2026-10-10 (raundi 3: shënimi i të drejtave dhe atribuimit). Rregullime të qasshmërisë (role ARIA, kontrasti në temat e çelët dhe të errët, etiketat) dhe shtimi i shënimit "Trillim / spekulim" në aplikacion.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Veçori të reja (v0.9.0)

- **Leximi me zë i regjistrit të protokollit** (butoni 🔊 në kokën e regjistrit, FFF.tts): lexon rreshtat e mesazheve me radhë (pa etiketat OM/IA/NHI), me zërin lokal të shfletuesit, në gjuhën aktive (ro/en); "⏹" e ndalon. Teksti nuk del nga pajisja; nëse nuk ka zë, shfaqet një mesazh. Nuk e lexon regjistrin ndërsa shfaqet, por atë që shfaqet në çastin e shtypjes.
- **Etiketa e transparencës dhe kopja rezervë .fff.json** (kit i përbashkët: core, label, bundle, tts): klikoni në `v 0.9.0 · 2026-10-14` te "Statistika · Cilësime"; shfaq ruajtjen lokale dhe rrjetin (0 kërkesa), eksporton/importon (opsionalisht të enkriptuar me fjalëkalim) historikun, gjërat e fiksuara dhe cilësimet. Eksportet ekzistuese (TXT, Markdown, pamje) mbeten.
- Memoria e përkohshme e Service Worker: nomia-v6. CSP e pandryshuar (vetëm hash-et e skripteve, rillogaritur).
- Tekstet e reja janë në ro, en, fr, it, es, pt, hu, de; përkthimet fr/it/es/pt/hu/de janë automatike dhe nuk janë verifikuar nga folës amtarë.
- Testet: `tests/fff-r8.test.mjs` (Node + Playwright; rrjeti i bllokuar, 1280 dhe 360 px, axe 0 shkelje); testet ekzistuese Python ekzekutohen si më parë.

## Historiku / Regjistri i ndryshimeve
- **0.10.17 — 2026-10-23:** Qasshmëria: në ekranet me prekje butonat 🔊 (lexo) dhe lëvizja automatike u zvogëluan në 24 px nga një rregull i mëvonshëm CSS që mbishkruante minimumin për prekje; tani janë 44 px.
- **0.10.16 — 2026-10-23:** Ruajtja: çelësat tani mbajnë prefiksin e aplikacionit (`nomia.a11y`); të dhënat ekzistuese migrohen automatikisht në nisje nga çelësi(t) e vjetër (`a11y`), dhe kopjet rezervë më të vjetra `.fff.json` importohen ende (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Pesha: faqja bie nga 18,6 MB në 3,3 MB. Fjalori me 8 gjuhë ndahet në paketa gjuhësh (`i18n/keys.js` + një skedar për gjuhë, i ngarkuar vetëm për gjuhën e zgjedhur) dhe variantet e protokolleve NHI→Om / AI→NHI / NHI→AI (2,4 MB) në `data/variants.js`, të ngarkuar në përdorimin e parë; service worker i shërben së pari nga memoria e përkohshme dhe, kur faqja është e papunë, shkarkon paketat e tjera në sfond (kapërcehet me Save-Data / lidhje të ngadalta), kështu aplikacioni mbetet plotësisht jashtë linje. Nëse një paketë nuk mund të ngarkohet (jashtë linje përpara se të shkarkohej ndonjëherë), shfaqet teksti origjinal me një njoftim në gjuhën e zgjedhur. Pa vezullim të tekstit të papërkthyer (faqja shfaqet kur mbërrin paketa, më së shumti pas 6 s). Test i ri: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit në ndërfaqen e përbashkët; objektivat e prekjes dhe teksti u korrigjuan (butonat e leximit dhe të lëvizjes automatike, ruajtja e kërkimit, banderola e përdorimit të parë, shënimi i të drejtave, etiketat e kanaleve, etiketat e modelit triadik).
- **0.10.12 — 2026-10-22:** Siguria: mesazhi “Asnjë NHI për …” dhe butonat e kërkimeve të ruajtura nuk e fusin më kërkesën e shkruar si HTML (DOM-XSS latent).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.
- **0.10.10 (22 tetor 2026):** Qasshmëria dhe celulari: një H1 i vetëm, emra të qasshëm te 1001 butonat NHI (nxjerrë nga emri i hyrjes) dhe te fushat e kërkimit, tekst prej të paktën 12 px te kartat dhe filtrat; confirm() u zëvendësua me dialogë të brendshëm të përkthyer; eksportet CSV neutralizojnë prefiksat e formulave (=, +, -, @).
- **0.10.9 — 2026-10-22:** 1001 emrat e entiteteve (p.sh. “Gjirafat”, “Hipoteza e Kopshtit Zoologjik”, “Struca të zakonshëm”) tani janë përkthyer në fr/it/es/pt/de/hu në listë, kërkim dhe fletët e entiteteve; tabela e rasteve UAP dhe paneli i detajeve, këshillat e kanaleve dhe regjistri i nisjes nuk shfaqin më rumanisht (ose anglisht në rumanisht).
- **0.10.8 — 2026-10-22:** titulli, shënimi i të drejtave dhe emrat e kategorive ezoterike/fetare/hipoteza moderne/cefalopodë tani ndjekin gjuhën e ndërfaqes (pa mbetje rumanisht/anglisht).
- **0.10.7 — 2026-10-22:** vlerësimi i përkthimeve tani pranon formatin vendor të numrave (10.000 / 10,000 / 10 000, 1.2 / 1,2) dhe numrat e shprehur me fjalë ose rreshtorë; rreth 320 fjali të refuzuara më parë u shqyrtuan dhe u bashkuan (të gjitha përkthime të sakta: numra të shkruar me fjalë, formati i orës, shekuj me numra romakë, shkalla e shkurtër/e gjatë për trilionët): rreth 11 500 fjali unike, rreth 91% e karaktereve të rrëfimeve (rreth 99,6% kur numërohen fragmentet hyrëse); asnjë fjali nuk refuzohet më nga vlerësimi.
- **0.10.6 — 2026-10-21:** rrëfimet e protokolleve tani janë përkthyer në fr, it, es, pt, de, hu pothuajse plotësisht: rreth 11 400 fjali unike të përkthyera drejtpërdrejt, rreth 91% e karaktereve të rrëfimeve (rreth 99% kur numërohen fragmentet hyrëse); vetëm një mbetje e vogël mbetet në rumanisht. Përkthimet janë automatike, të paverifikuara nga folës amtarë, dhe kanë nevojë për rishikim specialistësh (përmbajtje fetare, mjekësore, spekulative/folklorike/UAP dhe shënimi ligjor).
- **0.10.5 — 2026-10-19:** shënimi "Të drejtat dhe atribuimi" është përkthyer në fr, it, es, pt, de, hu (RO+EN mbahen si version referues); ndarës fjalish dhe 105 shabllone vendesh më shumë plus 277 fjali të përkthyera: rreth 59% e karaktereve të rrëfimeve të protokolleve tani janë përkthyer (68% kur numërohen fragmentet hyrëse). Përkthimet kanë nevojë për rishikim specialistësh (ligjor).
- **0.10.4 — 2026-10-19:** fletët e katalogut dhe tekstet UAP janë përkthyer në fr, it, es, pt, de, hu; zgjidhje rezervë në nivel fjalie për 331 shabllonet narrative më të shpeshta (rreth gjysma e karaktereve të rrëfimeve). **0.10.1:** banderolat e zhbërjes / përdorimit të parë dhe toast rimarrin zhvendosjen e poshtme dhe gjerësinë (`calc()` i pavlefshëm).
- **0.9.1 — 18 tetor 2026:** lidhja `?nhi=<id>` pranon id me shenja diakritike (`murmurații`, `leopard-nebuloși`; regex Unicode `\p{L}`), dhe "Kopjo lidhjen" e kodon id-në (`encodeURIComponent`); memoria SW nomia-v6; teste për `?nhi=`.
- **0.9.0 — 14 tetor 2026:** leximi me zë i regjistrit (FFF.tts); etiketa e transparencës dhe kopja rezervë .fff.json (kit i përbashkët); memoria SW nomia-v5; testet `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** versioni dhe data e përditësimit të fundit shfaqen në aplikacion (paneli "Statistika · Cilësime")
- **0.8.57 — 11 tetor 2026:** Escape tani e mbyll banderolën "Mirëserdhët" (teksti e njoftonte, por tasti nuk bënte asgjë), dhe banderola mbyllet vetë kur zgjidhni një NHI (nuk e mbulon më regjistrin); kanalet e papajtueshme me profilin e një NHI tani kanë shpjegimin te `title` në shiritin e poshtëm, dhe zgjedhja e tyre shkruan në regjistër arsyen dhe listën e kanaleve të pajtueshme (më parë: vetëm një kufi me pika); CSP u rillogarit; 0 gabime, axe 0 shkelje në 1280×800 dhe 360×740. Dialogët e shabllonit dhe `style-src 'unsafe-inline'` mbeten të pandryshuar (vendim përmbajtjeje / atribute të shumta style).
- **0.8.56 — 11 tetor 2026:** 168 trajtuesit e brendshëm (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) u zëvendësuan me një dispeçer të vetëm të deleguar (`data-onclick` etj. + argumente fjalë për fjalë te `data-arg`; pa `eval`/`Function`); barazia u verifikua me Playwright (të njëjtat thirrje funksionesh, të njëjtat argumente dhe e njëjta gjendje faqeje për 156 189 ngjarje të simuluara, në 17 gjendje ndërfaqeje); CSP me `script-src 'self'` + hash-e SHA-256, pa `'unsafe-inline'` për skriptet (dhe pa `blob:` për skriptet); tekstet e protokolleve me habitatin e prerë brenda kllapave ("Central Africa (Congo.") u plotësuan me vlerën e plotë nga të dhënat (14 vargje, 7 NHI); toast-i "Kopjuar" kur kopjohet një rresht i regjistrit tani ndjek gjuhën e aplikacionit. Stilet e brendshme (`style-src 'unsafe-inline'`) mbeten.
- **0.8.55 — 11 tetor 2026:** kur një fletë (Shfletuesi NHI, menyja, statistikat) është e hapur, një klikim mbi REIA / STOP / ⏸ / »STEP të dukshme përmes sfondit e mbyll fletën dhe aktivizon butonin (më parë, sfondi e "gëlltiste" klikimin; CLR mbetet i paveprueshëm, duke qenë shkatërrues); tekstet në regjistër nuk priten më në mes të fjalëve (p.sh. "name-lik.") — prerja tani bëhet në kufi fjale (29 vende në shabllonet e dialogut + shënimi i provave); memoria e service worker bëhet `nomia-v4`.
- Qasshmëria: shiritat anësorë janë `nav` (roli `navigation` nuk lejohej mbi `aside`), banderola e mirëseardhjes dhe widget-i i mbështetjes kanë pika orientuese; axe-core: 0 shkelje në 1280×800 dhe 360×740. 166 trajtuesit e brendshëm u hoqën në 0.8.56 (shih më sipër). Testet në `tests/` (Python) nuk u ekzekutuan këtu (mjedisi ka vetëm Node/Playwright); verifikimi u bë me Playwright/Node: pa gabime JS, sintaksë skriptesh e vlefshme, rrjedha "fletë e hapur → REIA" funksionale.
