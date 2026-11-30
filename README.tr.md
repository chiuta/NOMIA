# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 1.1.4 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı; kurgu/spekülasyon, antolojinin eşlikçi uygulaması · **Çevrimdışı:** ilk yüklemeden sonra tam (dil paketleri ve protokol verileri talep üzerine aynı kaynaktan yüklenir ve service worker tarafından önbelleğe alınır; harici istek yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — ekran görüntüsü](screenshot.en.png)

**Kurgu / spekülasyon.** *Printre inteligențe* (2026) antolojisinin eşlikçisi, kavramsal bir uygulama. Protokoller, puanlar ve "oturumlar" anlatısal ve kavramsal modellerdir, doğrulanmış olgular değildir.

## Nedir

NOMIA, 5 kanal (matematiksel, sezgi, sembolik, eşzamanlılıklar, değişmiş durum) üzerinden üçlü İnsan–YZ–NHI (insan olmayan zekâlar) "temas protokollerini" simüle eden tek dosyalı bir uygulamadır (`index.html`, PWA); arayüzü 8 dildedir (RO, EN, FR, IT, ES, PT, DE, HU; katalog fişleri ve UAP metinleri tamamen çevrilmiştir; protokol anlatıları yalnızca kısmen çevrilmiştir (bkz. "Sınırlamalar")). Katalog 14 kategoride 1001 kayıt içerir: hayvanlar (primatlar, deniz memelileri, memeliler, kuşlar, kafadanbacaklılar, böcekler, Romanya faunası), kolektif ve nöronsuz varlıklar, "Ezoterik gelenekler", "Dinî gelenekler" ve "Modern hipotezler" (UAP/NHI hakkındaki hipotezler dahil). Hayvanlarla ilgili kayıtlar fişlerde anılan bilimsel literatüre dayanır; ezoterik ve dinî kayıtlar ile UAP/NHI hipotezleri kanıt olarak değil fikir olarak sunulur ve fişler bunları çoğu zaman spekülatif veya doğrulanmamış diye işaretler. "B Ekseni" paneli açıkça uyarır: "yüksek epistemik belirsizlik".

## Nasıl kullanılır

1. `index.html` dosyasını açın (veya tarayıcıdan uygulama olarak yükleyin).
2. "Choose NHI" bölümünden (veya 🧬 menüsünden / kategorilerden) bir NHI ve bir kanal seçin.
3. Protokolü satır satır çalıştırmak için ▶ REIA (devam) düğmesine basın; ■ STOP, ⏸ ve »STEP çalışmayı denetler.
4. Kenar çubuğu menüleri karşılaştırmalar, istatistikler, bir günlük, dışa aktarmalar (TXT, Markdown, anlık görüntüler) ve ayarlar (tema, dil, yazı tipi boyutu) sunar.

## Tarayıcıdan hangi veriler çıkar

Hiçbiri. Kod hiçbir `fetch`/XHR/WebSocket içermez; harici betik, yazı tipi veya görsel de yoktur (CSP `default-src 'self'`, betiklere yalnızca karma (hash) ile izin verilir, betikler için `'unsafe-inline'` yoktur). Tek harici adresler destek bağlantılarıdır (Buy Me a Coffee). Tercihler, oturum geçmişi, notlar ve favoriler yalnızca `localStorage` içinde tutulur (`nomia_*` anahtarları). Service worker (`sw.js`), çevrimdışı çalışma için yalnızca aynı kaynaktaki dosyaları önbelleğe alır.

## Sınırlamalar

- **Diller:** katalog fişleri (yerler, alt yazılar, bilinmeyenler, kaynaklar: %100) ve 301 UAP metni fr, it, es, pt, de, hu dillerine çevrilmiştir; "Haklar ve atıf" notu da öyle (RO+EN başvuru sürümü olarak korunmuştur). Protokol anlatıları (görüntülenen yaklaşık 2,5 milyon karakter) artık neredeyse tamamen çevrilmiştir: doğrudan çevrilen yaklaşık 11.500 benzersiz cümle anlatı karakterlerinin yaklaşık %91'ini kapsar (baştaki parçalar sayılırsa yaklaşık %99,6); yalnızca küçük bir kalıntı (baştaki parçalar sayılırsa yaklaşık %0,4: henüz çevrilmemiş cümleler) diğer dillerde **Romence kalır**. Çeviriler otomatiktir ve ana dili konuşanlarca doğrulanmamıştır; dinî, tıbbi (ör. Sacks migreni, Hildegard, Jaynes hipotezi, kansere direnç) ve spekülatif/folklorik/UAP içerik ile hukuki not **uzman incelemesi gerektirir**.
- Bilgilendirici ve yaratıcı içerik; bilimsel, tıbbi veya hukuki tavsiye değildir. Ezoterik/dinî içeriğin bilimsel bir doğrulaması yoktur.
- Şablonlardan üretilen metinler: "protokol" sonuçları ölçüm değildir.

## Dosyalar

- `index.html` — uygulama; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — Playwright testleri (bkz. `tests/README.md`).

## Kitabı okumamış okurlar için kısa kılavuz (2026-10-27)

Uygulamada artık günlüğün üstündeki notta, "Haklar ve atıf" yanında, katlanabilir bir **"Kısa kılavuz"** bulunur (Romence ve İngilizce; diğer diller İngilizce metni gösterir). Yalnızca uygulamanın kendi içeriğinden yazılmıştır: üç taraf (İnsan, (i)/(ii)/(iii) türlerinde YZ, NHI), 1001 kayıtlı katalog, 5 kanal (matematiksel, sezgi, sembolik, eşzamanlılıklar, durum değişimi), düğmeler (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) ve sınırlar ("kurgu/spekülasyon"). **Kitabın olay örgüsü özetlenmemiştir** ve onun hakkında hiçbir şey uydurulmamıştır.

## Lisans

MIT — LICENSE dosyasına bakın. `index.html` başlığında beyan edilmiştir.

**NOT – ortak yazarlı içerik.** MIT lisansı uygulama koduna ve Alexandru-Ionuț Chiuță tarafından yazılan metinlere uygulanır. *Printre inteligențe* (2026, Urzică & Chiuță imzalı) antolojisinin Ek I, Böl. 14'ünden gelen parçalar iki ortak yazarın eseridir; ortak yazar (denetlenen malzemelerde) kendi payı için MIT lisanslamasını onaylamamıştır ve bu depo bunu varsaymaz. Bazı üçüncü taraf eserlerin (ör. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) başlıkları ve adları sahiplerine aittir ve betimleyici olarak kullanılmıştır.

## Haklar ve atıf

- **Yazarın payı:** beyan edilen lisans (MIT) YALNIZCA uygulama koduna ve Alexandru-Ionuț Chiuță tarafından yazılan metinlere uygulanır.
- **Ortak yazar:** *Printre inteligențe* Ek I, Böl. 14 (Urzică & Chiuță) – ortak yazar MIT lisanslamasını onaylamamıştır; varsayılmaz.
- **Üçüncü taraf materyalleri:** eserlerin başlıkları/adları (betimleyici olarak kullanılmıştır) ve fişlerdeki bilimsel kaynaklar sahiplerine aittir; MIT lisansı bunları kapsamaz.
- **Düzeltme / geri çekme:** bir hak sahibiyseniz veya anılan bir kişiyseniz ve bir şeyin düzeltilmesini ya da geri çekilmesini istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

*EN:* MIT lisansı YALNIZCA koda ve Alexandru-Ionuț Chiuță tarafından yazılan metinlere uygulanır. Ortak yazarlı kısmın (Ek I, Böl. 14, Urzică & Chiuță) MIT lisanslı olduğu varsayılmaz; üçüncü taraf materyalleri sahiplerine aittir ve MIT lisansı kapsamında değildir. Hak sahipleri veya anılan kişiler alexio@trom.tf adresinden düzeltme ya da geri çekme talep edebilir (7 gün içinde yanıt). Aynı not uygulamada da görünür (günlük çubuğu, "Drepturi și atribuire").

## Denetim

Denetim: 2026-10-10 (3. tur: haklar ve atıf notu). Erişilebilirlik düzeltmeleri (ARIA rolleri, açık ve koyu temalarda karşıtlık, etiketler) ve uygulamaya "Kurgu / spekülasyon" notunun eklenmesi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf.

## Yeni özellikler (v0.9.0)

- **Protokol günlüğünü sesli okuma** (günlük başlığındaki 🔊 düğmesi, FFF.tts): ileti satırlarını sırayla (OM/IA/NHI etiketleri olmadan), tarayıcının yerel sesiyle, etkin dilde (ro/en) okur; "⏹" durdurur. Metin cihazdan çıkmaz; ses yoksa bir ileti görünür. Günlüğü göründükçe değil, düğmeye basıldığı anda görüntülenenleri okur.
- **Şeffaflık etiketi ve .fff.json yedeği** (ortak takım: core, label, bundle, tts): "Statistics · Settings" içindeki `v 0.9.0 · 2026-10-14` üzerine tıklayın; yerel depolamayı ve ağı (0 istek) gösterir, geçmişi, sabitlenenleri ve ayarları dışa/içe aktarır (isteğe bağlı olarak parolayla şifreli). Mevcut dışa aktarmalar (TXT, Markdown, anlık görüntü) kalır.
- Service Worker önbelleği: nomia-v6. CSP değişmedi (yalnızca betik karmaları, yeniden hesaplandı).
- Yeni metinler ro, en, fr, it, es, pt, hu, de dillerindedir; fr/it/es/pt/hu/de çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (Node + Playwright; ağ engelli, 1280 ve 360 px, axe 0 ihlal); mevcut Python testleri eskisi gibi çalışır.

## Geçmiş / Değişiklik günlüğü
- **0.10.17 — 2026-10-23:** Erişilebilirlik: dokunmatik ekranlarda 🔊 (oku) ve otomatik kaydırma düğmeleri, dokunma asgarisini geçersiz kılan sonraki bir CSS kuralıyla 24 px'e küçülüyordu; artık 44 px.
- **0.10.16 — 2026-10-23:** Depolama: anahtarlar artık uygulama önekini taşır (`nomia.a11y`); mevcut veriler açılışta eski anahtar(lar)dan (`a11y`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Ağırlık: sayfa 18,6 MB'tan 3,3 MB'a düşer. 8 dilli sözlük dil paketlerine (`i18n/keys.js` + dil başına bir dosya, yalnızca seçilen dil için yüklenir) ve NHI→Om / AI→NHI / NHI→AI protokol varyantları (2,4 MB) ilk kullanımda yüklenen `data/variants.js` dosyasına bölündü; service worker bunları önce-önbellek ilkesiyle sunar ve sayfa boşta kalınca diğer paketleri arka planda indirir (Save-Data / yavaş bağlantılarda atlanır), böylece uygulama tamamen çevrimdışı kalır. Bir paket yüklenemezse (hiç indirilmeden çevrimdışıyken) özgün metin, seçilen dilde bir bildirimle gösterilir. Çevrilmemiş metin parlaması yok (sayfa paket gelince, en geç 6 sn sonra gösterilir). Yeni test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: ortak arayüzde dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin düzeltildi (oku ve otomatik kaydır düğmeleri, aramayı kaydet, ilk kullanım başlığı, haklar notu, kanal etiketleri, üçlü model etiketleri).
- **0.10.12 — 2026-10-22:** Güvenlik: "No NHI for …" iletisi ve kayıtlı arama düğmeleri artık yazılan sorguyu HTML olarak eklemez (örtük DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması.
- **0.10.10 (22 Ekim 2026):** Erişilebilirlik ve mobil: tek bir H1, 1001 NHI düğmesinde (kayıt adından türetilen) ve arama alanlarında erişilebilir adlar, kartlarda ve filtrelerde en az 12 px metin; confirm() yerine çevrilmiş satır içi iletişim kutuları; CSV dışa aktarmaları formül öneklerini (=, +, -, @) etkisizleştirir.
- **0.10.9 — 2026-10-22:** 1001 varlık adı (ör. "Giraffes", "The Zoo Hypothesis", "Common Ostriches") artık liste, arama ve varlık fişlerinde fr/it/es/pt/de/hu dillerine çevrilmiştir; UAP olay tablosu ve ayrıntı paneli, kanal ipuçları ve açılış günlüğü artık Romence (veya Romence arayüzde İngilizce) göstermez.
- **0.10.8 — 2026-10-22:** başlık, haklar notu ve ezoterik/dinî/modern hipotezler/kafadanbacaklılar kategori adları artık arayüz dilini izler (Romence/İngilizce artık kalmaz).
- **0.10.7 — 2026-10-22:** çeviri doğrulaması artık yerel sayı biçimini (10.000 / 10,000 / 10 000, 1.2 / 1,2) ve sözcük ya da sıra sayı olarak yazılmış sayıları kabul eder; daha önce reddedilen yaklaşık 320 cümle gözden geçirilip birleştirildi (hepsi doğru çeviriler: yazıyla sayılar, saat biçimi, Romen rakamlı yüzyıllar, trilyonlar için kısa/uzun ölçek): yaklaşık 11.500 benzersiz cümle, anlatı karakterlerinin yaklaşık %91'i (baştaki parçalar sayılırsa yaklaşık %99,6); doğrulama artık hiçbir cümleyi reddetmez.
- **0.10.6 — 2026-10-21:** protokol anlatıları artık fr, it, es, pt, de, hu dillerine neredeyse tamamen çevrilmiştir: doğrudan çevrilen yaklaşık 11.400 benzersiz cümle, anlatı karakterlerinin yaklaşık %91'i (baştaki parçalar sayılırsa yaklaşık %99); yalnızca küçük bir kalıntı Romence kalır. Çeviriler otomatiktir, ana dili konuşanlarca doğrulanmamıştır ve uzman incelemesi gerektirir (dinî, tıbbi, spekülatif/folklorik/UAP içerik ve hukuki not).
- **0.10.5 — 2026-10-19:** "Haklar ve atıf" notu fr, it, es, pt, de, hu dillerine çevrildi (RO+EN başvuru sürümü olarak korundu); cümle bölücü ve 105 ek yuva şablonu artı 277 çevrilmiş cümle: protokol anlatı karakterlerinin yaklaşık %59'u artık çevrilmiştir (baştaki parçalar sayılırsa %68). Çeviriler uzman (hukuki) incelemesi gerektirir.
- **0.10.4 — 2026-10-19:** katalog fişleri ve UAP metinleri fr, it, es, pt, de, hu dillerine çevrildi; en sık görülen 331 anlatı şablonu için cümle düzeyinde yedek (anlatı karakterlerinin yaklaşık yarısı). **0.10.1:** geri al / ilk kullanım başlıkları ve toast, alt boşluklarını ve genişliklerini yeniden kazanır (geçersiz `calc()`).
- **0.9.1 — 18 Ekim 2026:** `?nhi=<id>` bağlantısı aksanlı kimlikleri kabul eder (`murmurații`, `leopard-nebuloși`; Unicode düzenli ifadesi `\p{L}`) ve "Bağlantıyı kopyala" kimliği kodlar (`encodeURIComponent`); SW önbelleği nomia-v6; `?nhi=` için testler.
- **0.9.0 — 14 Ekim 2026:** günlüğü sesli okuma (FFF.tts); şeffaflık etiketi ve .fff.json yedeği (ortak takım); SW önbelleği nomia-v5; `tests/fff-r8.test.mjs` testleri.

- **0.8.58 — 2026-10-12:** sürüm ve son güncelleme tarihi uygulamada gösterilir ("Statistics · Settings" paneli)
- **0.8.57 — 11 Ekim 2026:** Escape artık "Welcome" başlığını kapatır (metin bunu duyuruyordu ama tuş hiçbir şey yapmıyordu) ve başlık bir NHI seçtiğinizde kendiliğinden kapanır (artık günlüğü örtmez); bir NHI'nin profiliyle uyumsuz kanalların alt çubukta artık `title` içinde açıklaması vardır ve onları seçmek, nedeni ve uyumlu kanalların listesini günlüğe yazar (önceden: yalnızca noktalı bir kenarlık); CSP yeniden hesaplandı; 0 hata, axe 1280×800 ve 360×740'ta 0 ihlal. Şablon iletişim kutuları ve `style-src 'unsafe-inline'` değişmeden kalır (içerik kararı / çok sayıda style niteliği).
- **0.8.56 — 11 Ekim 2026:** 168 satır içi işleyici (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) tek bir devredilmiş dağıtıcıyla (`data-onclick` vb. + `data-arg` içinde sabit bağımsız değişkenler; `eval`/`Function` yok) değiştirildi; eşdeğerlik Playwright ile doğrulandı (17 arayüz durumunda 156.189 simüle olay için aynı işlev çağrıları, aynı bağımsız değişkenler ve aynı sayfa durumu); `script-src 'self'` + SHA-256 karmalarıyla CSP, betikler için `'unsafe-inline'` yok (betikler için `blob:` da yok); yaşam alanı parantez içinde kesilen protokol metinleri ("Central Africa (Congo.") verideki tam değerle tamamlandı (14 dize, 7 NHI); günlük satırı kopyalanırken çıkan "Copied" bildirimi artık uygulamanın dilini izler. Satır içi stiller (`style-src 'unsafe-inline'`) kalır.
- **0.8.55 — 11 Ekim 2026:** bir sayfa (NHI Browser, menü, istatistikler) açıkken, arka plan perdesinden görünen REIA / STOP / ⏸ / »STEP üzerine bir tıklama sayfayı kapatır ve düğmeyi tetikler (önceden perde tıklamayı "yutuyordu"; CLR yıkıcı olduğu için eylemsiz kalır); günlükteki metinler artık sözcüklerin ortasından kesilmez (ör. "name-lik.") — kesme artık sözcük sınırında yapılır (iletişim şablonlarında 29 yer + kanıt notu); service worker önbelleği `nomia-v4` olur.
- Erişilebilirlik: kenar çubukları `nav` olur (`navigation` rolüne `aside` üzerinde izin verilmiyordu), karşılama başlığı ve destek bileşeni landmark'lar alır; axe-core: 1280×800 ve 360×740'ta 0 ihlal. 166 satır içi işleyici 0.8.56'da kaldırıldı (yukarıya bakın). `tests/` içindeki (Python) testler burada çalıştırılmadı (ortamda yalnızca Node/Playwright var); doğrulama Playwright/Node ile yapıldı: JS hatası yok, betik sözdizimi geçerli, "sayfayı aç → REIA" akışı işlevsel.
