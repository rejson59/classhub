# ClassHub

Statyczna platforma do nauki PHP i niemieckiego (lekcje, fiszki, ćwiczenia, słabe punkty i podsumowanie postępów), zbudowana z Next.js i eksportowana do GitHub Pages.

## Konta i zapis postępów

- Logowanie i rejestracja korzystają z tych samych kont społecznościowych co [rejhub.vercel.app](https://rejhub.vercel.app) (`community_login`, `community_register`). W oknie logowania użyj tej samej nazwy i hasła/PIN-u.
- Postępy zalogowanego użytkownika zapisują się do projektu Supabase `rejson-widgets`, w tabeli `public.classhub_attempts`, powiązanej z istniejącym `community_users.id`.
- Goście zachowują postęp tylko lokalnie w przeglądarce. Po zalogowaniu postęp konta synchronizuje się pomiędzy urządzeniami i domenami.
- Klucz Supabase w `src/lib/supabase.ts` jest kluczem publicznym `anon` (takim jak używany w istniejącym kliencie RejHub); zapis/odczyt chronią funkcje RPC sprawdzające token sesji. Klucza `service_role` nie umieszczamy w aplikacji.
- SQL migracji: `supabase/migrations/202612010001_classhub_attempts.sql`.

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

Workflow `.github/workflows/pages.yml` buduje i publikuje `out/` do GitHub Pages po zmianie na `main` lub bieżącej gałęzi integracyjnej. Ustawiony base path `/classhub` odpowiada adresowi repozytorium: `https://rejson59.github.io/classhub/`.

## Kurs PHP

- `/php/` — ścieżka 10 lekcji od podstaw do pętli, 30 pytań quizowych, 24 autorskie zadania z pełnymi poleceniami, listami wymagań, podpowiedziami i rozwiązaniami.
- `/php/[lesson]/` — wyjaśnienia, przykłady z wynikami, typowe błędy i quiz. Zaliczenie wymaga kompletu poprawnych odpowiedzi oraz samodzielnego potwierdzenia zadania.
- Treść i pytania: `src/lib/php-course.ts`. Interfejs: `src/components/PhpCourse.tsx`.
- Przykłady uruchamia się przede wszystkim w edytorze online W3Schools Tryit, bez instalacji. Przy kodzie dostępne są osobne przyciski kopiowania i otwierania edytora (kod trzeba samodzielnie wkleić w miejsce całej zawartości edytora). XAMPP pozostaje opcją. Strona nie wykonuje PHP; interaktywny podgląd pętli symuluje tylko pokazane fragmenty.
- Postęp PHP zapisuje się lokalnie (`classhub-php-completed-materials-v2`), niezależnie od konta i dotychczasowych wyników niemieckiego. Nie wymaga zmian Supabase ani synchronizacji konta.
- Wszystkie podstrony kursu są generowane statycznie i obsługują `NEXT_PUBLIC_BASE_PATH`.

### Dopasowanie do materiałów z lekcji

Kurs opracowano z 9 oryginalnych plików dodanych do katalogu głównego repozytorium (lista i zakres w `PHP_MATERIALS`). Przy każdej lekcji widnieją jej źródła. Zachowano stare adresy lekcji, ale zmieniono kolejność pętli na `while` → `do...while` → `for` → `foreach`. Nowa wersja ma osobny klucz postępu; starych zaliczeń nie usuwamy i nie uznajemy ich za zaliczenia nowego zakresu.

- Podstawy: `echo` (również wiele parametrów), `print`, komentarze, HTML, sześć typów, `var_dump()`, zmiana typu i długość napisów w bajtach.
- Zadania są autorskie, a materiały B/C wyznaczają jedynie zakres umiejętności. Każde ćwiczenie ma własny tytuł, dane i numerowaną listę wymagań (`PhpTask.steps`); polecenia nie odsyłają do plików ani poprzednich zadań. Warsztaty mają etykietę umiejętności (`focus`), nie przypisanie do konkretnego arkusza.
- Obliczenia i warunki: teoria nadal nawiązuje do materiałów; własne zadania dotyczą m.in. wycieczki, sklepu z modelami rakiet, basenu i promocji ogrodniczej. Wszystkie reguły i progi podano wprost w danym zadaniu.
- Pętle: autorskie ćwiczenia o kolejce wydruków, rakiecie, parkingu, energii bohatera, turnieju, kawiarni i kontroli notesów. Zachowano poziom materiału i opcjonalną integrację płatności z projektem.
- Uwagi do niejasności źródeł są jawne: `round()` przy wieku, artefakt „Copy” przed zmienną, brak wskazania podstawy kategorii w `zad1.txt`, reprezentacja `float` i bajty UTF-8.

`npm test` sprawdza m.in. kompletność mapowania materiałów, kolejność lekcji, liczby pytań/zadań i symulator. Opcjonalne `npm run test:php` wykonuje przykłady i rozwiązania w interpreterze PHP, porównując wynik z kursem. Domyślnie używa `php` z PATH; inny plik wykonywalny można wskazać przez `PHP_BIN`. Interpreter jest narzędziem deweloperskim — uczniowie nadal korzystają z W3Schools, bez instalacji. Pełny zapis float może zależeć od ustawień precyzji interpretera (wzorzec z arkusza C zakłada domyślny zapis PHP 8.3).

Autorskie zadania zastąpiły ćwiczenia odsyłające do numerów w dokumentach. Zachowano klucz postępu, adresy lekcji i zakres umiejętności — ta zmiana nie kasuje zaliczeń. `npm test` dodatkowo pilnuje samodzielności wszystkich 24 poleceń i obecności list wymagań; `npm run test:php` sprawdza nowe rozwiązania oraz przypadki regresji (w tym niepoprawne dane i pustą partię).
