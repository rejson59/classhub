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

- `/php/` — ścieżka 10 lekcji od podstaw do pętli, 30 pytań quizowych, 10 zadań z podpowiedziami i rozwiązaniami.
- `/php/[lesson]/` — wyjaśnienia, przykłady z wynikami, typowe błędy i quiz. Zaliczenie wymaga kompletu poprawnych odpowiedzi oraz samodzielnego potwierdzenia zadania.
- Treść i pytania: `src/lib/php-course.ts`. Interfejs: `src/components/PhpCourse.tsx`.
- Przykłady uruchamia się przede wszystkim w edytorze online W3Schools Tryit, bez instalacji. Przy kodzie dostępne są osobne przyciski kopiowania i otwierania edytora (kod trzeba samodzielnie wkleić w miejsce całej zawartości edytora). XAMPP pozostaje opcją. Strona nie wykonuje PHP; interaktywny podgląd pętli symuluje tylko pokazane fragmenty.
- Postęp PHP zapisuje się lokalnie (`classhub-php-completed-v1`), niezależnie od konta i dotychczasowych wyników niemieckiego. Nie wymaga zmian Supabase ani synchronizacji konta.
- Wszystkie podstrony kursu są generowane statycznie i obsługują `NEXT_PUBLIC_BASE_PATH`.
