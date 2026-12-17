# ClassHub

Statyczna platforma do nauki matematyki, niemieckiego, podstaw informatyki i PHP (lekcje, fiszki, ćwiczenia, słabe punkty i podsumowanie postępów), zbudowana z Next.js i eksportowana do GitHub Pages.

## Przedmioty

Strona główna pokazuje listę dostępnych przedmiotów. Każdy prowadzi do własnej ścieżki: `/matematyka/` to powtórka przed sprawdzianem, `/niemiecki/` zawiera tematy i statystyki niemieckiego, `/podstawy-informatyki/` — trzy rozdziały informatyki, a `/programowanie-aplikacji-internetowych/` — kurs programowania. Dotychczasowe adresy lekcji, fiszek i quizów pozostają bez zmian. Listę można rozwijać, dodając gotową stronę i wpis w `src/lib/subjects.ts`.

## Podstawy informatyki

Przedmiot ma trzy rozdziały, z których każdy prowadzi własną ścieżkę i ma osobny klucz postępu w przeglądarce:

- **Rozdział 1 — Systemy liczbowe:** `/podstawy-informatyki/systemy-liczbowe/` — 6 lekcji (systemy pozycyjne, dwójkowy ↔ dziesiątkowy, ósemkowy i szesnastkowy, grupy bitów, potęgi i prefiksy KiB/MiB).
- **Rozdział 2 — Bramki logiczne:** `/podstawy-informatyki/bramki-logiczne/` — 8 lekcji (bity i prawda, wyrażenia i tautologie, AND/OR/NOT, NAND/NOR/XOR/XNOR, tablice prawdy, prawa de Morgana, układy i sumator pełny).

- **Rozdział 3 — Układy cyfrowe:** `/podstawy-informatyki/uklady-cyfrowe/` — 5 lekcji (układy kombinacyjne, sumatory, multipleksery i dekodery, przerzutniki i rejestry, liczniki).

Treść i quizy rozdziałów znajdują się w `src/lib/number-systems-course.ts` `src/lib/logic-course.ts` oraz `src/lib/digital-course.ts`. Obliczenia są w `src/lib/number-systems.ts` (zamiany podstaw, dzielenie z resztą, grupowanie bitów) i `src/lib/logic.ts` (bramki, symulacja układów, parser wyrażeń na 16-wierszowe maski). Interaktywne narzędzia to `BaseConverter`, `PlaceValueTable`, `NibbleLookup`, `KeyNumbers` (`src/components/BasesTool.tsx`), `GateTable`, `CircuitSimulator`, `TruthTableExplorer` i `ExpressionCalculator` (`src/components/LogicTools.tsx`).

Każda lekcja ma cele, wyjaśnienia, tabelę przykładów lub przykłady krok po kroku, zadanie sprawdzane lokalnie (akceptuje wielkość liter, przedrostki `0b`/`0o`/`0x` i spacje) oraz quiz wymagający kompletu punktów. Zaliczona lekcja zapisuje się w `classhub-pi-number-systems-v1` lub `classhub-pi-logic-gates-v1`. Gość zapisuje postęp lokalnie. Po zalogowaniu zaliczenia PHP i informatyki synchronizuje `classhub_lessons_sync` w Supabase. Wszystkie 19 lekcji jest prerenderowanych statycznie (`generateStaticParams`), a szerokość stron sprawdzają testy Playwright.

Testy jednostkowe nowych modułów: `tests/informatics.test.cjs` — weryfikują pełne tablice prawdy bramek, dodawanie sumatora, prawa de Morgana, poprawność każdego przykładu liczbowego i każdego zadania oraz quizu.

## Konta i zapis postępów

- Logowanie i rejestracja korzystają z tych samych kont społecznościowych co [rejhub.vercel.app](https://rejhub.vercel.app) (`community_login`, `community_register`). W oknie logowania użyj tej samej nazwy i hasła/PIN-u.
- Postępy zalogowanego użytkownika zapisują się do projektu Supabase `rejson-widgets`, w tabeli `public.classhub_attempts`, powiązanej z istniejącym `community_users.id`.
- Goście zachowują postęp tylko lokalnie w przeglądarce. Po zalogowaniu postęp konta synchronizuje się pomiędzy urządzeniami i domenami.
- Klucz Supabase w `src/lib/supabase.ts` jest kluczem publicznym `anon` (takim jak używany w istniejącym kliencie RejHub); zapis/odczyt chronią funkcje RPC sprawdzające token sesji. Klucza `service_role` nie umieszczamy w aplikacji.
- SQL migracji: `supabase/migrations/202612010001_classhub_attempts.sql`.

Odpowiedzi quizu są zapisywane pojedynczo. Gdy konto jest zalogowane, wynik najpierw trafia do lokalnej kolejki przypisanej do nazwy konta, a następnie jest wysyłany do Supabase. Przy problemie z siecią interfejs pokazuje oczekujące wyniki i pozwala ponowić zapis; ponowienie następuje też po powrocie połączenia lub zalogowaniu. Nie czyść danych przeglądarki, dopóki kolejka nie zostanie wysłana. Jeśli pamięć jest niedostępna, strona ostrzega o możliwej utracie wyniku. Kolejka nie przenosi automatycznie wyników gościa na konto.

RPC prób niemieckiego nie wspiera idempotentnych zapisów: jeśli serwer zapisał wynik, ale odpowiedź sieciowa zaginęła, ponowienie może utworzyć duplikat. Czas zapisu oczekującego wyniku jest czasem synchronizacji. Pełne rozwiązanie wymaga migracji RPC i identyfikatorów prób po stronie bazy; Nie dotyczy to nowego, idempotentnego RPC zaliczeń lekcji. W przeglądarkach z Web Locks wysyłka jest dodatkowo serializowana między kartami; bez tego API równoczesne ponowienie w wielu kartach może utworzyć duplikaty.

Statystyki niemieckiego dotyczą maksymalnie 600 ostatnich odpowiedzi, a nie pełnej historii (także seria może być ucięta). Dni są liczone według lokalnej strefy czasowej urządzenia. Postępy gościa i zalogowanego konta są osobne, a zaliczenia PHP i informatyki korzystają z osobnej synchronizacji lekcji.

Uwaga: przeglądarka trzyma token sesji w magazynie lokalnym domeny. Przy pierwszej wizycie na GitHub Pages zaloguj się raz tym samym kontem; dane konta i wyniki są wspólne, ale samo zalogowanie na dwóch domenach nie jest współdzielone automatycznie.

## Rozwój lokalny

Wymagane Node.js 22 lub nowszy.

```sh
npm ci
npm run dev
```

Kontrola jakości i produkcyjny build:

```sh
npm run typecheck
npm run lint
npm test
NEXT_PUBLIC_BASE_PATH=/classhub npm run build
```

Wynik statyczny powstaje w `out/`.

## GitHub Pages

Workflow `.github/workflows/pages.yml` sprawdza typy, lint i testy oraz buduje stronę dla pull requestów i skonfigurowanych gałęzi; publikuje `out/` do GitHub Pages wyłącznie z `main`. Ustawiony base path `/classhub` odpowiada adresowi repozytorium: `https://rejson59.github.io/classhub/`.

## Programowanie aplikacji internetowych

- `/programowanie-aplikacji-internetowych/` — ścieżka 15 lekcji w 4 częściach: podstawy i warunki, pętle, funkcje oraz projekt. 47 pytań quizowych i 29 zadań z pełnymi poleceniami, listami wymagań, podpowiedziami i rozwiązaniami.
- `/programowanie-aplikacji-internetowych/[lesson]/` — wyjaśnienia, przykłady z wynikami, typowe błędy i quiz. Zaliczenie wymaga kompletu poprawnych odpowiedzi oraz samodzielnego potwierdzenia zadania.
- Treść i pytania: `src/lib/php-course.ts`. Interfejs: `src/components/PhpCourse.tsx`.
- Przykłady uruchamia się przede wszystkim w edytorze online W3Schools Tryit, bez instalacji. Osadzenie w iframe jest blokowane przez politykę frame-ancestors W3Schools, dlatego edytor otwiera się osobno. Przy kodzie dostępne są osobne przyciski kopiowania i otwierania edytora (kod trzeba samodzielnie wkleić w miejsce całej zawartości edytora). Kopiowany jest oryginalny tekst ze znakami nowych wierszy i wcięciami; w razie problemów ze schowkiem dostępne jest pole tekstowe do ręcznego zaznaczenia i skopiowania. XAMPP pozostaje opcją. Strona nie wykonuje PHP; interaktywny podgląd pętli symuluje tylko pokazane fragmenty.
- Gość zapisuje zaliczenia PHP lokalnie (`classhub-php-completed-materials-v2`), a konto synchronizuje je przez `classhub_lessons_sync`, niezależnie od prób quizów niemieckiego.
- Wszystkie podstrony kursu są generowane statycznie i obsługują `NEXT_PUBLIC_BASE_PATH`.

### Dopasowanie do materiałów z lekcji

Kurs opracowano z 9 oryginalnych plików dodanych do katalogu głównego repozytorium (lista i zakres w `PHP_MATERIALS`). Przy każdej lekcji widnieją jej źródła. Zachowano stare adresy lekcji, ale zmieniono kolejność pętli na `while` → `do...while` → `for` → `foreach`. Nowa wersja ma osobny klucz postępu; starych zaliczeń nie usuwamy i nie uznajemy ich za zaliczenia nowego zakresu.

- Podstawy: `echo` (również wiele parametrów), `print`, komentarze, HTML, sześć typów, `var_dump()`, zmiana typu i długość napisów w bajtach.
- Zadania są autorskie, a materiały B/C wyznaczają jedynie zakres umiejętności. Każde ćwiczenie ma własny tytuł, dane i numerowaną listę wymagań (`PhpTask.steps`); polecenia nie odsyłają do plików ani poprzednich zadań. Warsztaty mają etykietę umiejętności (`focus`), nie przypisanie do konkretnego arkusza.
- Obliczenia i warunki: teoria nadal nawiązuje do materiałów; własne zadania dotyczą m.in. wycieczki, sklepu z modelami rakiet, basenu i promocji ogrodniczej. Wszystkie reguły i progi podano wprost w danym zadaniu.
- Pętle: autorskie ćwiczenia o kolejce wydruków, rakiecie, parkingu, energii bohatera, turnieju, kawiarni i kontroli notesów. Zachowano poziom materiału i opcjonalną integrację płatności z projektem.
- Uwagi do niejasności źródeł są jawne: `round()` przy wieku, artefakt „Copy” przed zmienną, brak wskazania podstawy kategorii w `zad1.txt`, reprezentacja `float` i bajty UTF-8.

`npm test` sprawdza m.in. kompletność mapowania materiałów, kolejność lekcji, liczby pytań/zadań i symulator. Opcjonalne `npm run test:php` wykonuje przykłady i rozwiązania w interpreterze PHP, porównując wynik z kursem. Domyślnie używa `php` z PATH; inny plik wykonywalny można wskazać przez `PHP_BIN`. Interpreter jest narzędziem deweloperskim — uczniowie nadal korzystają z W3Schools, bez instalacji. Pełny zapis float może zależeć od ustawień precyzji interpretera (wzorzec z arkusza C zakłada domyślny zapis PHP 8.3).

Autorskie zadania zastąpiły ćwiczenia odsyłające do numerów w dokumentach. Zachowano klucz postępu, adresy lekcji i zakres umiejętności — ta zmiana nie kasuje zaliczeń. `npm test` dodatkowo pilnuje samodzielności wszystkich 29 poleceń i obecności list wymagań; `npm run test:php` sprawdza nowe rozwiązania oraz przypadki regresji (w tym niepoprawne dane i pustą partię).

### Układy cyfrowe (rozdział 3)

`/podstawy-informatyki/uklady-cyfrowe/` — 5 lekcji: układy kombinacyjne, sumatory, multipleksery i dekodery, przerzutniki i rejestry, liczniki. Modele multipleksera 2:1, dekodera 2:4, pamięci D z EN i licznika modulo 16 działają lokalnie. Osobny klucz postępu: `classhub-pi-digital-v1`. Rozdział bramek ma 8 lekcji, w tym wyrażenia i tautologie. Razem: 3 rozdziały, 19 lekcji.

Publikacja: po zielonych testach połącz bieżący PR z `main`; workflow GitHub Pages automatycznie buduje i publikuje stronę. Sam push do gałęzi PR-a nie aktualizuje produkcji.

### Od wzoru do schematu bramek

`/podstawy-informatyki/bramki-logiczne/od-wzoru-do-schematu/` — lekcja realizacji funkcji na bramkach: symbole, kolejność działań, zasięg negacji, sygnały pośrednie i połączenia. Pięć schematów SVG z odsłanianiem kolejnych bramek i symulacją wejść, ćwiczenie rysowania na kartce ze schematem porównawczym oraz quiz. `src/lib/gate-drawing.ts` zawiera modele i układ rysunków; testy porównują wszystkie kombinacje wejść z parserem wyrażeń. Wybór bramek w ćwiczeniu jest sprawdzany automatycznie, ale rysunek na kartce wymaga samodzielnego porównania.

## Synchronizacja zaliczeń lekcji

Zaliczenia PHP i wszystkich trzech rozdziałów informatyki są zapisywane w `public.classhub_lesson_progress` i synchronizowane przez RPC `classhub_lessons_sync`. Migracja: `supabase/migrations/202612110001_classhub_lesson_progress.sql`. Bezpośredni dostęp do tabeli jest odebrany, RLS włączone, RPC weryfikuje istniejący token sesji RejHub i sam ustala `user_id`. Synchronizacja jest addytywna i idempotentna — starsze urządzenie nie usuwa nowych zaliczeń.

Goście zachowują dawne klucze lokalne. Konta mają oddzielny cache według nazwy konta, bez tokenów w kluczach. Ponowienie przy logowaniu, powrocie do okna, odzyskaniu internetu i co minutę na widocznej stronie. Nagłówek pokazuje stan i ręczne ponowienie. Starszy postęp lokalny nie ma właściciela: zalogowany użytkownik na dawnym urządzeniu wybiera „Brakuje dawnych zaliczeń…” → „Dodaj lokalne zaliczenia do mojego konta” i potwierdza. Oryginalny zapis pozostaje jako kopia. Wyniki niemieckiego nadal korzystają z osobnego mechanizmu `classhub_attempts`.

Testy `tests/lesson-sync.test.cjs` obejmują dwa urządzenia, izolację kont i gościa, import, offline, opóźnione odpowiedzi, zapis w trakcie synchronizacji i błąd pamięci. Playwright `e2e/lesson-sync.spec.ts` sprawdza integrację z UI przy mockowanym RPC — bez tworzenia prawdziwych kont testowych w produkcji.

### Funkcje w PHP i uporządkowanie przedmiotu

Przedmiot nazywa się **Programowanie aplikacji internetowych**; `/programowanie-aplikacji-internetowych/`, identyfikatory lekcji i klucz `classhub-php-completed-materials-v2` pozostają bez zmian (również w synchronizacji konta). Plan `PHP_MODULES` grupuje 15 lekcji w podstawy i warunki, pętle, funkcje oraz dotychczasowy projekt podsumowujący.

Nowe lekcje: `funkcje-podstawy`, `funkcje-parametry-return`, `funkcje-referencje`, `funkcje-typy-projekt`. Zakres oparto na **pełnej treści materiału przekazanej przez użytkownika**, nie na samym eksporcie Classroom: wbudowane/własne funkcje, definicja/wywołanie, nazewnictwo, parametry/argumenty, wartości domyślne, return/echo, wartość/referencja `&`, `...` i foreach, typy, `strict_types`, TypeError i kompletna strona HTML. Praktyczne zadanie „Koszt biletów do kina” zachowuje test 25 zł × 4 osoby = 100 zł. Pozostałe nowe zadania są autorskie. Nie publikujemy eksportu Classroom, prywatnego linku ani danych konta.

`npm run test:php` uruchamia każdy przykład w osobnym procesie PHP, co izoluje definicje funkcji i pozwala poprawnie sprawdzać `declare(strict_types=1)` na początku pliku. Porównuje widoczną treść body, pomijając head. CI sprawdza wykonanie kodu, a Playwright — nawigację, nową nazwę, cztery nowe strony na 320/375/768/1440 px i zapisywanie zaliczeń.

### Adres przedmiotu

Bieżące strony: `/programowanie-aplikacji-internetowych/` i `/programowanie-aplikacji-internetowych/[lesson]/`. Karta przedmiotu, kontynuacja nauki, spis, poprzednia i następna lekcja prowadzą do nowego adresu. Stare `/php/` i `/php/[lesson]/` są stronami zgodności: automatycznie przenoszą na właściwy nowy URL (z zachowaniem query/hash przy włączonym JS), mają fallback link i `noscript` meta refresh. Jest to przekierowanie po stronie przeglądarki, ponieważ GitHub Pages obsługuje eksport statyczny, nie reguły Next.js redirects. Strony zgodności mają noindex; identyfikatory i lokalny/chmurowy zapis zaliczeń nie zostały zmienione.

### Tablice (arrays) w PHP

`/programowanie-aplikacji-internetowych/tablice/` to osobna lekcja przed `foreach`: listy indeksowane od 0, tablice asocjacyjne, `[]` i `array()`, odczyt i zmiana, dopisywanie, `count`, `unset` bez automatycznej renumeracji, `array_values`, bezpieczny odczyt przez `??`, `isset` vs `array_key_exists`, zagnieżdżone rekordy oraz diagnozowanie przez `print_r`/`var_dump`. Zadanie ma pełne rozwiązanie i wynik; quiz ma 5 pytań. Dotychczasowe identyfikatory lekcji i klucz synchronizacji pozostają bez zmian. Łącznie: 15 lekcji, 47 pytań i 29 zadań.

### Układ samouczka

Lekcje przedmiotu mają boczny plan pogrupowany na cztery części, wyszukiwarkę
nazw/opisów tematów, oznaczenie bieżącej i zaliczonych lekcji oraz przyciski
poprzednia/następna u góry i na dole. Na szerokim ekranie dodatkowy spis
„Na tej stronie” prowadzi do poszczególnych wyjaśnień, zadania i quizu.
Na telefonie plan jest rozwijany przyciskiem; bez JavaScript pozostaje dostępny.
Źródła i wskazówki techniczne są zwinięte pod materiałem, a identyfikatory lekcji,
adresy i klucz zapisu postępu nie zmieniły się.
