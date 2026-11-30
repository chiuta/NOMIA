# NOMIA — Om·IA·NHI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 1.1.4 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna; fikcja/spekulacja, towarzysz antologii · **Offline:** w pełni po pierwszym załadowaniu (pakiety językowe i dane protokołów ładują się na żądanie z tego samego źródła i są buforowane przez service worker; brak zewnętrznych żądań)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Na żywo / demo:** https://chiuta.github.io/NOMIA/

![NOMIA — zrzut ekranu](screenshot.en.png)

**Fikcja / spekulacja.** Aplikacja koncepcyjna, towarzysząca antologii *Printre inteligențe* (2026). Protokoły, wyniki i „sesje” są modelami narracyjnymi i koncepcyjnymi, a nie zweryfikowanymi faktami.

## Czym jest

NOMIA to jednoplikowa aplikacja (`index.html`, PWA), która symuluje trilogiczne „protokoły kontaktu” Człowiek–SI–NHI (inteligencje nieludzkie) w 5 kanałach (matematyczny, intuicja, symboliczny, synchroniczności, odmienny stan), z interfejsem w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU; karty katalogu i teksty o UAP są w pełni przetłumaczone; narracje protokołów są przetłumaczone tylko częściowo (zob. „Ograniczenia”)). Katalog zawiera 1001 haseł w 14 kategoriach: zwierzęta (naczelne, walenie, ssaki, ptaki, głowonogi, owady, fauna Rumunii), byty zbiorowe i nieneuronalne, „Tradycje ezoteryczne”, „Tradycje religijne” i „Hipotezy współczesne” (w tym hipotezy o UAP/NHI). Hasła o zwierzętach opierają się na literaturze naukowej cytowanej na kartach; hasła ezoteryczne i religijne oraz hipotezy o UAP/NHI są przedstawiane jako idee, a nie dowody, a karty często oznaczają je jako spekulatywne lub niepotwierdzone. Panel „Oś B” wyraźnie ostrzega: „wysoka niepewność epistemiczna”.

## Jak korzystać

1. Otwórz `index.html` (lub zainstaluj go jako aplikację z przeglądarki).
2. Wybierz NHI z „Choose NHI” (lub z menu 🧬 / kategorii) oraz kanał.
3. Naciśnij ▶ REIA (wznów), aby uruchomić protokół wiersz po wierszu; ■ STOP, ⏸ i »STEP sterują przebiegiem.
4. Menu w panelu bocznym oferują porównania, statystyki, dziennik, eksporty (TXT, Markdown, migawki) i ustawienia (motyw, język, rozmiar czcionki).

## Jakie dane opuszczają przeglądarkę

Żadne. Kod nie zawiera `fetch`/XHR/WebSocket ani zewnętrznych skryptów, czcionek czy obrazów (CSP `default-src 'self'`, skrypty dozwolone tylko przez hash, brak `'unsafe-inline'` dla skryptów). Jedyne zewnętrzne adresy to linki wsparcia (Buy Me a Coffee). Preferencje, historia sesji, notatki i ulubione są przechowywane wyłącznie w `localStorage` (klucze `nomia_*`). Service worker (`sw.js`) buforuje tylko pliki z tego samego źródła na potrzeby pracy offline.

## Ograniczenia

- **Języki:** karty katalogu (lokalizacje, podpisy, niewiadome, odniesienia: 100%) i 301 tekstów o UAP są przetłumaczone na fr, it, es, pt, de, hu, podobnie jak nota „Prawa i atrybucja” (RO+EN pozostają wersją referencyjną). Narracje protokołów (około 2,5 miliona wyświetlanych znaków) są teraz przetłumaczone prawie całkowicie: około 11 500 unikalnych zdań przetłumaczonych bezpośrednio pokrywa około 91% znaków narracji (około 99,6% licząc fragmenty początkowe); tylko niewielka reszta (około 0,4% licząc fragmenty początkowe: zdania jeszcze nieprzetłumaczone) **pozostaje po rumuńsku** w pozostałych językach. Tłumaczenia są automatyczne i niezweryfikowane przez rodzimych użytkowników języka; treści religijne, medyczne (np. migrena Sacksa, Hildegarda, hipoteza Jaynesa, odporność na raka) oraz spekulatywne/folklorystyczne/UAP, a także nota prawna, **wymagają przeglądu specjalistycznego**.
- Treści informacyjne i twórcze; nie stanowią porady naukowej, medycznej ani prawnej. Treści ezoteryczne/religijne nie mają potwierdzenia naukowego.
- Teksty generowane z szablonów: wyniki „protokołu” nie są pomiarami.

## Pliki

- `index.html` — aplikacja; `manifest.webmanifest`, `sw.js`, `icon-*.png` — PWA.
- `tests/` — testy Playwright (zob. `tests/README.md`).

## Krótki przewodnik dla czytelników, którzy nie czytali książki (2026-10-27)

Aplikacja ma teraz zwijany **„Krótki przewodnik”** (po rumuńsku i angielsku; pozostałe języki pokazują tekst angielski) w nocie nad dziennikiem, obok „Prawa i atrybucja”. Jest napisany wyłącznie na podstawie tego, co zawiera sama aplikacja: trzy strony (Człowiek, SI w typach (i)/(ii)/(iii), NHI), katalog 1001 haseł, 5 kanałów (matematyczny, intuicja, symboliczny, synchroniczności, modyfikacja stanu), przyciski (▶ REIA, ↕ NHI→OM, ○ IA→NHI, ◀ NHI→IA, ■ STOP, ⏸, »STEP) oraz granice („fikcja/spekulacja”). **Fabuła książki nie jest streszczana** i nic o niej nie zostało wymyślone.

## Licencja

MIT — zob. plik LICENSE. Zadeklarowana w nagłówku `index.html`.

**UWAGA – treści współautorskie.** Licencja MIT obejmuje kod aplikacji oraz teksty napisane przez Alexandru-Ionuța Chiuțę. Fragmenty pochodzące z Załącznika I, rozdz. 14 antologii *Printre inteligențe* (2026, podpisanej Urzică & Chiuță) są dziełem dwóch współautorów; współautor nie potwierdził (w badanych materiałach) licencjonowania swojej części na licencji MIT, a to repozytorium tego nie zakłada. Tytuły i nazwy niektórych dzieł osób trzecich (np. *Solaris*, *Norul Negru*, *Monolitul*, *Prima Directivă*) należą do ich właścicieli i są używane opisowo.

## Prawa i atrybucja

- **Część autora:** zadeklarowana licencja (MIT) obejmuje WYŁĄCZNIE kod aplikacji i teksty napisane przez Alexandru-Ionuța Chiuțę.
- **Współautor:** Załącznik I, rozdz. 14 *Printre inteligențe* (Urzică & Chiuță) – współautor nie potwierdził licencjonowania MIT; nie zakłada się go.
- **Materiały osób trzecich:** tytuły/nazwy dzieł (używane opisowo) oraz odniesienia naukowe na kartach należą do ich właścicieli; licencja MIT ich nie obejmuje.
- **Sprostowanie / wycofanie:** jeśli jesteś właścicielem praw lub osobą wymienioną i chcesz coś sprostować lub wycofać, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

*EN:* Licencja MIT obejmuje WYŁĄCZNIE kod i teksty napisane przez Alexandru-Ionuța Chiuțę. Nie zakłada się, że część współautorska (Załącznik I, rozdz. 14, Urzică & Chiuță) jest licencjonowana na MIT; materiały osób trzecich należą do ich właścicieli i nie są objęte licencją MIT. Właściciele praw lub osoby wymienione mogą zażądać sprostowania lub wycofania pod adresem alexio@trom.tf (odpowiedź w ciągu 7 dni). Ta sama nota jest widoczna w aplikacji (pasek dziennika, „Drepturi și atribuire”).

## Audyt

Audyt: 2026-10-10 (runda 3: nota o prawach i atrybucji). Poprawki dostępności (role ARIA, kontrast w jasnym i ciemnym motywie, etykiety) oraz dodanie noty „Fikcja / spekulacja” w aplikacji.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Nowe funkcje (v0.9.0)

- **Czytanie dziennika protokołu na głos** (przycisk 🔊 w nagłówku dziennika, FFF.tts): odczytuje wiersze komunikatów po kolei (bez etykiet OM/IA/NHI), lokalnym głosem przeglądarki, w aktywnym języku (ro/en); „⏹” zatrzymuje. Tekst nie opuszcza urządzenia; jeśli nie ma głosu, pojawia się komunikat. Nie czyta dziennika na bieżąco w miarę jego powstawania, lecz to, co jest wyświetlone w chwili naciśnięcia.
- **Etykieta przejrzystości i kopia zapasowa .fff.json** (wspólny zestaw: core, label, bundle, tts): kliknij `v 0.9.0 · 2026-10-14` w „Statystyki · Ustawienia”; pokazuje lokalny magazyn i sieć (0 żądań), eksportuje/importuje (opcjonalnie szyfrowane hasłem) historię, przypięte pozycje i ustawienia. Istniejące eksporty (TXT, Markdown, migawka) pozostają.
- Pamięć podręczna Service Workera: nomia-v6. CSP bez zmian (tylko hashe skryptów, przeliczone).
- Nowe teksty są w ro, en, fr, it, es, pt, hu, de; tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez rodzimych użytkowników języka.
- Testy: `tests/fff-r8.test.mjs` (Node + Playwright; sieć zablokowana, 1280 i 360 px, axe 0 naruszeń); istniejące testy w Pythonie działają jak dotąd.

## Historia / Dziennik zmian
- **0.10.17 — 2026-10-23:** Dostępność: na ekranach dotykowych przyciski 🔊 (czytaj) i automatycznego przewijania zostały zmniejszone do 24 px przez późniejszą regułę CSS nadpisującą minimum dotykowe; teraz mają 44 px.
- **0.10.16 — 2026-10-23:** Przechowywanie: klucze mają teraz prefiks aplikacji (`nomia.a11y`); istniejące dane są automatycznie migrowane przy starcie ze starego klucza/kluczy (`a11y`), a starsze kopie `.fff.json` nadal można importować (fff-kit 1.2.0).
- **0.10.14 — 2026-10-22:** Rozmiar: strona zmniejsza się z 18,6 MB do 3,3 MB. Słownik 8 języków został podzielony na pakiety językowe (`i18n/keys.js` + jeden plik na język, ładowany tylko dla wybranego języka), a warianty protokołów NHI→Om / AI→NHI / NHI→AI (2,4 MB) do `data/variants.js`, ładowanego przy pierwszym użyciu; service worker serwuje je z priorytetem pamięci podręcznej i, gdy strona jest bezczynna, pobiera pozostałe pakiety w tle (pomijane przy Save-Data / wolnych połączeniach), dzięki czemu aplikacja pozostaje w pełni offline. Jeśli pakietu nie można załadować (offline, zanim został kiedykolwiek pobrany), wyświetlany jest oryginalny tekst z komunikatem w wybranym języku. Brak mignięcia nieprzetłumaczonego tekstu (strona jest odsłaniana po nadejściu pakietu, najpóźniej po 6 s). Nowy test: `tests/lazy.test.mjs`.
- **0.10.13 — 2026-10-22:** fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu we wspólnym interfejsie; poprawiono cele dotykowe i teksty (przyciski czytania i automatycznego przewijania, zapis wyszukiwania, baner pierwszego użycia, nota o prawach, etykiety kanałów, etykiety modelu triadycznego).
- **0.10.12 — 2026-10-22:** Bezpieczeństwo: komunikat „No NHI for …” i przyciski zapisanych wyszukiwań nie wstawiają już wpisanego zapytania jako HTML (utajony DOM-XSS).
- **0.10.11 — 2026-10-22:** fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- **0.10.10 (22 października 2026):** Dostępność i urządzenia mobilne: pojedynczy H1, dostępne nazwy na 1001 przyciskach NHI (wyprowadzone z nazwy hasła) i na polach wyszukiwania, tekst co najmniej 12 px na kartach i filtrach; confirm() zastąpione przetłumaczonymi dialogami wbudowanymi; eksporty CSV neutralizują prefiksy formuł (=, +, -, @).
- **0.10.9 — 2026-10-22:** nazwy 1001 bytów (np. „Giraffes”, „The Zoo Hypothesis”, „Common Ostriches”) są teraz przetłumaczone na fr/it/es/pt/de/hu na liście, w wyszukiwarce i na kartach bytów; tabela przypadków UAP i panel szczegółów, podpowiedzi kanałów i dziennik startowy nie pokazują już rumuńskiego (ani angielskiego w wersji rumuńskiej).
- **0.10.8 — 2026-10-22:** tytuł, nota o prawach oraz nazwy kategorii ezoterycznych/religijnych/hipotez współczesnych/głowonogów podążają teraz za językiem interfejsu (koniec pozostałości rumuńskich/angielskich).
- **0.10.7 — 2026-10-22:** walidacja tłumaczeń akceptuje teraz lokalny format liczb (10.000 / 10,000 / 10 000, 1.2 / 1,2) oraz liczebniki zapisane słownie lub porządkowe; około 320 wcześniej odrzuconych zdań zostało przejrzanych i scalonych (wszystkie to poprawne tłumaczenia: liczby słownie, format godziny, wieki zapisane cyframi rzymskimi, skala krótka/długa dla bilionów): około 11 500 unikalnych zdań, około 91% znaków narracji (około 99,6% licząc fragmenty początkowe); żadne zdanie nie jest już odrzucane przez walidację.
- **0.10.6 — 2026-10-21:** narracje protokołów są teraz przetłumaczone na fr, it, es, pt, de, hu prawie całkowicie: około 11 400 unikalnych zdań przetłumaczonych bezpośrednio, około 91% znaków narracji (około 99% licząc fragmenty początkowe); tylko niewielka reszta pozostaje po rumuńsku. Tłumaczenia są automatyczne, niezweryfikowane przez rodzimych użytkowników języka i wymagają przeglądu specjalistycznego (treści religijne, medyczne, spekulatywne/folklorystyczne/UAP oraz nota prawna).
- **0.10.5 — 2026-10-19:** nota „Prawa i atrybucja” jest przetłumaczona na fr, it, es, pt, de, hu (RO+EN pozostają wersją referencyjną); dzielenie zdań i 105 kolejnych szablonów slotów plus 277 przetłumaczonych zdań: około 59% znaków narracji protokołów jest teraz przetłumaczone (68% licząc fragmenty początkowe). Tłumaczenia wymagają przeglądu specjalistycznego (prawnego).
- **0.10.4 — 2026-10-19:** karty katalogu i teksty UAP są przetłumaczone na fr, it, es, pt, de, hu; rozwiązanie zapasowe na poziomie zdań dla 331 najczęstszych szablonów narracji (około połowa znaków narracji). **0.10.1:** banery cofania / pierwszego użycia i toast odzyskują dolny odstęp i szerokość (nieprawidłowe `calc()`).
- **0.9.1 — 18 października 2026:** link `?nhi=<id>` przyjmuje identyfikatory ze znakami diakrytycznymi (`murmurații`, `leopard-nebuloși`; wyrażenie regularne Unicode `\p{L}`), a „Kopiuj link” koduje identyfikator (`encodeURIComponent`); cache SW nomia-v6; testy dla `?nhi=`.
- **0.9.0 — 14 października 2026:** czytanie dziennika na głos (FFF.tts); etykieta przejrzystości i kopia zapasowa .fff.json (wspólny zestaw); cache SW nomia-v5; testy `tests/fff-r8.test.mjs`.

- **0.8.58 — 2026-10-12:** wersja i data ostatniej aktualizacji są pokazywane w aplikacji (panel „Statystyki · Ustawienia”)
- **0.8.57 — 11 października 2026:** Escape zamyka teraz baner „Witamy” (tekst to zapowiadał, ale klawisz nic nie robił), a baner zamyka się sam po wybraniu NHI (nie zasłania już dziennika); kanały niezgodne z profilem NHI mają teraz wyjaśnienie w `title` na dolnym pasku, a ich wybór zapisuje w dzienniku powód i listę zgodnych kanałów (wcześniej: tylko kropkowana ramka); CSP przeliczone; 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740. Dialogi szablonów i `style-src 'unsafe-inline'` pozostają bez zmian (decyzja dotycząca treści / liczne atrybuty style).
- **0.8.56 — 11 października 2026:** 168 handlerów inline (`onclick`, `onkeydown`, `oninput`, `onmouseover/out`) zastąpiono jednym delegowanym dyspozytorem (`data-onclick` itd. + dosłowne argumenty w `data-arg`; brak `eval`/`Function`); zgodność zweryfikowana w Playwright (te same wywołania funkcji, te same argumenty i ten sam stan strony dla 156 189 symulowanych zdarzeń, w 17 stanach interfejsu); CSP z `script-src 'self'` + hashe SHA-256, bez `'unsafe-inline'` dla skryptów (i bez `blob:` dla skryptów); teksty protokołów z siedliskiem ściętym w nawiasach („Central Africa (Congo.”) uzupełniono pełną wartością z danych (14 ciągów, 7 NHI); toast „Copied” przy kopiowaniu wiersza dziennika podąża teraz za językiem aplikacji. Style inline (`style-src 'unsafe-inline'`) pozostają.
- **0.8.55 — 11 października 2026:** gdy arkusz (NHI Browser, menu, statystyki) jest otwarty, kliknięcie REIA / STOP / ⏸ / »STEP widocznych przez tło zamyka arkusz i uruchamia przycisk (wcześniej tło „połykało” kliknięcie; CLR pozostaje bez akcji, ponieważ jest destrukcyjny); teksty w dzienniku nie są już ucinane w środku wyrazów (np. „name-lik.”) — ucinanie następuje teraz na granicy słowa (29 miejsc w szablonach dialogów + nota dowodowa); cache service workera zmienia się na `nomia-v4`.
- Dostępność: panele boczne to `nav` (rola `navigation` nie była dozwolona na `aside`), baner powitalny i widżet wsparcia mają landmarki; axe-core: 0 naruszeń przy 1280×800 i 360×740. 166 handlerów inline usunięto w 0.8.56 (zob. wyżej). Testy w `tests/` (Python) nie były tu uruchamiane (środowisko ma tylko Node/Playwright); weryfikację przeprowadzono za pomocą Playwright/Node: brak błędów JS, poprawna składnia skryptów, działający przepływ „otwarty arkusz → REIA”.
