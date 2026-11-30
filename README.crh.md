# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 1.1.4 · **Soñki yañartma:** 2026 senesi noyabrniñ 22-si

**Vaziyet:** sabit; hayal/spekülâtsiya, antologiyanıñ hemrah ilovesi · **Oflayn:** ilk yüklengennen soñ tam (til paketleri ve protokol malümatı talap üzerine aynı menbadan yüklenir ve service worker tarafından keşke saqlanır; tış talaplar yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — ekran körünişi](screenshot.en.png)

**Hayal / spekülâtsiya.** *Printre inteligențe* (2026) antologiyasınıñ hemrah ilovesi, kontseptual bir ilove. Protokollar, balllar ve "seanslar" rivayeviy ve kontseptual modellerdir, tasdıqlanğan faktlar degil.

## Bu nedir

NOMIA — 5 kanal (matematik, sezgi, simvolik, sinhronlıqlar, deñişken hal) üzerinden üçlü Insan–YZ–NHI (insan olmağan aqıllar) "temas protokollerini" simüle etken bir fayllı ilovedir (`index.html`, PWA); interfeysi 8 tilde (RO, EN, FR, IT, ES, PT, DE, HU; katalog kartochkaları ve UAP metinleri tamamen tercime etilgen; protokol rivayeleri sadece qısmen tercime etilgen ("Cheklemeler" bölümine baqıñız)). Katalogta 14 kategoriyada 1001 yazı bar: hayvanlar (primatlar, cetaceanlar, emizgenler, quşlar, baş ayaqlılar, böcekler, Romaniya faunası), kollektiv ve nöronsız mevcutlar, "Ezoterik an'aneler", "Diniy an'aneler" ve "Zemaneviy gipotezler" (UAP/NHI aqqında gipotezler de dahil). Hayvanlar aqqındaki yazılar kartochkalarda keltirilgen ilmiy edebiyatqa dayanır; ezoterik ve diniy yazılar ile UAP/NHI gipotezleri delil olaraq degil, fikir olaraq berilir ve kartochkalar olarnı çoq vaqıt spekülâtiv yaki tasdıqlanmağan dep işaretler. "B ögüzi" paneli açıq-aşikâr tenbih eter: "yüksek epistemik belgisizlik".

## Nasıl qullanılır

1. `index.html` faylını açıñız (yaki brauzerden ilove olaraq quruñız).
2. "Choose NHI" bölümünden (yaki 🧬 menyusından / kategoriyalardan) bir NHI ve bir kanal saylañız.
3. Protokolni satır-satır çalıştırmaq içün ▶ REIA (devam) tuşuna basıñız; ■ STOP, ⏸ ve »STEP çalışmanı idare eter.
4. Yan paneldeki menyular muqayeseler, statistika, jurnal, eksportlar (TXT, Markdown, anlıq körünişler) ve sazlamalar (tema, til, yazı ölçüsi) teklif eter.

## Brauzerden qaysı malümat çıqa

Eç biri. Kodta `fetch`/XHR/WebSocket yoq, tış skriptler, şriftler yaki suretler de yoq (CSP `default-src 'self'`, skriptlerge sadece hash ile izin berilir, skriptler içün `'unsafe-inline'` yoq). Yegane tış adresler destek bağlantılarıdır (Buy Me a Coffee). Tercihler, seans tarihı, notlar ve sevgililer sadece `localStorage` içinde saqlanır (`nomia_*` açarları). Service worker (`sw.js`) oflayn işlemek içün sadece aynı menbadaki fayllarnı keşke saqlar.

## Cheklemeler

- **Tiller:** katalog kartochkaları (yerler, yazılar, nemalüm olğanlar, menbalar: 100%) ve 301 UAP metni fr, it, es, pt, de, hu tillerine tercime etilgen, "Aqlar ve atıf" notası da şöyle (RO+EN esas versiya olaraq saqlanğan). Protokol rivayeleri (körsetilgen taxminen 2,5 milyon işaret) şimdi deyerli derecede tam tercime etilgen: doğrudan tercime etilgen taxminen 11 500 yağana cümle rivaye işaretlerniñ taxminen 91%-ini qaplar (başlanğıç parçalarnı sayğanda taxminen 99,6%); sadece kiçik bir qalıq (başlanğıç parçalarnı sayğanda taxminen 0,4%: tercime etilmegen cümleler) diger tillerde **romen tilinde qala**. Tercimeler avtomatik olıp, ana tili sahipleri tarafından tekşerilmegen; diniy, tibbiy (meselâ Sacks migreni, Hildegard, Jaynes gipotezi, rak keselligine qarşı davam) ve spekülâtiv/folklor/UAP mundericesi, aynı zamanda ögiyet notası **mutahassıs tekşermesini talap eter**.
- Malümat ve yaratıcılıq mundericesi; ilmiy, tibbiy yaki ögiyet maslahatı degil. Ezoterik/diniy munderice ilmiy tasdıqqa saip degil.
- Şablonlardan yaratılğan metinler: "protokol" neticeleri ölçüler degil.

## Fayllar

- `index.html` — ilove; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — Playwright testleri (`tests/README.md` bağlantısına baqıñız).

## Kitapnı oqumağan oquvcılar içün qısqa rehber (2026-10-27)

İlovede şimdi jurnal üstündeki notada, "Aqlar ve atıf" yanında, büklenebilir **"Qısqa rehber"** bar (romen ve ingliz tillerinde; diger tiller ingliz metnini köstere). O sadece ilovenıñ öz içindekilerden yazılğan: üç taraf (Insan, (i)/(ii)/(iii) türlerinde YZ, NHI), 1001 yazılı katalog, 5 kanal (matematik, sezgi, simvolik, sinhronlıqlar, hal deñişmesi), tuşlar (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) ve çekler ("hayal/spekülâtsiya"). **Kitapnıñ süjeti qısqartılmadı** ve onıñ aqqında eç nerse oylap çıqarılmadı.

## Litsenziya

MIT — LICENSE faylına baqıñız. `index.html` başlığında bildirilgen.

**ESKERTME – şerik müellifli munderice.** MIT litsenziyası ilove koduna ve Alexandru-Ionuț Chiuță tarafından yazılğan metinlerge tatbiq etilir. *Printre inteligențe* (2026, Urzică & Chiuță imzalı) antologiyasınıñ I Ilâvesi, 14-ci babından alınğan parçalar eki şerik müellifniñ eseridir; şerik müellif (tekşerilgen materiallarda) öz payı içün MIT litsenziyalanuvını tasdıqlamağan ve bu repozitoriy onı farz etmez. Bazı üçünci taraf eserlerniñ (meselâ *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) adları saiplerine ait ve tasvir olaraq qullanılğan.

## Aqlar ve atıf

- **Müellifniñ payı:** bildirilgen litsenziya (MIT) SADECE ilove koduna ve Alexandru-Ionuț Chiuță tarafından yazılğan metinlerge tatbiq etilir.
- **Şerik müellif:** *Printre inteligențe* I Ilâvesi, 14-ci bap (Urzică & Chiuță) – şerik müellif MIT litsenziyalanuvını tasdıqlamağan; farz etilmey.
- **Üçünci taraf materialları:** eserlerniñ adları (tasvir olaraq qullanılğan) ve kartochkalardaki ilmiy menbalar saiplerine aittir; MIT litsenziyası olarnı qaplamay.
- **Tüzetüv / çekip alma:** eger siz aq saibi yaki zikir etilgen şahıs olsañız ve bir şeyniñ tüzetilmesini yaki çekip alınmasını istesañiz, alexio@trom.tf adresine yazıñız; biz 7 kün içinde cevap bereriz.

*EN:* MIT litsenziyası SADECE koda ve Alexandru-Ionuț Chiuță tarafından yazılğan metinlerge tatbiq etilir. Şerik müellifli qısım (I Ilâve, 14-ci bap, Urzică & Chiuță) MIT litsenziyalı dep farz etilmey; üçünci taraf materialları saiplerine ait ve MIT litsenziyası ile qaplanmağan. Aq saipleri yaki zikir etilgen şahıslar alexio@trom.tf adresinden tüzetüv yaki çekip alma talap ete bilirler (7 kün içinde cevap). Aynı nota ilovede de körüne (jurnal çubuğı, "Drepturi și atribuire").

## Audit

Audit: 2026-10-10 (3-cü devir: aqlar ve atıf notası). Irişilebilirlik tüzetmeleri (ARIA rolleri, açıq ve qaranğı temalarda qontrast, etiketler) ve ilovege "Hayal / spekülâtsiya" notasınıñ qoşulması.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf.

## Yañı imkânlar (v0.9.0)

- **Protokol jurnalını yüksek sesle oqumaq** (jurnal başlığındaki 🔊 tuşı, FFF.tts): ileti satırlarını sıra ile (OM/IA/NHI etiketlerisiz), brauzerniñ yerli sesi ile, faal tilde (ro/en) oqur; "⏹" toqtatır. Metin cihazdan çıqmay; ses olmasa, bir ileti peyda ola. Jurnalnı peyda olğanı sayın degil, tuşqa basılğan anda körsetilgenini oqur.
- **Açıqlıq etiketi ve .fff.json yedek nushası** (umumiy toplam: core, label, bundle, tts): "Statistics · Settings" ichindeki `v 0.9.0 · 2026-10-14` üstüne çertiñiz; yerli saqlamanı ve tarmaqnı (0 talap) köstere, tarihnı, tikilgenlerni ve sazlamalarnı eksport/import eter (istege köre parol ile şifrelengen). Bar olğan eksportlar (TXT, Markdown, anlıq körüniş) qalalar.
- Service Worker keşi: nomia-v6. CSP deñişmedi (sadece skript hashleri, yañıdan esaplandı).
- Yañı metinler ro, en, fr, it, es, pt, hu, de tillerindedir; fr/it/es/pt/hu/de tercimeleri avtomatik ve ana tili sahipleri tarafından tekşerilmegen.
- Testler: `tests/fff-r8.test.mjs` (Node + Playwright; tarmaq bloklanğan, 1280 ve 360 px, axe 0 bozuv); bar olğan Python testleri evelkisi kibi çalışa.

## Tarih / Deñişiklikler jurnalı
- **0.10.17 — 2026-10-23:** Irişilebilirlik: tuşqa dokunuv ekranlarında 🔊 (oqu) ve avtomatik sürüştirme tuşları dokunuv asgariyesini keçersiz qılğan soñraki bir CSS qaidesi ile 24 px-ge kiçilmekte edi; şimdi 44 px.
- **0.10.16 — 2026-10-23:** Saqlama: açarlar şimdi ilove prefiksini taşır (`nomia.a11y`); bar olğan malümat başlanğıçta eski açar(lar)dan (`a11y`) avtomatik köçürilir ve eski `.fff.json` yedek nushaları evelkisi kibi import etile (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Ağırlıq: sahife 18,6 MB-dan 3,3 MB-ğa tüşe. 8 tilli luğat til paketlerine (`i18n/keys.js` + her til içün bir fayl, sadece saylanğan til içün yüklene) ve NHI→Om / AI→NHI / NHI→AI protokol variantları (2,4 MB) birinci qullanuvda yüklenüvçi `data/variants.js` faylına bölündi; service worker olarnı evel-keş prensipi ile berir ve sahife boş qalğanda diger paketlerni fonda yükler (Save-Data / yavaş bağlantılarda atlana), şöyle ilove tamamen oflayn qala. Eger paket yüklenmese (hiç yüklenmegen alda oflayn), asıl metin saylanğan tilde bir hâber ile kösterile. Tercime etilmegen metinniñ yalmanması yoq (sahife paket kelgende, eñ keç 6 san. soñra açıla). Yañı test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: umumiy interfeysde dokunuv nişanları ve asgariy metin ölçüsi; dokunuv nişanları ve metin tüzetildi (oqu ve avtomatik sürüştirme tuşları, izlevni saqla, ilk qullanuv başlığı, aqlar notası, kanal etiketleri, üçlü model etiketleri).
- **0.10.12 — 2026-10-22:** Emniyet: "No NHI for …" iletisi ve saqlanğan izlev tuşları artıq yazılğan sorğunı HTML olaraq qoşmay (gizli DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 600 000 tekrar, clickjacking-ge qarşı qorçalav.
- **0.10.10 (2026 senesi oktyabrniñ 22-si):** Irişilebilirlik ve mobil: bir H1, 1001 NHI tuşında (yazı adından alınğan) ve izlev saalarında irişilebilir adlar, kartochkalarda ve süzgeçlerde eñ az 12 px metin; confirm() yerine tercime etilgen satır-içi diyaloglar; CSV eksportları formula prefikslerini (=, +, -, @) zararsızlaştıra.
- **0.10.9 — 2026-10-22:** 1001 mevcut adı (meselâ "Giraffes", "The Zoo Hypothesis", "Common Ostriches") şimdi tizimde, izlevde ve mevcut kartochkalarında fr/it/es/pt/de/hu tillerine tercime etilgen; UAP vaqıa cedveli ve tafsilât paneli, kanal ipuçları ve başlanğıç jurnalı artıq romen tilini (yaki romen interfeysinde ingliz tilini) köstermey.
- **0.10.8 — 2026-10-22:** sernâme, aqlar notası ve ezoterik/diniy/zemaneviy gipotezler/bayaq ayaqlılar kategoriya adları şimdi interfeys tilini ketiş eter (artıq romen/ingliz qalıqları yoq).
- **0.10.7 — 2026-10-22:** tercime tasdıqlavı şimdi yerli sayı formatını (10.000 / 10,000 / 10 000, 1.2 / 1,2) ve söz yaki sıra sayı olaraq yazılğan sayılarnı qabul eter; evel red etilgen taxminen 320 cümle közden keçirilip birleştirildi (barısı doğru tercimelerdir: yazı ile sayılar, saat formatı, rim rakamlı asırlar, trillionlar içün qısqa/uzun şkala): taxminen 11 500 yağana cümle, rivaye işaretlerniñ taxminen 91%-i (başlanğıç parçalarnı sayğanda taxminen 99,6%); tasdıqlav artıq eç bir cümleni red etmey.
- **0.10.6 — 2026-10-21:** protokol rivayeleri şimdi fr, it, es, pt, de, hu tillerine deyerli derecede tam tercime etilgen: doğrudan tercime etilgen taxminen 11 400 yağana cümle, rivaye işaretlerniñ taxminen 91%-i (başlanğıç parçalarnı sayğanda taxminen 99%); sadece kiçik bir qalıq romen tilinde qala. Tercimeler avtomatik, ana tili sahipleri tarafından tekşerilmegen ve mutahassıs tekşermesini talap eter (diniy, tibbiy, spekülâtiv/folklor/UAP mundericesi ve ögiyet notası).
- **0.10.5 — 2026-10-19:** "Aqlar ve atıf" notası fr, it, es, pt, de, hu tillerine tercime etildi (RO+EN esas versiya olaraq saqlandı); cümle bölgüci ve 105 daa slot şablonı, ilâve olaraq 277 tercime etilgen cümle: protokol rivaye işaretlerniñ taxminen 59%-i şimdi tercime etilgen (başlanğıç parçalarnı sayğanda 68%). Tercimeler mutahassıs (ögiyet) tekşermesini talap eter.
- **0.10.4 — 2026-10-19:** katalog kartochkaları ve UAP metinleri fr, it, es, pt, de, hu tillerine tercime etildi; eñ çoq raslanğan 331 rivaye şablonı içün cümle seviyesinde ihtiyat (rivaye işaretlerniñ taxminen yarısı). **0.10.1:** keri al / ilk qullanuv başlıqları ve toast, tübündeki aralıq ve enini keri ala (keçersiz `calc()`).
- **0.9.1 — 2026 senesi oktyabrniñ 18-i:** `?nhi=<id>` bağlantısı diakritikli kimlikni qabul eter (`murmurații`, `leopard-nebuloși`; Unicode muntazam ifadesi `\p{L}`) ve "Bağlantını köçür" kimlikni kodlar (`encodeURIComponent`); SW keşi nomia-v6; `?nhi=` içün testler.
- **0.9.0 — 2026 senesi oktyabrniñ 14-i:** jurnalnı yüksek sesle oqumaq (FFF.tts); açıqlıq etiketi ve .fff.json yedek nushası (umumiy toplam); SW keşi nomia-v5; `tests/fff-r8.test.mjs` testleri.

- **0.8.58 — 2026-10-12:** versiya ve soñki yañartma tarihı ilovede kösterile ("Statistics · Settings" paneli)
- **0.8.57 — 2026 senesi oktyabrniñ 11-i:** Escape şimdi "Welcome" başlığını yapa (metin onı bildirgen edi, amma tuş eç nerse yapmay edi) ve başlıq NHI saylağanıñızda öz-özünden yabıla (artıq jurnalnı yapmay); bir NHI profiline kelişmegen kanallarnıñ tübündeki çubuqta şimdi `title` içinde añlatması bar ve olarnı saylav sebebini ve kelişken kanallar tizimini jurnalğa yaza (evel: sadece noqtalı bir çerçive); CSP yañıdan esaplandı; 0 hata, axe 1280×800 ve 360×740-ta 0 bozuv. Şablon diyalogları ve `style-src 'unsafe-inline'` deñişmeden qala (munderice qararı / çoq sayıda style nişanı).
- **0.8.56 — 2026 senesi oktyabrniñ 11-i:** 168 satır-içi işleyici (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) bir delegat dispetçer ile (`data-onclick` ve ilh. + `data-arg` içinde sabit argumentler; `eval`/`Function` yoq) almaştırıldı; tenglik Playwright ile tekşerildi (17 interfeys halinde 156 189 simüle etilgen vaqıa içün aynı funktsiya çağırışları, aynı argumentler ve aynı sahife hali); `script-src 'self'` + SHA-256 hashlerı ile CSP, skriptler içün `'unsafe-inline'` yoq (ve skriptler içün `blob:` da yoq); yaşav yeri parantezler içinde kesilgen protokol metinleri ("Central Africa (Congo.") malümattaki tam deger ile tamamlandı (14 satır, 7 NHI); jurnal satırını köçirgende "Copied" toastı şimdi ilovenıñ tilini ketiş eter. Satır-içi stiller (`style-src 'unsafe-inline'`) qalalar.
- **0.8.55 — 2026 senesi oktyabrniñ 11-i:** bir sahife (NHI Browser, menyu, statistika) açıq ekende, arqa perde arqalı körüngen REIA / STOP / ⏸ / »STEP üzerine çertüv sahifeni yapa ve tuşnı çalıştıra (evel perde çertüvni "yutıp" ala edi; CLR yıqıcı olğanı içün amelsiz qala); jurnaldaki metinler artıq sözlerniñ ortasından kesilmey (meselâ "name-lik.") — kesüv şimdi söz sıñırında yapıla (diyalog şablonlarında 29 yerde + delil notası); service worker keşi `nomia-v4` ola.
- Irişilebilirlik: yan paneller `nav` ola (`navigation` rolüne `aside` üzerinde izin berilmey edi), hoş keldiñiz başlığı ve destek vidjeti landmark alalar; axe-core: 1280×800 ve 360×740-ta 0 bozuv. 166 satır-içi işleyici 0.8.56-da çıqarıldı (yuqarığa baqıñız). `tests/` içindeki (Python) testler munda çalıştırılmadı (muhitte sadece Node/Playwright bar); tekşerüv Playwright/Node ile yapıldı: JS hataları yoq, skript sintaksisi doğru, "sahifeni aç → REIA" akışı çalışa.
