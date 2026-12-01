# ClassHub — Deutsch Sprint

Statyczna platforma do nauki niemieckiego (lekcje, ćwiczenia, słabe punkty i podsumowanie postępów), zbudowana z Next.js i eksportowana do GitHub Pages.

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
NEXT_PUBLIC_BASE_PATH=/classhub npm run build
```

Wynik statyczny powstaje w `out/`.

## GitHub Pages

Workflow `.github/workflows/pages.yml` buduje i publikuje `out/` do GitHub Pages po zmianie na `main` lub bieżącej gałęzi integracyjnej. Ustawiony base path `/classhub` odpowiada adresowi repozytorium: `https://rejson59.github.io/classhub/`.
