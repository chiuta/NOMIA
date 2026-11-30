# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 1.1.4 · **Zadnje ažuriranje:** 22. studenoga 2026. (2026-11-22)

**Status:** stabilna; fikcija/spekulacija, prateća aplikacija antologije · **Izvan mreže:** potpuno nakon prvog učitavanja (jezični paketi i podaci protokola učitavaju se na zahtjev s istog izvora, a servisni radnik ih sprema u predmemoriju; nema vanjskih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — snimka zaslona](screenshot.en.png)

**Fikcija / spekulacija.** Konceptualna aplikacija, prateća antologiji *Printre inteligențe* (2026). Protokoli, ocjene i „sesije“ su narativni i konceptualni modeli, a ne provjerene činjenice.

## Što je to

NOMIA je aplikacija u jednoj datoteci (`index.html`, PWA) koja simulira trilogijske „protokole kontakta“ Čovjek–UI–NHI (nehumane inteligencije, non-human intelligences) kroz 5 kanala (matematički, intuicija, simbolički, sinkroniciteti, promijenjeno stanje), sa sučeljem na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU; kartice kataloga i tekstovi o NLO-ima (UAP) potpuno su prevedeni; narativi protokola prevedeni su samo djelomično (vidi „Ograničenja“)). Katalog sadrži 1001 unos u 14 kategorija: životinje (primati, kitovi, sisavci, ptice, glavonošci, kukci, fauna Rumunjske), kolektivni i neneuronski entiteti, „Ezoterijske tradicije“, „Religijske tradicije“ i „Moderne hipoteze“ (uključujući hipoteze o UAP/NHI). Unosi o životinjama temelje se na znanstvenoj literaturi navedenoj u karticama; ezoterijski i religijski unosi te hipoteze o UAP/NHI predstavljeni su kao ideje, a ne kao dokazi, a kartice ih često označavaju kao spekulativne ili nepotvrđene. Ploča „Os B“ izričito upozorava: „visoka epistemička neizvjesnost“.

## Kako se koristi

1. Otvorite `index.html` (ili ga instalirajte kao aplikaciju iz preglednika).
2. Odaberite NHI u „Odaberi NHI“ (ili iz izbornika 🧬 / kategorija) i kanal.
3. Pritisnite ▶ REIA (nastavi) za izvođenje protokola redak po redak; ■ STOP, ⏸ i »STEP upravljaju izvođenjem.
4. Izbornici bočnih traka nude usporedbe, statistiku, dnevnik, izvoze (TXT, Markdown, snimke) i postavke (tema, jezik, veličina fonta).

## Koji podaci napuštaju preglednik

Nikakvi. Kod ne sadrži `fetch`/XHR/WebSocket niti vanjske skripte, fontove ili slike (CSP `default-src 'self'`, skripte dopuštene samo po hashu, bez `'unsafe-inline'` za skripte). Jedine vanjske adrese su poveznice za podršku (Buy Me a Coffee). Postavke, povijest sesija, bilješke i favoriti čuvaju se samo u `localStorage` (ključevi `nomia_*`). Servisni radnik (`sw.js`) sprema u predmemoriju samo datoteke s istog izvora za rad izvan mreže.

## Ograničenja

- **Jezici:** kartice kataloga (lokacije, opisi, nepoznanice, reference: 100%) i 301 UAP tekst prevedeni su na fr, it, es, pt, de, hu, kao i napomena „Prava i atribucija“ (RO+EN ostaju kao referentna verzija). Narativi protokola (oko 2,5 milijuna prikazanih znakova) sada su prevedeni gotovo u potpunosti: oko 11 500 jedinstvenih izravno prevedenih rečenica pokriva oko 91% znakova narativa (oko 99,6% računajući početne fragmente); samo mali ostatak (oko 0,4% računajući početne fragmente: rečenice koje još nisu prevedene) **ostaje na rumunjskom** u ostalim jezicima. Prijevodi su automatski i nisu provjereni od izvornih govornika; religijski, medicinski (npr. Sacksova migrena, Hildegarda, Jaynesova hipoteza, otpornost na rak) i spekulativni/folklorni/UAP sadržaj, kao i pravna napomena, **trebaju stručnu provjeru**.
- Informativni i kreativni sadržaj; nije znanstveni, medicinski ni pravni savjet. Ezoterijski/religijski sadržaj nema znanstvenu potvrdu.
- Tekstovi generirani iz predložaka: rezultati „protokola“ nisu mjerenja.

## Datoteke

- `index.html` — aplikacija; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — Playwright testovi (vidi `tests/README.md`).

## Kratki vodič za čitatelje koji nisu pročitali knjigu (2026-10-27)

Aplikacija sada ima sklopivi **„Kratki vodič“** (na rumunjskom i engleskom; ostali jezici prikazuju engleski tekst) u napomeni iznad dnevnika, uz „Prava i atribucija“. Napisan je samo na temelju onoga što sama aplikacija sadrži: tri strane (Čovjek, UI u tipovima (i)/(ii)/(iii), NHI), katalog od 1001 unosa, 5 kanala (matematički, intuicija, simbolički, sinkroniciteti, promjena stanja), gumbi (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) i granice („fikcija/spekulacija“). **Radnja knjige nije sažeta** i ništa o njoj nije izmišljeno.

## Licenca

MIT — vidi datoteku LICENSE. Navedena je u zaglavlju datoteke `index.html`.

**NAPOMENA – sadržaj u koautorstvu.** Licenca MIT odnosi se na kod aplikacije i na tekstove koje je napisao Alexandru-Ionuț Chiuță. Fragmenti koji potječu iz Priloga I, pogl. 14 antologije *Printre inteligențe* (2026, potpisano Urzică & Chiuță) djelo su dvaju koautora; koautor nije potvrdio (u pregledanim materijalima) licenciranje svog dijela pod MIT-om, a ovaj repozitorij to ne pretpostavlja. Naslovi i imena nekih tuđih djela (npr. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) pripadaju njihovim nositeljima prava i koriste se opisno.

## Prava i atribucija

- **Autorov dio:** navedena licenca (MIT) odnosi se SAMO na kod aplikacije i na tekstove koje je napisao Alexandru-Ionuț Chiuță.
- **Koautor:** Prilog I, pogl. 14 knjige *Printre inteligențe* (Urzică & Chiuță) – koautor nije potvrdio licenciranje pod MIT-om; ono se ne pretpostavlja.
- **Materijali trećih strana:** naslovi/imena djela (koja se koriste opisno) i znanstvene reference u karticama pripadaju njihovim nositeljima prava; licenca MIT ih ne obuhvaća.
- **Ispravak / povlačenje:** ako ste nositelj prava ili spomenuta osoba i želite da se nešto ispravi ili povuče, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

*EN:* Licenca MIT odnosi se SAMO na kod i na tekstove koje je napisao Alexandru-Ionuț Chiuță. Ne pretpostavlja se da je dio u koautorstvu (Prilog I, pogl. 14, Urzică & Chiuță) licenciran pod MIT-om; materijali trećih strana pripadaju njihovim nositeljima prava i licenca MIT ih ne obuhvaća. Nositelji prava ili spomenute osobe mogu zatražiti ispravak ili povlačenje na alexio@trom.tf (odgovor u roku od 7 dana). Ista napomena vidljiva je u aplikaciji (traka dnevnika, „Drepturi și atribuire“).

## Revizija

Revizija: 2026-10-10 (3. krug: napomena o pravima i atribuciji). Ispravci pristupačnosti (ARIA uloge, kontrast u svijetloj i tamnoj temi, oznake) i dodavanje napomene „Fikcija / spekulacija“ u aplikaciju.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Nove značajke (v0.9.0)

- **Glasno čitanje dnevnika protokola** (gumb 🔊 u zaglavlju dnevnika, FFF.tts): čita retke poruka redom (bez oznaka OM/IA/NHI), lokalnim glasom preglednika, na aktivnom jeziku (ro/en); „⏹“ zaustavlja čitanje. Tekst ne napušta uređaj; ako nema glasa, pojavljuje se poruka. Ne čita dnevnik kako se pojavljuje, nego ono što je prikazano u trenutku pritiska.
- **Oznaka transparentnosti i sigurnosna kopija .fff.json** (zajednički komplet: core, label, bundle, tts): kliknite na `v 0.9.0 · 2026-10-14` u „Statistika · Postavke“; prikazuje lokalnu pohranu i mrežu (0 zahtjeva), izvozi/uvozi (po želji šifrirano lozinkom) povijest, prikvačene stavke i postavke. Postojeći izvozi (TXT, Markdown, snimka) ostaju.
- Predmemorija Service Workera: nomia-v6. CSP nepromijenjen (samo hashevi skripti, ponovno izračunati).
- Novi tekstovi su na ro, en, fr, it, es, pt, hu, de; prijevodi fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika.
- Testovi: `tests/fff-r8.test.mjs` (Node + Playwright; mreža blokirana, 1280 i 360 px, axe 0 kršenja); postojeći Python testovi rade kao i prije.

## Povijest / Dnevnik promjena
- **0.10.17 — 2026-10-23:** Pristupačnost: na zaslonima osjetljivima na dodir gumbi 🔊 (čitanje) i automatsko pomicanje smanjeni su na 24 px kasnijim CSS pravilom koje je nadjačavalo minimum za dodir; sada su 44 px.
- **0.10.16 — 2026-10-23:** Pohrana: ključevi sada nose prefiks aplikacije (`nomia.a11y`); postojeći podaci automatski se migriraju pri pokretanju sa starih ključeva (`a11y`), a starije sigurnosne kopije `.fff.json` i dalje se uvoze (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Težina: stranica se smanjuje s 18,6 MB na 3,3 MB. Rječnik na 8 jezika podijeljen je na jezične pakete (`i18n/keys.js` + jedna datoteka po jeziku, učitava se samo za odabrani jezik), a varijante protokola NHI→Om / AI→NHI / NHI→AI (2,4 MB) u `data/variants.js`, koji se učitava pri prvom korištenju; servisni radnik ih poslužuje prvo iz predmemorije i, kad je stranica u mirovanju, preuzima ostale pakete u pozadini (preskače se uz Save-Data / spore veze), tako da aplikacija ostaje potpuno izvan mreže. Ako se paket ne može učitati (izvan mreže prije nego što je ikad preuzet), prikazuje se izvorni tekst s obavijesti na odabranom jeziku. Nema bljeskanja neprevedenog teksta (stranica se otkriva kad paket stigne, najkasnije nakon 6 s). Novi test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: površine za dodir i minimalna veličina teksta u zajedničkom sučelju; ispravljene površine za dodir i tekst (gumbi za čitanje i automatsko pomicanje, spremanje pretrage, natpis prvog korištenja, napomena o pravima, oznake kanala, oznake trijadnog modela).
- **0.10.12 — 2026-10-22:** Sigurnost: poruka „Nema NHI za …“ i gumbi spremljenih pretraga više ne umeću utipkani upit kao HTML (latentni DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga.
- **0.10.10 (22. listopada 2026.):** Pristupačnost i mobilni uređaji: jedan H1, pristupačni nazivi na 1001 NHI gumbu (izvedeni iz naziva unosa) i na poljima za pretragu, tekst od najmanje 12 px na karticama i filtrima; confirm() zamijenjen prevedenim ugrađenim dijalozima; CSV izvozi neutraliziraju prefikse formula (=, +, -, @).
- **0.10.9 — 2026-10-22:** nazivi 1001 entiteta (npr. „Žirafe“, „Hipoteza zoološkog vrta“, „Obične nojeve“) sada su prevedeni na fr/it/es/pt/de/hu u popisu, pretrazi i karticama entiteta; tablica UAP slučajeva i ploča s detaljima, opisi kanala i početni dnevnik više ne prikazuju rumunjski (ni engleski u rumunjskom).
- **0.10.8 — 2026-10-22:** naslov, napomena o pravima i nazivi kategorija ezoterija/religija/moderne hipoteze/glavonošci sada prate jezik sučelja (nema više rumunjskih/engleskih ostataka).
- **0.10.7 — 2026-10-22:** provjera prijevoda sada prihvaća lokalni format brojeva (10.000 / 10,000 / 10 000, 1.2 / 1,2) i brojeve ispisane riječima ili redne brojeve; pregledano je i spojeno oko 320 ranije odbijenih rečenica (svi su ispravni prijevodi: brojevi riječima, format sata, stoljeća rimskim brojkama, kratka/duga ljestvica za bilijune): oko 11 500 jedinstvenih rečenica, oko 91% znakova narativa (oko 99,6% računajući početne fragmente); nijedna rečenica više nije odbijena provjerom.
- **0.10.6 — 2026-10-21:** narativi protokola sada su prevedeni na fr, it, es, pt, de, hu gotovo u potpunosti: oko 11 400 jedinstvenih izravno prevedenih rečenica, oko 91% znakova narativa (oko 99% računajući početne fragmente); samo mali ostatak ostaje na rumunjskom. Prijevodi su automatski, nisu provjereni od izvornih govornika i trebaju stručnu provjeru (religijski, medicinski, spekulativni/folklorni/UAP sadržaj i pravna napomena).
- **0.10.5 — 2026-10-19:** napomena „Prava i atribucija“ prevedena je na fr, it, es, pt, de, hu (RO+EN ostaju kao referentna verzija); razdjelnik rečenica i još 105 predložaka slotova plus 277 prevedenih rečenica: sada je prevedeno oko 59% znakova narativa protokola (68% računajući početne fragmente). Prijevodi trebaju stručnu (pravnu) provjeru.
- **0.10.4 — 2026-10-19:** kartice kataloga i UAP tekstovi prevedeni su na fr, it, es, pt, de, hu; zamjensko rješenje na razini rečenice za 331 najčešći predložak narativa (oko polovice znakova narativa). **0.10.1:** natpisi za poništavanje / prvo korištenje i toast ponovno dobivaju donji razmak i širinu (nevaljan `calc()`).
- **0.9.1 — 18. listopada 2026.:** poveznica `?nhi=<id>` prihvaća identifikatore s dijakriticima (`murmurații`, `leopard-nebuloși`; Unicode regularni izraz `\p{L}`), a „Kopiraj poveznicu“ kodira identifikator (`encodeURIComponent`); SW predmemorija nomia-v6; testovi za `?nhi=`.
- **0.9.0 — 14. listopada 2026.:** glasno čitanje dnevnika (FFF.tts); oznaka transparentnosti i sigurnosna kopija .fff.json (zajednički komplet); SW predmemorija nomia-v5; testovi `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (ploča „Statistika · Postavke“)
- **0.8.57 — 11. listopada 2026.:** Escape sada zatvara natpis „Dobrodošli“ (tekst ga je najavljivao, ali tipka nije radila ništa), a natpis se zatvara sam kad odaberete NHI (više ne prekriva dnevnik); kanali nespojivi s profilom NHI-ja sada imaju objašnjenje u `title` na donjoj traci, a njihov odabir u dnevnik upisuje razlog i popis kompatibilnih kanala (prije: samo točkasti obrub); CSP ponovno izračunat; 0 pogrešaka, axe 0 kršenja pri 1280×800 i 360×740. Dijalozi predložaka i `style-src 'unsafe-inline'` ostaju nepromijenjeni (odluka o sadržaju / brojni atributi style).
- **0.8.56 — 11. listopada 2026.:** 168 ugrađenih rukovatelja (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) zamijenjeno je jednim delegiranim dispečerom (`data-onclick` itd. + doslovni argumenti u `data-arg`; bez `eval`/`Function`); paritet je provjeren pomoću Playwrighta (isti pozivi funkcija, isti argumenti i isto stanje stranice za 156 189 simuliranih događaja, u 17 stanja sučelja); CSP sa `script-src 'self'` + SHA-256 hashevi, bez `'unsafe-inline'` za skripte (i bez `blob:` za skripte); tekstovi protokola sa staništem odrezanim unutar zagrada („Central Africa (Congo.“) dopunjeni su punom vrijednošću iz podataka (14 nizova, 7 NHI-ja); toast „Kopirano“ pri kopiranju retka dnevnika sada prati jezik aplikacije. Ugrađeni stilovi (`style-src 'unsafe-inline'`) ostaju.
- **0.8.55 — 11. listopada 2026.:** dok je ploča (preglednik NHI-ja, izbornik, statistika) otvorena, klik na REIA / STOP / ⏸ / »STEP vidljive kroz pozadinu zatvara ploču i pokreće gumb (prije je pozadina „gutala“ klik; CLR ostaje bez radnje, jer je destruktivan); tekstovi u dnevniku više se ne režu usred riječi (npr. „name-lik.“) — rezanje se sada radi na granici riječi (29 mjesta u predlošcima dijaloga + napomena o dokazima); predmemorija servisnog radnika postaje `nomia-v4`.
- Pristupačnost: bočne trake su `nav` (uloga `navigation` nije bila dopuštena na `aside`), natpis dobrodošlice i widget podrške imaju orijentire (landmarks); axe-core: 0 kršenja pri 1280×800 i 360×740. 166 ugrađenih rukovatelja uklonjeno je u 0.8.56 (vidi gore). Testovi u `tests/` (Python) nisu ovdje pokretani (okruženje ima samo Node/Playwright); provjera je obavljena pomoću Playwright/Node: nema JS pogrešaka, sintaksa skripti je valjana, tijek „otvori ploču → REIA“ je funkcionalan.
