export type PhpSection = {
  title: string;
  text: string;
  code?: string;
  output?: string;
  explanation?: string;
};
export type PhpQuestion = {
  prompt: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
};
export type PhpTask = {
  prompt: string;
  hint: string;
  solution: string;
  output: string;
};
export type PhpWorkshop = PhpTask & { title: string; source: string };
export type PhpLesson = {
  id: string;
  title: string;
  short: string;
  minutes: number;
  goals: string[];
  sources: string[];
  sections: PhpSection[];
  mistake: string;
  task: PhpTask;
  questions: PhpQuestion[];
  workshops?: PhpWorkshop[];
};

// Revision 2 follows the classroom materials. Keep old lesson URLs, but do not
// carry over completions from the previous, substantially different curriculum.
export const PHP_PROGRESS_KEY = "classhub-php-completed-materials-v2";

export const PHP_MATERIALS = [
  {
    file: "Zadanie 1.docx",
    scope:
      "Pierwszy skrypt, wizytówka, komentarze, echo/print, zmienne i typy.",
  },
  {
    file: "php-sprawdzian-wersja-b.pdf",
    scope:
      "Pizzeria, konto pracownika i serwis rowerowy — 3 zadania, 45 min, 15 pkt.",
  },
  {
    file: "php-sprawdzian-wersja-c.pdf",
    scope:
      "Kino, profil gracza i wypożyczalnia gier — 3 zadania, 45 min, 15 pkt.",
  },
  {
    file: "zad 1.docx",
    scope:
      "Bilet, sklep papierniczy i wynik sprawdzianu: warunki oraz round().",
  },
  {
    file: "zad1.txt",
    scope:
      "Osobny wariant zamówienia: RABAT10, premium, kategorie i parzystość.",
  },
  {
    file: "zad 2.docx",
    scope:
      "Pełny kalkulator TECH10: walidacja, rabaty, dostawa, kategorie i formatowanie.",
  },
  {
    file: "zad 3.docx",
    scope: "Opracowanie while, do...while, for, foreach oraz break i continue.",
  },
  {
    file: "Zad 4 a.docx",
    scope:
      "Kontrola sztuk produktu, continue, pakowanie i opcjonalne wpłaty po 50 zł.",
  },
  {
    file: "Zad 4 b.docx",
    scope:
      "Tablica zamówienia, niedostępny produkt, etykiety i wpłaty po 100 zł.",
  },
];

export const PHP_LESSONS: PhpLesson[] = [
  {
    id: "pierwszy-program",
    title: "Pierwszy skrypt, echo i print",
    short: "Znaczniki PHP, komentarze i HTML",
    minutes: 20,
    goals: [
      "Uruchamiasz przykład w W3Schools Tryit",
      "Rozróżniasz echo i print",
      "Stosujesz komentarze i znaczniki HTML",
    ],
    sources: [
      "Zadanie 1.docx",
      "php-sprawdzian-wersja-b.pdf",
      "php-sprawdzian-wersja-c.pdf",
    ],
    sections: [
      {
        title: "Bez instalacji — jak na lekcji",
        text: "Skopiuj cały przykład, otwórz edytor W3Schools, zastąp jego zawartość i kliknij Run. W zadaniach nauczyciela pojawiają się nazwy plików, np. zadanie1.php: online możesz ćwiczyć każde zadanie osobno. Jeśli masz oddać pliki, zapisz kod pod wskazaną nazwą. PHP wykonuje serwer W3Schools, a przeglądarka wyświetla wynik.",
      },
      {
        title: "Początek i koniec kodu",
        text: "<?php rozpoczyna kod, a ?> go zamyka. W plikach zawierających tylko PHP zamykający znacznik można pominąć, ale zadanie 1 z Waszego dokumentu prosi o oba znaczniki. Instrukcję kończy średnik.",
        code: '<?php\necho "Rozpoczynam naukę PHP!";\n?>',
        output: "Rozpoczynam naukę PHP!",
      },
      {
        title: "HTML w echo",
        text: "<br> oznacza nowy wiersz w przeglądarce, <h2> nagłówek, a <p> akapit. To, że w kodzie echo jest w nowej linii, samo nie tworzy odstępu na stronie. Poniżej pokazujemy tekst widoczny po wyrenderowaniu HTML, nie surowe znaczniki.",
        code: '<?php\necho "<h2>Moja wizytówka PHP</h2>";\necho "Imię: Anna<br>";\necho "Zawód: technik programista";',
        output: "Moja wizytówka PHP\nImię: Anna\nZawód: technik programista",
      },
      {
        title: "echo i print — różnica ze sprawdzianu",
        text: "echo może otrzymać kilka wyrażeń oddzielonych przecinkami. print przyjmuje jedno wyrażenie i zwraca 1; echo nie zwraca wartości. Obie konstrukcje wyświetlają dane i nie wymagają nawiasów. Kropka łączy teksty w jedno wyrażenie.",
        code: '<?php\necho "PHP", " jest ", "przydatny<br>";\nprint "Uczę się programowania";',
        output: "PHP jest przydatny\nUczę się programowania",
      },
      {
        title: "Komentarze, które nie wykonują się",
        text: "// oraz # rozpoczynają komentarz do końca wiersza. /* ... */ otacza komentarz wieloliniowy i może tymczasowo wyłączyć instrukcję. Nie usuwaj średników z aktywnych instrukcji.",
        code: '<?php\n// Informacja o wersji\necho "Wersja testowa<br>";\necho "Witaj na stronie<br>"; // Powitanie\n/*\necho "Trwają prace nad stroną<br>";\n*/',
        output: "Wersja testowa\nWitaj na stronie",
      },
    ],
    mistake:
      'Nie myl przecinka w echo z kropką łączenia tekstów. print "A", "B" jest błędne; print "A" . "B" jest poprawne.',
    task: {
      prompt:
        "Wykonaj zadania 1, 3, 6 i 8 z „Zadanie 1.docx”: wypisz tekst startowy i nagłówek wizytówki, dodaj komentarz, wypisz PHP jest przydatny jednym echo z kilkoma parametrami i Uczę się programowania przez print. Wyłącz dodatkowy komunikat komentarzem wieloliniowym.",
      hint: "Użyj <?php i ?>, echo z przecinkami, print oraz /* ... */.",
      solution:
        '<?php\n// Pierwszy skrypt\necho "Rozpoczynam naukę PHP!<br>";\necho "<h2>Moja wizytówka PHP</h2>";\necho "PHP", " jest ", "przydatny<br>";\nprint "Uczę się programowania";\n/* echo "Trwają prace nad stroną"; */\n?>',
      output:
        "Rozpoczynam naukę PHP!\nMoja wizytówka PHP\nPHP jest przydatny\nUczę się programowania",
    },
    questions: [
      {
        prompt:
          "Która konstrukcja może wyświetlić kilka parametrów oddzielonych przecinkami?",
        options: ["Tylko print", "echo", "Obie"],
        answer: 1,
        explanation: "echo przyjmuje kilka parametrów, print jedno wyrażenie.",
      },
      {
        prompt: "Jaką wartość zwraca print?",
        options: ["1", "Nie zwraca wartości", "Zawsze wyświetlany tekst"],
        answer: 0,
        explanation: "print zwraca 1; echo nie zwraca wartości.",
      },
      {
        prompt: "Co zobaczysz w przeglądarce?",
        options: ["AB", "A B", "A i B w dwóch wierszach"],
        answer: 2,
        explanation: "Znacznik <br> tworzy nowy wiersz.",
        code: 'echo "A<br>";\nprint "B";',
      },
    ],
  },
  {
    id: "zmienne",
    title: "Zmienne, sześć typów i var_dump()",
    short: "Diagnozuj dane jak w arkuszach B i C",
    minutes: 25,
    goals: [
      "Tworzysz poprawne nazwy i przypisania",
      "Rozpoznajesz string, int, float, bool, array i null",
      "Czytasz wynik var_dump() i zmianę typu",
    ],
    sources: [
      "Zadanie 1.docx",
      "php-sprawdzian-wersja-b.pdf",
      "php-sprawdzian-wersja-c.pdf",
    ],
    sections: [
      {
        title: "Znak $, nazwa i przypisanie",
        text: "Nazwa zaczyna się od $, potem litery lub podkreślenia; dalej mogą być cyfry. Spacje i cyfra na początku są niedozwolone. $imie i $Imie to różne zmienne. Znak = przypisuje wartość, nie porównuje. Zmienne trzeba zdefiniować przed odczytem.",
        code: '<?php\n$imie = "Anna";\n$zawod = "technik programista";\n$klasa = 3;\necho "Imię: " . $imie . "<br>";\necho "Zawód: " . $zawod . "<br>";\necho "Klasa: " . $klasa;',
        output: "Imię: Anna\nZawód: technik programista\nKlasa: 3",
      },
      {
        title: "Sześć typów z materiałów",
        text: 'string to tekst, int liczba całkowita, float liczba zmiennoprzecinkowa, bool true/false, array tablica, a null oznacza brak wartości. NULL i null są równoważne. Ułamki zapisujemy z kropką. Tekst "8" ma inny typ niż liczba 8.',
        code: '<?php\n$nazwa = "PHP";\n$wersja = 8;\n$cena = 19.99;\n$aktywny = true;\n$tematy = ["składnia", "zmienne", "typy danych"];\n$brak = NULL;\nvar_dump($nazwa);\necho "<br>";\nvar_dump($wersja);\necho "<br>";\nvar_dump($cena);\necho "<br>";\nvar_dump($aktywny);\necho "<br>";\nvar_dump($brak);',
        output: 'string(3) "PHP"\nint(8)\nfloat(19.99)\nbool(true)\nNULL',
        explanation:
          "Tablicę sprawdzisz w następnym przykładzie. var_dump() pokazuje typ i wartość — echo nie nadaje się do pełnej diagnostyki, np. false wyświetla pusty tekst.",
      },
      {
        title: "Tablica i jej indeksy",
        text: "Elementy tablicy zapisujemy w [ ] i rozdzielamy przecinkami. Pierwszy automatyczny indeks to 0. var_dump() ujawnia indeksy i typ każdego elementu. Znaczniki <pre> zachowują układ wyniku w przeglądarce.",
        code: '<?php\n$uprawnienia = ["HTML", "CSS", "PHP"];\necho "<pre>";\nvar_dump($uprawnienia);\necho "</pre>";',
        output:
          'array(3) {\n  [0]=>\n  string(4) "HTML"\n  [1]=>\n  string(3) "CSS"\n  [2]=>\n  string(3) "PHP"\n}',
      },
      {
        title: "Typ może się zmienić",
        text: "PHP jest dynamicznie typowane: typ zmiennej wynika z aktualnej wartości. W zadaniach B i C trzeba pokazać zmianę typu tej samej zmiennej. Przypisanie łańcuchowe pozwala nadać jedną wartość kilku zmiennym.",
        code: '<?php\n$x = 100;\nvar_dump($x);\necho "<br>";\n$x = "offline";\nvar_dump($x);\n$status1 = $status2 = $status3 = "zaliczone";',
        output: 'int(100)\nstring(7) "offline"',
      },
      {
        title: "Bajty to nie zawsze znaki",
        text: "Liczba przy string w var_dump() to długość w bajtach. W UTF-8 polskie litery mogą zajmować więcej niż jeden bajt: „wyścigi” ma 7 znaków, ale 8 bajtów. Podobnie strlen() liczy bajty, nie znaki Unicode.",
        code: '<?php\nvar_dump("wyścigi");',
        output: 'string(8) "wyścigi"',
      },
    ],
    mistake:
      "Nie poprawiaj string(8) dla „wyścigi” na string(7). To nie błąd PHP. Natomiast $kolor i $Kolor naprawdę oznaczają inne zmienne.",
    task: {
      prompt:
        'Odtwórz profil gracza z wersji C, zad. 2: $poziom = 17, $czasGry = 13.5, $nick = "Zorro_77", $premium = true, $gatunki = ["strategia", "przygodowa", "wyścigi"], $haslo = NULL. Wywołaj var_dump() dla każdej zmiennej. Pokaż zmianę $x ze 100 na "offline". Zachowaj wynik do porównania.',
      hint: "Otocz diagnostykę znacznikami <pre>. Nie używaj pętli — to sprawdzian z samych podstaw.",
      solution:
        '<?php\n$poziom = 17;\n$czasGry = 13.5;\n$nick = "Zorro_77";\n$premium = true;\n$gatunki = ["strategia", "przygodowa", "wyścigi"];\n$haslo = NULL;\necho "<pre>";\nvar_dump($poziom);\nvar_dump($czasGry);\nvar_dump($nick);\nvar_dump($premium);\nvar_dump($gatunki);\nvar_dump($haslo);\n$x = 100;\nvar_dump($x);\n$x = "offline";\nvar_dump($x);\necho "</pre>";',
      output:
        'int(17)\nfloat(13.5)\nstring(8) "Zorro_77"\nbool(true)\narray(3) {\n  [0]=>\n  string(9) "strategia"\n  [1]=>\n  string(10) "przygodowa"\n  [2]=>\n  string(8) "wyścigi"\n}\nNULL\nint(100)\nstring(7) "offline"',
    },
    questions: [
      {
        prompt: "Jaki typ ma NULL?",
        options: ["string", "bool", "null"],
        answer: 2,
        explanation: "NULL oznacza brak wartości, a nie pusty napis.",
      },
      {
        prompt: "Co pokazuje liczba 8 w string(8) dla „wyścigi”?",
        options: ["Liczbę bajtów", "Numer zmiennej", "Liczbę liter"],
        answer: 0,
        explanation: "UTF-8: ś zajmuje dwa bajty, więc 7 znaków daje 8 bajtów.",
      },
      {
        prompt: "Co pokaże ostatnie var_dump()?",
        options: ["int(12)", 'string(5) "biuro"', "Błąd zmiany typu"],
        answer: 1,
        explanation: "Po ponownym przypisaniu zmienna zawiera tekst.",
        code: '$x = 12;\n$x = "biuro";\nvar_dump($x);',
      },
    ],
    workshops: [
      {
        prompt:
          'Wersja B, zad. 2: utwórz $numer = 48, $srednia = 4.75, $login = "mkowalski", $aktywny = false, $uprawnienia = ["HTML", "CSS", "PHP"], $komentarz = NULL. Sprawdź wszystkie typy i zmień $x z 12 na "biuro".',
        hint: "Każda zmienna wymaga osobnego var_dump().",
        solution:
          '<?php\n$numer = 48;\n$srednia = 4.75;\n$login = "mkowalski";\n$aktywny = false;\n$uprawnienia = ["HTML", "CSS", "PHP"];\n$komentarz = NULL;\necho "<pre>";\nvar_dump($numer);\nvar_dump($srednia);\nvar_dump($login);\nvar_dump($aktywny);\nvar_dump($uprawnienia);\nvar_dump($komentarz);\n$x = 12;\nvar_dump($x);\n$x = "biuro";\nvar_dump($x);\necho "</pre>";',
        output:
          'int(48)\nfloat(4.75)\nstring(9) "mkowalski"\nbool(false)\narray(3) {\n  [0]=>\n  string(4) "HTML"\n  [1]=>\n  string(3) "CSS"\n  [2]=>\n  string(3) "PHP"\n}\nNULL\nint(12)\nstring(5) "biuro"',
        title: "Konto pracownika — wersja B",
        source: "php-sprawdzian-wersja-b.pdf",
      },
    ],
  },
  {
    id: "tekst",
    title: "Tekst, HTML i funkcje tekstowe",
    short: "Wizytówka, pizzeria i rezerwacja kina",
    minutes: 25,
    goals: [
      "Łączysz tekst kropką i używasz interpolacji",
      "Budujesz HTML przez echo i print",
      "Stosujesz strlen() i strtoupper()",
    ],
    sources: [
      "Zadanie 1.docx",
      "php-sprawdzian-wersja-b.pdf",
      "php-sprawdzian-wersja-c.pdf",
      "zad 2.docx",
    ],
    sections: [
      {
        title: "Kropka czy zmienna w tekście?",
        text: "W podwójnym cudzysłowie PHP podstawia wartość zmiennej. Apostrofy zachowują dosłowny tekst — zmienną trzeba dokleić kropką. Obie metody są wymagane na sprawdzianie. Plus nie służy do łączenia napisów.",
        code: '<?php\n$jezyk = "PHP";\necho "Uczę się $jezyk<br>";\necho \'Uczę się \' . $jezyk;',
        output: "Uczę się PHP\nUczę się PHP",
      },
      {
        title: "Kilka parametrów echo w praktyce",
        text: "Przecinki rozdzielają parametry echo. Nie są dodawane do wyniku. Jeśli ma pojawić się spacja, przecinek albo ukośnik, musi być częścią tekstu. print przyjmuje jedno wyrażenie zbudowane np. kropkami.",
        code: '<?php\n$rzad = 7;\necho "Rząd: ", $rzad, ", miejsce: ", 15, "<br>";\nprint \'Bilet zarezerwowany\';',
        output: "Rząd: 7, miejsce: 15\nBilet zarezerwowany",
      },
      {
        title: "Długość i normalizacja kodu rabatowego",
        text: "strlen($tekst) liczy bajty. W szkolnym kalkulatorze służy do prostego testu długości nazwiska; nie jest pełną walidacją imienia. strtoupper() zamienia litery ASCII na wielkie, co wystarcza dla kodu tech10. Nie zakładaj pełnej obsługi polskich liter przez tę funkcję.",
        code: '<?php\n$kodRabatowy = "tech10";\n$kodRabatowy = strtoupper($kodRabatowy);\necho $kodRabatowy . "<br>";\necho strlen("Anna");',
        output: "TECH10\n4",
      },
      {
        title: "Poprawianie błędów z pierwszej karty",
        text: "W zadaniu z Janem brakuje $, średników i cudzysłowów wokół PHP, a $Imie ma złą wielkość litery. Naprawiaj najpierw składnię, potem nazwy. Poniżej poprawna wersja — porównaj ją z zadaniem 5.",
        code: '<?php\n$imie = "Jan";\n$jezyk = "PHP";\necho "$imie poznaje $jezyk";',
        output: "Jan poznaje PHP",
      },
    ],
    mistake:
      "Nie wklejaj danych użytkownika do prawdziwej strony bez zabezpieczeń. Tutaj ćwiczymy wyłącznie stałe dane z arkuszy; obsługa formularzy i bezpieczeństwo są poza tym zakresem.",
    task: {
      prompt:
        "Wykonaj mini-projekt wizytowka.php z „Zadanie 1.docx”, zad. 12: komentarz wieloliniowy, $imie, $zawod, $jezyk, $rokNauki, $aktywny, nagłówek h2, osobne wiersze, echo i print oraz var_dump() dla dwóch ostatnich zmiennych.",
      hint: "Dane możesz przyjąć jak we wzorze: Anna, technik programista, PHP, 3, true.",
      solution:
        '<?php\n/* Wizytówka programisty — Anna */\n$imie = "Anna";\n$zawod = "technik programista";\n$jezyk = "PHP";\n$rokNauki = 3;\n$aktywny = true;\necho "<h2>Wizytówka programisty</h2>";\necho "Imię: $imie<br>";\nprint \'Zawód: \' . $zawod . \'<br>\';\necho "Język: $jezyk<br>";\necho "Rok nauki: $rokNauki<br>";\nvar_dump($rokNauki);\necho "<br>";\nvar_dump($aktywny);',
      output:
        "Wizytówka programisty\nImię: Anna\nZawód: technik programista\nJęzyk: PHP\nRok nauki: 3\nint(3)\nbool(true)",
    },
    questions: [
      {
        prompt: "Co wypisze kod?",
        options: ["PHP", "Uczę się PHP", "Uczę się $jezyk"],
        answer: 2,
        explanation: "W apostrofach zmienna nie jest interpolowana.",
        code: "$jezyk = 'PHP';\necho 'Uczę się $jezyk';",
      },
      {
        prompt: "Po co w zadaniu używamy strtoupper($kodRabatowy)?",
        options: [
          "Aby otrzymać TECH10 z tech10",
          "Aby obliczyć rabat",
          "Aby policzyć znaki",
        ],
        answer: 0,
        explanation: "Funkcja ujednolica wielkość liter przed porównaniem.",
      },
      {
        prompt: "Który zapis print jest poprawny?",
        options: [
          "print 'Cześć, ', $imie;",
          "print 'Cześć, ' . $imie;",
          "print = $imie;",
        ],
        answer: 1,
        explanation: "print przyjmuje jedno wyrażenie; kropka łączy fragmenty.",
      },
    ],
    workshops: [
      {
        prompt:
          "Wersja B, zad. 1: odtwórz zamówienie w pizzerii. Dane: Marek, Pod Mostem, capriciosa, ocena 4. Zastosuj echo z interpolacją, echo z wieloma parametrami i print z apostrofami oraz kropką.",
        hint: "Nazwy zmiennych: $klient, $pizzeria, $pizza, $ocena.",
        solution:
          '<?php\n$klient = "Marek";\n$pizzeria = "Pod Mostem";\n$pizza = "capriciosa";\n$ocena = 4;\necho "<h2>Zamówienie pizzy</h2>";\necho "<p>Klient: $klient</p>";\necho "<p>Pizzeria: $pizzeria, pizza: $pizza</p>";\necho "Ocena: ", $ocena, "/5", "<br>";\nprint \'<p>Status: zamówienie przyjęte, smacznego, \' . $klient . \'!</p>\';',
        output:
          "Zamówienie pizzy\nKlient: Marek\nPizzeria: Pod Mostem, pizza: capriciosa\nOcena: 4/5\nStatus: zamówienie przyjęte, smacznego, Marek!",
        title: "Zamówienie w pizzerii — wersja B",
        source: "php-sprawdzian-wersja-b.pdf",
      },
      {
        prompt:
          "Wersja C, zad. 1: odtwórz bilet do kina. Dane: Katarzyna, Luna, Nocny pociąg, rząd 7, miejsce 15. Użyj wszystkich trzech metod wyświetlania wymaganych w arkuszu.",
        hint: "Przyjmij $widz, $kino, $film i $rzad. Ostatni komunikat ma używać print z kropką.",
        solution:
          '<?php\n$widz = "Katarzyna";\n$kino = "Luna";\n$film = "Nocny pociąg";\n$rzad = 7;\necho "<h2>Bilet na seans</h2>";\necho "<p>Widz: $widz</p>";\necho "<p>Kino: $kino, film: $film</p>";\necho "Rząd: ", $rzad, ", miejsce: ", 15, "<br>";\nprint \'<p>Bilet zarezerwowany, do zobaczenia, \' . $widz . \'!</p>\';',
        output:
          "Bilet na seans\nWidz: Katarzyna\nKino: Luna, film: Nocny pociąg\nRząd: 7, miejsce: 15\nBilet zarezerwowany, do zobaczenia, Katarzyna!",
        title: "Rezerwacja kina — wersja C",
        source: "php-sprawdzian-wersja-c.pdf",
      },
    ],
  },
  {
    id: "operatory",
    title: "Obliczenia i funkcje matematyczne",
    short: "Koszt, procenty, round() i formatowanie kwot",
    minutes: 30,
    goals: [
      "Obliczasz wartość zamówienia i rabat",
      "Rozróżniasz round() od number_format()",
      "Używasz %, +=, ++ i podstawowych funkcji",
    ],
    sources: [
      "zad 1.docx",
      "zad 2.docx",
      "zad1.txt",
      "php-sprawdzian-wersja-b.pdf",
      "php-sprawdzian-wersja-c.pdf",
    ],
    sections: [
      {
        title: "Cena razy liczba sztuk",
        text: "Operatory +, -, *, / to podstawowe działania. Mnożenie i dzielenie wykonują się przed dodawaniem; nawiasy zmieniają kolejność. Procent zapisujemy jako ułamek: 20% = 0.20. Nie dziel przez zero.",
        code: '<?php\n$cenaBiletu = 30;\n$rabat = $cenaBiletu * 0.20;\n$doZaplaty = $cenaBiletu - $rabat;\necho $doZaplaty . " zł";',
        output: "24 zł",
      },
      {
        title: "round() oblicza, number_format() wyświetla",
        text: 'round($wartosc, 2) zaokrągla liczbę do dwóch miejsc. Nie gwarantuje wyświetlenia dwóch cyfr. number_format($kwota, 2, ",", " ") daje tekst do prezentacji: przecinek dziesiętny i spację tysięcy. Obliczenia rób na liczbach, nie na sformatowanych napisach.',
        code: '<?php\n$wartosc = 189.90 * 3;\n$kwotaRabatu = round($wartosc * 0.10, 2);\necho number_format($wartosc, 2, ",", " ") . " zł<br>";\necho number_format($kwotaRabatu, 2, ",", " ") . " zł";',
        output: "569,70 zł\n56,97 zł",
      },
      {
        title: "min(), max(), abs(), sqrt()",
        text: "Funkcja pobiera argumenty w nawiasach i zwraca wynik. min wybiera najmniejszą wartość, max największą, abs wartość bezwzględną, sqrt pierwiastek kwadratowy z nieujemnej liczby. To funkcje wymienione we wstępie do kalkulatora; nie musisz wciskać wszystkich do każdego rozwiązania.",
        code: '<?php\necho min(8, 3, 5) . "<br>";\necho max(8, 3, 5) . "<br>";\necho abs(-7) . "<br>";\necho sqrt(81);',
        output: "3\n8\n7\n9",
      },
      {
        title: "Reszta z dzielenia i liczniki",
        text: "% zwraca resztę z dzielenia liczb całkowitych. $n % 2 === 0 sprawdza parzystość. $suma += $cena oznacza dodanie ceny do sumy. Samodzielne $ile++ zwiększa licznik o 1, a $ile-- zmniejsza o 1.",
        code: '<?php\n$liczba = 5;\necho ($liczba % 2) . "<br>";\n$suma = 0;\n$suma += 40;\n$suma += 40;\necho $suma;',
        output: "1\n80",
      },
      {
        title: "Dlaczego float nie zachowuje zer?",
        text: "19.90 jest liczbą, nie sformatowaną ceną, więc echo może pokazać 19.9. Ułamki dziesiętne nie zawsze mają dokładny zapis binarny: w PHP 8.3 var_dump(19.90 * 3) może pokazać 59.699999999999996. To temat z wersji C; dokładny zapis zależy też od ustawień precyzji. Do wyświetlania kwot użyj number_format().",
      },
    ],
    mistake:
      "Operator % nie służy do obliczania procentowego rabatu. Rabat 10% to $wartosc * 0.10; modulo służy m.in. do testu parzystości.",
    task: {
      prompt:
        "„zad 1.docx”, zad. 3: dla Anny Nowak oblicz procent 14 punktów z 20. Na razie wypisz ucznia, punkty i wynik zaokrąglony round() do pełnej liczby; warunek zaliczenia dodasz w następnej lekcji.",
      hint: "Procent = zdobyte / maksymalne * 100; maksymalne punkty muszą być większe od 0.",
      solution:
        '<?php\n// Wynik sprawdzianu\n$uczen = "Anna Nowak";\n$zdobytePunkty = 14;\n$maksymalnePunkty = 20;\n$procent = round($zdobytePunkty / $maksymalnePunkty * 100);\necho "Uczeń: " . $uczen . "<br>";\necho "Punkty: " . $zdobytePunkty . " z " . $maksymalnePunkty . "<br>";\necho "Wynik: " . $procent . "%";',
      output: "Uczeń: Anna Nowak\nPunkty: 14 z 20\nWynik: 70%",
    },
    questions: [
      {
        prompt: "Jak obliczyć rabat 10%?",
        options: ["$wartosc % 10", "$wartosc * 0.10", "$wartosc / 0.10"],
        answer: 1,
        explanation:
          "Procent zamieniamy na ułamek; % oznacza resztę z dzielenia.",
      },
      {
        prompt: "Co zagwarantuje widoczny zapis 19,90?",
        options: [
          "echo 19.90",
          "round(19.90, 2)",
          'number_format(19.90, 2, ",", " ")',
        ],
        answer: 2,
        explanation:
          "number_format formatuje wynik jako tekst z ustaloną liczbą miejsc.",
      },
      {
        prompt: "Ile wynosi abs(-7) + sqrt(81)?",
        options: ["16", "2", "-16"],
        answer: 0,
        explanation:
          "Wartość bezwzględna to 7, pierwiastek to 9. Suma wynosi 16.",
      },
    ],
    workshops: [
      {
        prompt:
          'Wersja B, zad. 3: $cenaUslugi = 39.90, $liczbaUslug = 2, $uslugi = ["przegląd", "wyregulowanie hamulców", "wycentrowanie koła"], $uwagi = NULL. Wyświetl usługę z indeksu 0 i rachunek, potem var_dump() wartości, tablicy i uwag.',
        hint: "Nazwę usługi doklej kropką, pozostałe zmienne wstaw w podwójny cudzysłów.",
        solution:
          '<?php\n$cenaUslugi = 39.90;\n$liczbaUslug = 2;\n$wartosc = $cenaUslugi * $liczbaUslug;\n$uslugi = ["przegląd", "wyregulowanie hamulców", "wycentrowanie koła"];\n$uwagi = NULL;\necho "<h3>Serwis rowerowy</h3>";\necho "<p>Usługa: " . $uslugi[0] . ", cena: $cenaUslugi zł, liczba: $liczbaUslug</p>";\necho "<p>Do zapłaty: $wartosc zł</p>";\necho "<pre>";\nvar_dump($wartosc);\nvar_dump($uslugi);\nvar_dump($uwagi);\necho "</pre>";',
        output:
          'Serwis rowerowy\nUsługa: przegląd, cena: 39.9 zł, liczba: 2\nDo zapłaty: 79.8 zł\nfloat(79.8)\narray(3) {\n  [0]=>\n  string(9) "przegląd"\n  [1]=>\n  string(23) "wyregulowanie hamulców"\n  [2]=>\n  string(19) "wycentrowanie koła"\n}\nNULL',
        title: "Serwis rowerowy — wersja B",
        source: "php-sprawdzian-wersja-b.pdf",
      },
      {
        prompt:
          'Wersja C, zad. 3: oblicz koszt wypożyczenia gry Dixit na 3 dni po 19.90 zł. Utwórz tablicę ["Dixit", "Azul", "Kaskadia"] i $rezerwacja = NULL. Wyświetl rachunek i diagnostykę wartości, tablicy oraz rezerwacji.',
        hint: "Porównaj czytelne echo z pełną precyzją float w var_dump().",
        solution:
          '<?php\n$stawkaZaDzien = 19.90;\n$liczbaDni = 3;\n$wartosc = $stawkaZaDzien * $liczbaDni;\n$gry = ["Dixit", "Azul", "Kaskadia"];\n$rezerwacja = NULL;\necho "<h3>Wypożyczalnia gier planszowych</h3>";\necho "<p>Gra: " . $gry[0] . ", stawka: $stawkaZaDzien zł, dni: $liczbaDni</p>";\necho "<p>Do zapłaty: $wartosc zł</p>";\necho "<pre>";\nvar_dump($wartosc);\nvar_dump($gry);\nvar_dump($rezerwacja);\necho "</pre>";',
        output:
          'Wypożyczalnia gier planszowych\nGra: Dixit, stawka: 19.9 zł, dni: 3\nDo zapłaty: 59.7 zł\nfloat(59.699999999999996)\narray(3) {\n  [0]=>\n  string(5) "Dixit"\n  [1]=>\n  string(4) "Azul"\n  [2]=>\n  string(8) "Kaskadia"\n}\nNULL',
        title: "Wypożyczalnia gier — wersja C",
        source: "php-sprawdzian-wersja-c.pdf",
      },
    ],
  },
  {
    id: "warunki",
    title: "Warunki i kalkulator zamówienia",
    short: "if, elseif, else, &&, || i testowanie progów",
    minutes: 45,
    goals: [
      "Łączysz porównania i warunki logiczne",
      "Nie naliczasz ceny przy błędnych danych",
      "Rozwiązujesz zadania o rabacie, dostawie i kategorii",
    ],
    sources: ["zad 1.docx", "zad 2.docx", "zad1.txt"],
    sections: [
      {
        title: "if...else na przykładzie biletu",
        text: "if wykonuje blok przy prawdziwym warunku, a else obsługuje przeciwny przypadek. < i > oznaczają nierówności ostre, >= i <= uwzględniają granicę. Dla wieku 18 lat warunek $wiek < 18 jest już fałszywy.",
        code: '<?php\n$imie = "Kacper";\n$wiek = 17;\n$cenaBiletu = 30;\nif ($wiek < 18) {\n    $rabat = 0.20;\n} else {\n    $rabat = 0;\n}\n$cenaPoRabacie = round($cenaBiletu - $cenaBiletu * $rabat, 2);\necho "Klient: " . $imie . "<br>";\necho "Przyznano rabat: " . ($rabat * 100) . "%<br>";\necho "Cena biletu: " . $cenaPoRabacie . " zł";',
        output: "Klient: Kacper\nPrzyznano rabat: 20%\nCena biletu: 24 zł",
        explanation:
          "W „zad 1.docx” pojawia się polecenie round() do wieku, choć podany wiek 17 jest już całkowity. Nie zaokrąglamy wieku przed sprawdzeniem pełnoletności — mogłoby to zmienić decyzję np. dla 17.6. round() stosujemy tu do ceny; na lekcji warto doprecyzować to polecenie.",
      },
      {
        title: "Przypisanie, równość i identyczność",
        text: "= przypisuje. == porównuje z możliwą konwersją typów. === wymaga tej samej wartości i typu. != i !== oznaczają odpowiednio brak równości i identyczności. Kod rabatowy z zad1.txt ma być identyczny z RABAT10, więc używamy ===.",
        code: '<?php\n$kod = "RABAT10";\nif ($kod === "RABAT10") {\n    echo "Poprawny kod";\n}',
        output: "Poprawny kod",
      },
      {
        title: "&&, || i !",
        text: "&& wymaga spełnienia obu warunków, || przynajmniej jednego, a ! zaprzecza. W kalkulatorze rabat 10% wymaga poprawnego kodu ORAZ wartości co najmniej 500 zł. Dopiero jeśli to nie pasuje, elseif sprawdza stałego klienta LUB co najmniej 5 sztuk. Rabaty się nie sumują.",
        code: '<?php\n$kod = "TECH10";\n$wartosc = 569.70;\n$stalyKlient = true;\n$ilosc = 3;\nif ($kod === "TECH10" && $wartosc >= 500) {\n    echo "Rabat 10%";\n} elseif ($stalyKlient || $ilosc >= 5) {\n    echo "Rabat 5%";\n} else {\n    echo "Brak rabatu";\n}',
        output: "Rabat 10%",
      },
      {
        title: "Walidacja i dostępność przed obliczeniami",
        text: "Jeśli dane są błędne, wyświetl błąd. Jeśli ilość przekracza stan magazynowy, poinformuj o braku produktu. Dopiero blok else powinien liczyć rabat i cenę. Dzięki temu nie wykonasz pozostałych obliczeń po samym komunikacie o błędzie. Do tej konstrukcji nie potrzebujesz exit ani funkcji własnych.",
      },
      {
        title: "Progi i testy z zad 2",
        text: "Dostawę sprawdzamy od ceny po rabacie: >= 500 oznacza darmową. Kategorię ustalamy od ceny końcowej: > 1000 premium, 500–1000 duże, poniżej 500 standardowe. Sprawdź granice 500 i 1000 oraz ilość 10, błędny kod, stałego klienta, cenę 0 i ilość 0. Dla danych z arkusza: 569.70 − 56.97 = 512.73, dostawa 0.",
      },
      {
        title: "Nie mieszaj dwóch zestawów reguł",
        text: "zad1.txt i zad 2.docx to osobne zadania: inne progi rabatowe (200/500), dostawy (250/500), opłaty (15/19.99) i kategorie. W zad1.txt słowo Copy przed $productName to artefakt kopiowania, nie PHP. Nie przepisuj go. Ten plik nie precyzuje podstawy kategorii — w naszym rozwiązaniu jawnie przyjmujemy końcową kwotę do zapłaty.",
      },
    ],
    mistake:
      "Samo echo błędu nie zatrzymuje kolejnych instrukcji. Umieść kalkulator w else. Po if (warunek) nie stawiaj średnika.",
    task: {
      prompt:
        "Rozwiąż pełne „zad 2.docx”: kalkulator zamówienia Anny Kowalskiej (189.90 zł × 3 szt., stan 8, kod tech10, stały klient). Uwzględnij walidację, brak towaru, rabaty 10/5/0%, dostawę, kategorie oraz number_format(). Zmień dane dla wszystkich przypadków testowych podanych w materiale.",
      hint: "Zacznij od walidacji i stanu magazynu, potem w else oblicz wartość → rabat → cenę po rabacie → dostawę → cenę końcową → kategorię.",
      solution:
        '<?php\n// Kalkulator zamówienia — dane do testowania\n$imieNazwisko = "Anna Kowalska";\n$nazwaProduktu = "Klawiatura mechaniczna";\n$cenaJednostkowa = 189.90;\n$ilosc = 3;\n$stanMagazynowy = 8;\n$kodRabatowy = "tech10";\n$stalyKlient = true;\n\nif (strlen($imieNazwisko) < 3 || $cenaJednostkowa <= 0 || $ilosc <= 0) {\n    echo "Błąd: podano nieprawidłowe dane zamówienia.";\n} elseif ($ilosc > $stanMagazynowy) {\n    echo "Nie można zrealizować zamówienia. Brak wymaganej liczby produktów.";\n} else {\n    $wartoscProduktow = round($cenaJednostkowa * $ilosc, 2);\n    $kodRabatowy = strtoupper($kodRabatowy);\n    if ($kodRabatowy === "TECH10" && $wartoscProduktow >= 500) {\n        $procentRabatu = 0.10;\n    } elseif ($stalyKlient || $ilosc >= 5) {\n        $procentRabatu = 0.05;\n    } else {\n        $procentRabatu = 0;\n    }\n    $kwotaRabatu = round($wartoscProduktow * $procentRabatu, 2);\n    $cenaPoRabacie = round($wartoscProduktow - $kwotaRabatu, 2);\n    if ($cenaPoRabacie >= 500) {\n        $dostawa = 0;\n    } else {\n        $dostawa = 19.99;\n    }\n    $cenaKoncowa = round($cenaPoRabacie + $dostawa, 2);\n    if ($cenaKoncowa > 1000) {\n        $kategoria = "Zamówienie premium";\n    } elseif ($cenaKoncowa >= 500 && $cenaKoncowa <= 1000) {\n        $kategoria = "Duże zamówienie";\n    } else {\n        $kategoria = "Zamówienie standardowe";\n    }\n    echo "PODSUMOWANIE ZAMÓWIENIA<br>";\n    echo "Klient: " . $imieNazwisko . "<br>";\n    echo "Produkt: " . $nazwaProduktu . "<br>";\n    echo "Cena jednostkowa: " . number_format($cenaJednostkowa, 2, ",", " ") . " zł<br>";\n    echo "Liczba sztuk: " . $ilosc . "<br>";\n    echo "Wartość produktów: " . number_format($wartoscProduktow, 2, ",", " ") . " zł<br>";\n    echo "Rabat: " . ($procentRabatu * 100) . "%<br>";\n    echo "Kwota rabatu: " . number_format($kwotaRabatu, 2, ",", " ") . " zł<br>";\n    echo "Dostawa: " . number_format($dostawa, 2, ",", " ") . " zł<br>";\n    echo "Do zapłaty: " . number_format($cenaKoncowa, 2, ",", " ") . " zł<br>";\n    echo "Kategoria: " . $kategoria;\n}',
      output:
        "PODSUMOWANIE ZAMÓWIENIA\nKlient: Anna Kowalska\nProdukt: Klawiatura mechaniczna\nCena jednostkowa: 189,90 zł\nLiczba sztuk: 3\nWartość produktów: 569,70 zł\nRabat: 10%\nKwota rabatu: 56,97 zł\nDostawa: 0,00 zł\nDo zapłaty: 512,73 zł\nKategoria: Duże zamówienie",
    },
    questions: [
      {
        prompt:
          "Poprawny kod i zamówienie za 600 zł, stały klient. Jaki rabat z zad 2?",
        options: ["15%", "10%", "5%"],
        answer: 1,
        explanation:
          "Pierwszy warunek pasuje. elseif nie zostanie wykonany, więc rabaty się nie sumują.",
      },
      {
        prompt: "Kiedy dostawa w zad 2 jest darmowa?",
        options: [
          "Gdy cena przed rabatem >= 500",
          "Zawsze dla stałego klienta",
          "Gdy cena po rabacie >= 500",
        ],
        answer: 2,
        explanation: "Nie mieszaj tych zasad z innym zestawem z zad1.txt.",
      },
      {
        prompt: "Jak powstrzymać obliczenia po błędzie danych bez exit?",
        options: [
          "Wykonać je wyłącznie w else po kontroli danych i stanu",
          "Dodać drugie echo",
          "Zastąpić && operatorem +",
        ],
        answer: 0,
        explanation:
          "Rozgałęzienia rozdzielają ścieżkę błędu od obliczania ceny.",
      },
    ],
    workshops: [
      {
        prompt:
          "„zad 1.docx”, zad. 2: Zeszyt w kratkę po 7.50 zł, 8 sztuk. Darmowa dostawa od 50 zł, inaczej dolicz 10 zł. Wyświetl produkt, ilość, wartość, informację o dostawie i kwotę końcową. Przetestuj też 4 sztuki.",
        hint: "Koszt dostawy zapisz w zmiennej; do obliczeń nie wpisuj gotowego wyniku 60.",
        solution:
          '<?php\n// Sklep papierniczy\n$nazwaProduktu = "Zeszyt w kratkę";\n$cena = 7.50;\n$liczbaSztuk = 8;\n$wartosc = round($cena * $liczbaSztuk, 2);\nif ($wartosc >= 50) {\n    $dostawa = 0;\n    $komunikat = "Otrzymujesz darmową dostawę.";\n} else {\n    $dostawa = 10;\n    $komunikat = "Koszt dostawy wynosi 10 zł.";\n}\n$doZaplaty = round($wartosc + $dostawa, 2);\necho "Produkt: " . $nazwaProduktu . "<br>";\necho "Liczba sztuk: " . $liczbaSztuk . "<br>";\necho "Wartość produktów: " . $wartosc . " zł<br>";\necho $komunikat . "<br>";\necho "Do zapłaty: " . $doZaplaty . " zł";',
        output:
          "Produkt: Zeszyt w kratkę\nLiczba sztuk: 8\nWartość produktów: 60 zł\nOtrzymujesz darmową dostawę.\nDo zapłaty: 60 zł",
        title: "Zeszyty i dostawa",
        source: "zad 1.docx",
      },
      {
        prompt:
          "Dokończ zadanie o wyniku sprawdzianu: dla Anny Nowak 14/20 policz round(...), a od 50% wypisz „Sprawdzian zaliczony.”, poniżej — „Sprawdzian niezaliczony.”.",
        hint: "Do kodu z poprzedniej lekcji dodaj if...else.",
        solution:
          '<?php\n// Wynik sprawdzianu\n$uczen = "Anna Nowak";\n$zdobytePunkty = 14;\n$maksymalnePunkty = 20;\n$procent = round($zdobytePunkty / $maksymalnePunkty * 100);\necho "Uczeń: " . $uczen . "<br>";\necho "Punkty: " . $zdobytePunkty . " z " . $maksymalnePunkty . "<br>";\necho "Wynik: " . $procent . "%<br>";\nif ($procent >= 50) {\n    echo "Sprawdzian zaliczony.";\n} else {\n    echo "Sprawdzian niezaliczony.";\n}',
        output:
          "Uczeń: Anna Nowak\nPunkty: 14 z 20\nWynik: 70%\nSprawdzian zaliczony.",
        title: "Próg zaliczenia sprawdzianu",
        source: "zad 1.docx",
      },
      {
        prompt:
          "Rozwiąż osobno zad1.txt: Klawiatura, 80 zł, 3 szt., RABAT10, klient premium. Rabat 10% od 200 zł i identycznym kodzie. Dostawa 0 od 250 zł po rabacie lub dla premium, inaczej 15. Kategorie: >300 duże, 150–300 standardowe, niżej małe. Sprawdź parzystość ilości. Kategorię przyjmij według kwoty końcowej.",
        hint: "To nie jest kalkulator TECH10! Dla tych danych rabat = 24, po rabacie = 216, dostawa = 0.",
        solution:
          '<?php\n$productName = "Klawiatura";\n$price = 80;\n$quantity = 3;\n$coupon = "RABAT10";\n$isPremiumCustomer = true;\n$wartosc = $price * $quantity;\n$rabat = 0;\nif ($wartosc >= 200 && $coupon === "RABAT10") {\n    $rabat = round($wartosc * 0.10, 2);\n}\n$poRabacie = round($wartosc - $rabat, 2);\nif ($poRabacie >= 250 || $isPremiumCustomer) {\n    $dostawa = 0;\n} else {\n    $dostawa = 15;\n}\n$doZaplaty = round($poRabacie + $dostawa, 2);\n// Przyjmujemy kategorię według końcowej kwoty do zapłaty.\nif ($doZaplaty > 300) {\n    $kategoria = "duże zamówienie";\n} elseif ($doZaplaty >= 150) {\n    $kategoria = "standardowe zamówienie";\n} else {\n    $kategoria = "małe zamówienie";\n}\nif ($quantity % 2 === 0) {\n    $parzystosc = "parzysta";\n} else {\n    $parzystosc = "nieparzysta";\n}\necho "Produkt: " . $productName . "<br>";\necho "Wartość produktów: " . $wartosc . " zł<br>";\necho "Rabat: " . $rabat . " zł<br>";\necho "Po rabacie: " . $poRabacie . " zł<br>";\necho "Dostawa: " . $dostawa . " zł<br>";\necho "Do zapłaty: " . $doZaplaty . " zł<br>";\necho "Kategoria: " . $kategoria . "<br>";\necho "Liczba produktów: " . $parzystosc;',
        output:
          "Produkt: Klawiatura\nWartość produktów: 240 zł\nRabat: 24 zł\nPo rabacie: 216 zł\nDostawa: 0 zł\nDo zapłaty: 216 zł\nKategoria: standardowe zamówienie\nLiczba produktów: nieparzysta",
        title: "Drugie zamówienie — RABAT10",
        source: "zad1.txt",
      },
    ],
  },
  {
    id: "petla-while",
    title: "Pętla while",
    short: "Stan konta i odliczanie produktów do spakowania",
    minutes: 20,
    goals: [
      "Sprawdzasz warunek przed obrotem",
      "Zmieniasz zmienną tak, by pętla się kończyła",
      "Pakujesz wyliczoną liczbę sztuk",
    ],
    sources: ["zad 3.docx", "Zad 4 a.docx", "Zad 4 b.docx"],
    sections: [
      {
        title: "while: dopóki warunek jest prawdziwy",
        text: "Pętla wielokrotnie wykonuje blok kodu. Jeden obieg to iteracja. while sprawdza warunek przed każdym obiegiem; jeśli pierwszy test da false, blok nie wykona się ani razu. if podejmuje jedną decyzję, nie powtarza samodzielnie instrukcji.",
        code: '<?php\n$licznik = 1;\nwhile ($licznik <= 5) {\n    echo "Numer: " . $licznik . "<br>";\n    $licznik++;\n}',
        output: "Numer: 1\nNumer: 2\nNumer: 3\nNumer: 4\nNumer: 5",
      },
      {
        title: "Stan konta z opracowania",
        text: "Mamy 100 zł i wydajemy po 20 zł, dopóki saldo wynosi co najmniej 20. Najpierw wyświetlamy bieżący stan, potem go zmniejszamy. Dla 0 warunek nie przejdzie.",
        code: '<?php\n$stanKonta = 100;\nwhile ($stanKonta >= 20) {\n    echo "Stan konta: " . $stanKonta . " zł<br>";\n    $stanKonta -= 20;\n}',
        output:
          "Stan konta: 100 zł\nStan konta: 80 zł\nStan konta: 60 zł\nStan konta: 40 zł\nStan konta: 20 zł",
      },
      {
        title: "Pakowanie zależy od wyniku kontroli",
        text: "W Zad 4 a do spakowania są 4 przyjęte sztuki, a w Zad 4 b trzy dostępne produkty. Pętla ma korzystać ze zmiennej, nie z liczby wpisanej w warunku. Komunikat o gotowości stoi po klamrze, więc wyświetli się raz.",
        code: '<?php\n$liczbaDoWysylki = 4; // Później obliczy ją kontrola produktów.\n$doSpakowania = $liczbaDoWysylki;\nwhile ($doSpakowania > 0) {\n    echo "Pozostało do spakowania: " . $doSpakowania . "<br>";\n    $doSpakowania--;\n}\necho "Zamówienie gotowe do wysyłki.";',
        output:
          "Pozostało do spakowania: 4\nPozostało do spakowania: 3\nPozostało do spakowania: 2\nPozostało do spakowania: 1\nZamówienie gotowe do wysyłki.",
      },
    ],
    mistake:
      "Bez zmiany licznika warunek może być stale prawdziwy. Najpierw prześledź zmianę wartości, zamiast uruchamiać nieskończoną pętlę.",
    task: {
      prompt:
        "Przyjmij $liczbaProduktow = 3 jako wynik wcześniejszej kontroli. Skopiuj ją do $doSpakowania i odliczaj while do 1. Po pętli pokaż gotowość. Sprawdź również 0 produktów — nie powinno być komunikatu o pakowaniu sztuki 0.",
      hint: "W pętli sprawdzaj > 0, wypisz stan i odejmij 1.",
      solution:
        '<?php\n$liczbaProduktow = 3;\n$doSpakowania = $liczbaProduktow;\nwhile ($doSpakowania > 0) {\n    echo "Pozostało do spakowania: " . $doSpakowania . "<br>";\n    $doSpakowania--;\n}\necho "Zamówienie gotowe do wysyłki.";',
      output:
        "Pozostało do spakowania: 3\nPozostało do spakowania: 2\nPozostało do spakowania: 1\nZamówienie gotowe do wysyłki.",
    },
    questions: [
      {
        prompt: "Ile razy wykona się blok?",
        options: ["0", "1", "3"],
        answer: 0,
        explanation: "Pierwszy warunek jest fałszywy.",
        code: "$doSpakowania = 0;\nwhile ($doSpakowania > 0) { $doSpakowania--; }",
      },
      {
        prompt: "Co zapobiega nieskończonej pętli pakowania?",
        options: [
          "echo po pętli",
          "Zwiększanie salda",
          "Zmniejszanie $doSpakowania przy warunku > 0",
        ],
        answer: 2,
        explanation: "Wartość zbliża się do 0 i kończy powtarzanie.",
      },
      {
        prompt:
          "Stan konta 100 zł, odejmowanie po 20 przy >= 20. Jaki ostatni stan wypiszemy przed odejmowaniem?",
        options: ["0", "20", "-20"],
        answer: 1,
        explanation:
          "Przy stanie 20 blok jeszcze działa, potem saldo wynosi 0.",
      },
    ],
    workshops: [
      {
        prompt:
          "„zad 3.docx”, zad. 1: zacznij od $liczbaProduktow = 5. Wyświetlaj liczbę pozostałych produktów, zmniejszaj ją o 1 i zakończ komunikatem „Wszystkie produkty zostały zapakowane.”.",
        hint: "Warunek while: liczba produktów większa od 0.",
        solution:
          '<?php\n$liczbaProduktow = 5;\nwhile ($liczbaProduktow > 0) {\n    echo "Pozostało produktów: " . $liczbaProduktow . "<br>";\n    $liczbaProduktow--;\n}\necho "Wszystkie produkty zostały zapakowane.";',
        output:
          "Pozostało produktów: 5\nPozostało produktów: 4\nPozostało produktów: 3\nPozostało produktów: 2\nPozostało produktów: 1\nWszystkie produkty zostały zapakowane.",
        title: "Odliczanie produktów",
        source: "zad 3.docx",
      },
    ],
  },
  {
    id: "do-while",
    title: "Pętla do...while",
    short: "Co najmniej jedna wpłata i obliczanie reszty",
    minutes: 20,
    goals: [
      "Sprawdzasz warunek po wykonaniu bloku",
      "Pamiętasz o końcowym średniku",
      "Symulujesz wpłaty i wyliczasz resztę",
    ],
    sources: ["zad 3.docx", "Zad 4 a.docx", "Zad 4 b.docx"],
    sections: [
      {
        title: "Najpierw działanie, potem warunek",
        text: "do...while wykonuje blok co najmniej raz. Dopiero potem sprawdza warunek powtórzenia. Podobny kod while może nie wykonać się wcale. Po while (warunek) na końcu tej konstrukcji jest średnik.",
        code: '<?php\n$licznik = 10;\ndo {\n    echo "Numer: " . $licznik;\n    $licznik++;\n} while ($licznik <= 5);',
        output: "Numer: 10",
      },
      {
        title: "Wpłaty po 50 zł — opcja z Zad 4 a",
        text: "Wartość zamówienia wynosi 160 zł, ale w kodzie korzystamy ze zmiennej. Każdy obrót dodaje wpłatę i wyświetla nową sumę. Powtarzamy, gdy wpłacono za mało. To uproszczona symulacja z materiału, nie obsługa rzeczywistych płatności.",
        code: '<?php\n$wartoscZamowienia = 160; // W projekcie będzie obliczona.\n$wplaconaKwota = 0;\ndo {\n    $wplaconaKwota += 50;\n    echo "Wpłacono: " . $wplaconaKwota . " zł<br>";\n} while ($wplaconaKwota < $wartoscZamowienia);\n$reszta = $wplaconaKwota - $wartoscZamowienia;\necho "Reszta: " . $reszta . " zł";',
        output:
          "Wpłacono: 50 zł\nWpłacono: 100 zł\nWpłacono: 150 zł\nWpłacono: 200 zł\nReszta: 40 zł",
      },
      {
        title: "Dlaczego nie porównujemy przez !==?",
        text: "Kwoty rosną skokowo. Wpłacając po 50 zł nie trafisz dokładnie w 160 zł, więc pętla do osiągnięcia identycznej kwoty mogłaby nie mieć końca. Kończymy przy kwocie co najmniej równej cenie. Dla pustego zamówienia taka do...while też przyjęłaby jedną wpłatę — w rozbudowanej wersji najpierw sprawdź, czy wartość jest większa od 0.",
      },
    ],
    mistake:
      "Warunek to „wpłacona kwota mniejsza od wartości”, nie „różna od wartości”. Resztę oblicz odejmowaniem po zakończeniu wpłat, nie wpisuj jej na stałe.",
    task: {
      prompt:
        "Wykonaj opcję z Zad 4 b: $suma = 250, $wplaconaKwota = 0. Pętlą do...while dodawaj po 100 zł, pokazuj wpłaty i na końcu oblicz resztę. W pełnym projekcie $suma będzie wynikiem foreach.",
      hint: "Dodawaj przed echo. Pętla ma osiągnąć 300 zł, więc reszta wyniesie 300 − 250.",
      solution:
        '<?php\n$suma = 250;\n$wplaconaKwota = 0;\ndo {\n    $wplaconaKwota += 100;\n    echo "Wpłacono: " . $wplaconaKwota . " zł<br>";\n} while ($wplaconaKwota < $suma);\n$reszta = $wplaconaKwota - $suma;\necho "Reszta: " . $reszta . " zł";',
      output:
        "Wpłacono: 100 zł\nWpłacono: 200 zł\nWpłacono: 300 zł\nReszta: 50 zł",
    },
    questions: [
      {
        prompt: "Ile razy co najmniej wykona się blok do...while?",
        options: ["0", "1", "Zawsze 5"],
        answer: 1,
        explanation: "Warunek jest sprawdzany po bloku.",
      },
      {
        prompt: "Wpłaty po 100 zł na cenę 250 zł: ile obrotów?",
        options: ["2", "4", "3"],
        answer: 2,
        explanation: "Kolejne wpłaty to 100, 200 i 300 zł.",
      },
      {
        prompt:
          "Co stanie się przy warunku $wplaconaKwota !== 250 i wpłatach po 100?",
        options: [
          "Nigdy nie trafimy w 250; pętla się nie zakończy",
          "Pętla stanie na 200",
          "Zwróci 50",
        ],
        answer: 0,
        explanation:
          "Dlatego używamy porównania <, a nie oczekiwania dokładnej równości.",
      },
    ],
    workshops: [
      {
        prompt:
          "„zad 3.docx”, zad. 2: automat sprzedaje napój za 6 zł i przyjmuje monety po 2 zł. Od wpłaty 0 dodawaj monety w do...while i pokazuj sumę. Po osiągnięciu ceny wypisz „Napój został opłacony.”.",
        hint: "Warunek powtórzenia to $wplaconaKwota < $cenaNapoju.",
        solution:
          '<?php\n$cenaNapoju = 6;\n$wplaconaKwota = 0;\ndo {\n    $wplaconaKwota += 2;\n    echo "Wpłacono: " . $wplaconaKwota . " zł<br>";\n} while ($wplaconaKwota < $cenaNapoju);\necho "Napój został opłacony.";',
        output:
          "Wpłacono: 2 zł\nWpłacono: 4 zł\nWpłacono: 6 zł\nNapój został opłacony.",
        title: "Automat z monetami",
        source: "zad 3.docx",
      },
    ],
  },
  {
    id: "petla-for",
    title: "Pętla for, break i continue",
    short: "Liczniki, etykiety i pomijanie uszkodzonej sztuki",
    minutes: 25,
    goals: [
      "Rozumiesz inicjalizację, warunek i krok",
      "Generujesz liczbę etykiet zależną od zmiennej",
      "Odróżniasz break od continue",
    ],
    sources: ["zad 3.docx", "Zad 4 a.docx", "Zad 4 b.docx"],
    sections: [
      {
        title: "Trzy części nagłówka for",
        text: "Inicjalizacja wykonuje się raz, warunek przed każdym obrotem, a krok licznika po bloku. Kolejność: start → test → blok → krok → test. for wygodnie opisuje znaną liczbę powtórzeń.",
        code: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    echo "Numer: " . $i . "<br>";\n}',
        output: "Numer: 1\nNumer: 2\nNumer: 3\nNumer: 4\nNumer: 5",
      },
      {
        title: "Odliczanie i skok z opracowania",
        text: "Licznik może maleć przez -- albo rosnąć o większą wartość, np. += 10. Kierunek kroku musi pasować do warunku. Przy <= uwzględniamy liczbę graniczną.",
        code: '<?php\nfor ($i = 0; $i <= 50; $i += 10) {\n    echo $i . "<br>";\n}',
        output: "0\n10\n20\n30\n40\n50",
      },
      {
        title: "Tabliczka mnożenia",
        text: "Numer obrotu można wykorzystać w obliczeniu. Zmień $liczba, a cały wynik przeliczy się bez przepisywania komunikatów.",
        code: '<?php\n$liczba = 4;\nfor ($i = 1; $i <= 10; $i++) {\n    $wynik = $liczba * $i;\n    echo $liczba . " × " . $i . " = " . $wynik . "<br>";\n}',
        output:
          "4 × 1 = 4\n4 × 2 = 8\n4 × 3 = 12\n4 × 4 = 16\n4 × 5 = 20\n4 × 6 = 24\n4 × 7 = 28\n4 × 8 = 32\n4 × 9 = 36\n4 × 10 = 40",
      },
      {
        title: "break kończy, continue pomija obrót",
        text: "break opuszcza najbliższą pętlę. continue pomija resztę bieżącego obrotu, ale nie całą pętlę. W for po continue wykona się krok licznika. W while trzeba uważać, by nie pominąć aktualizacji licznika.",
        code: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    if ($i === 3) {\n        continue;\n    }\n    echo $i . "<br>";\n}',
        output: "1\n2\n4\n5",
        explanation:
          "Jeśli zamienisz continue na break, wynik to tylko 1 i 2. W kontroli produktów potrzebujemy continue — kolejne sztuki nadal mają być sprawdzane.",
      },
    ],
    mistake:
      "Nie wpisuj na stałe liczby 3 etykiet. To wynik aktualnych danych; warunek ma używać $liczbaProduktow. Przy starcie od 1 warunek < 3 da tylko dwie etykiety.",
    task: {
      prompt:
        "Wygeneruj etykiety jak w Zad 4 b: przyjmij $liczbaProduktow = 3 i pętlą for wypisz Etykieta produktu numer 1, 2, 3 w osobnych wierszach. Zmień zmienną na 0 i 5, nie zmieniając samej pętli.",
      hint: "Zacznij od 1 i kończ przy <= $liczbaProduktow.",
      solution:
        '<?php\n$liczbaProduktow = 3;\nfor ($i = 1; $i <= $liczbaProduktow; $i++) {\n    echo "Etykieta produktu numer " . $i . "<br>";\n}',
      output:
        "Etykieta produktu numer 1\nEtykieta produktu numer 2\nEtykieta produktu numer 3",
    },
    questions: [
      {
        prompt: "Ile obrotów wykona pętla?",
        options: ["4", "5", "6"],
        answer: 1,
        explanation: "Licznik przyjmie wartości od 1 do 5 włącznie.",
        code: "for ($i = 1; $i <= 5; $i++) { echo $i; }",
      },
      {
        prompt:
          "Jakiej instrukcji potrzebujesz, by pominąć uszkodzoną sztukę i sprawdzić następne?",
        options: ["break", "else bez if", "continue"],
        answer: 2,
        explanation:
          "continue pomija tylko bieżącą sztukę; break zakończyłoby kontrolę.",
      },
      {
        prompt: "Co wypisze kod?",
        options: ["12", "1245", "12345"],
        answer: 0,
        explanation: "Gdy i = 3, break przerywa przed echo.",
        code: "for ($i = 1; $i <= 5; $i++) {\n    if ($i === 3) { break; }\n    echo $i;\n}",
      },
    ],
    workshops: [
      {
        prompt:
          "„zad 3.docx”, zad. 3: pętlą for wypisz 10 stanowisk komputerowych, od numeru 1 do 10 włącznie.",
        hint: "Zastosuj zmienną $numer oraz warunek <= 10.",
        solution:
          '<?php\nfor ($numer = 1; $numer <= 10; $numer++) {\n    echo "Stanowisko komputerowe numer " . $numer . "<br>";\n}',
        output:
          "Stanowisko komputerowe numer 1\nStanowisko komputerowe numer 2\nStanowisko komputerowe numer 3\nStanowisko komputerowe numer 4\nStanowisko komputerowe numer 5\nStanowisko komputerowe numer 6\nStanowisko komputerowe numer 7\nStanowisko komputerowe numer 8\nStanowisko komputerowe numer 9\nStanowisko komputerowe numer 10",
        title: "Numery stanowisk",
        source: "zad 3.docx",
      },
      {
        prompt:
          "„zad 3.docx”, zad. 4: wypisz liczby od 1 do 10 i przy każdej informację, czy jest parzysta. Połącz for z if...else oraz operatorem %.",
        hint: "W każdym obrocie sprawdź $liczba % 2 === 0.",
        solution:
          '<?php\nfor ($liczba = 1; $liczba <= 10; $liczba++) {\n    if ($liczba % 2 === 0) {\n        echo $liczba . " – liczba parzysta<br>";\n    } else {\n        echo $liczba . " – liczba nieparzysta<br>";\n    }\n}',
        output:
          "1 – liczba nieparzysta\n2 – liczba parzysta\n3 – liczba nieparzysta\n4 – liczba parzysta\n5 – liczba nieparzysta\n6 – liczba parzysta\n7 – liczba nieparzysta\n8 – liczba parzysta\n9 – liczba nieparzysta\n10 – liczba parzysta",
        title: "Sprawdzanie parzystości",
        source: "zad 3.docx",
      },
      {
        prompt:
          "„zad 3.docx”, zad. 5: użyj while i break do symulacji prób logowania. $numerProby = 1, $maksymalnaLiczbaProb = 5, $poprawnaProba = 3. Po błędnej próbie zwiększ licznik; po poprawnej zakończ pętlę. To symulacja, nie rzeczywisty system logowania.",
        hint: "Wyświetl numer, sprawdź if i break, dopiero potem obsłuż nieudane logowanie i ++.",
        solution:
          '<?php\n$numerProby = 1;\n$maksymalnaLiczbaProb = 5;\n$poprawnaProba = 3;\nwhile ($numerProby <= $maksymalnaLiczbaProb) {\n    echo "Próba numer " . $numerProby . "<br>";\n    if ($numerProby === $poprawnaProba) {\n        echo "Logowanie poprawne";\n        break;\n    }\n    echo "Niepoprawne hasło<br>";\n    $numerProby++;\n}',
        output:
          "Próba numer 1\nNiepoprawne hasło\nPróba numer 2\nNiepoprawne hasło\nPróba numer 3\nLogowanie poprawne",
        title: "Próby logowania i break",
        source: "zad 3.docx",
      },
    ],
  },
  {
    id: "foreach",
    title: "Tablice i foreach: klucz => wartość",
    short: "Pełne zamówienie z Zad 4 b",
    minutes: 35,
    goals: [
      "Odróżniasz tablicę indeksowaną od asocjacyjnej",
      "Odczytujesz klucz i wartość przez foreach",
      "Pomijasz produkty niedostępne i łączysz trzy pętle",
    ],
    sources: ["zad 3.docx", "Zad 4 b.docx"],
    sections: [
      {
        title: "Lista wartości — bez ręcznego licznika",
        text: "foreach ($produkty as $produkt) pobiera kolejne elementy. Nie dopisujemy ++, by przejść do następnego. Pusta tablica to zero obiegów. To najprostsza wersja z opracowania.",
        code: '<?php\n$produkty = ["Monitor", "Klawiatura", "Mysz"];\nforeach ($produkty as $produkt) {\n    echo $produkt . "<br>";\n}',
        output: "Monitor\nKlawiatura\nMysz",
      },
      {
        title: "Tablica asocjacyjna — nazwane klucze",
        text: "W tablicy asocjacyjnej => wiąże klucz z wartością. W foreach zapis $klucz => $wartosc pozwala odczytać oba. To nie operator porównania. W zadaniu sklepu kluczem jest nazwa produktu, wartością jego cena.",
        code: '<?php\n$produkt = ["nazwa" => "Klawiatura", "cena" => 150, "liczba" => 3];\nforeach ($produkt as $klucz => $wartosc) {\n    echo $klucz . ": " . $wartosc . "<br>";\n}',
        output: "nazwa: Klawiatura\ncena: 150\nliczba: 3",
      },
      {
        title: "Cena 0 oznacza niedostępny produkt",
        text: "W Zad 4 b każdy produkt występuje w jednej sztuce. Kamerę za 0 zł pomijamy, zanim zwiększymy sumę i licznik. Liczniki ustawiamy na 0 przed pętlą, nie w każdym obrocie. Dane z pliku to liczby całkowite, dlatego === 0 jest tu odpowiednie.",
        code: '<?php\n$zamowienie = ["Klawiatura" => 120, "Kamera" => 0, "Mysz" => 80, "Podkładka" => 50];\n$suma = 0;\n$liczbaProduktow = 0;\nforeach ($zamowienie as $nazwa => $cena) {\n    if ($cena === 0) {\n        echo "Pominięto produkt: " . $nazwa . "<br>";\n        continue;\n    }\n    $suma += $cena;\n    $liczbaProduktow++;\n}\necho "Liczba produktów: " . $liczbaProduktow . "<br>";\necho "Wartość zamówienia: " . $suma . " zł";',
        output:
          "Pominięto produkt: Kamera\nLiczba produktów: 3\nWartość zamówienia: 250 zł",
      },
      {
        title: "Połącz pętle w odpowiedniej kolejności",
        text: "Najpierw foreach wylicza liczbę dostępnych produktów i sumę. Potem for generuje tyle etykiet, ile wynosi wyliczony licznik. Na końcu while odlicza pakowanie. Opcjonalne wpłaty po 100 zł z poprzedniej lekcji umieść po podsumowaniu, ale przed etykietami. Zamiast przykładowego $suma = 250 wykorzystaj już obliczoną $suma.",
      },
    ],
    mistake:
      "Nie zamieniaj w tym zadaniu foreach na ręczne wypisywanie czterech produktów. Nie wpisuj też 3 i 250 jako gotowych wyników. Przy zmianie danych wynik musi przeliczyć się sam.",
    task: {
      prompt:
        "Odtwórz całą część podstawową Zad 4 b: tablica Klawiatura 120, Kamera 0, Mysz 80, Podkładka 50; foreach z nazwą i ceną oraz continue; podsumowanie; etykiety for; pakowanie while. Bez formularza, bazy danych i CSS.",
      hint: "Używaj tych samych obliczonych $liczbaProduktow i $suma we wszystkich kolejnych częściach.",
      solution:
        '<?php\n$zamowienie = [\n    "Klawiatura" => 120,\n    "Kamera" => 0,\n    "Mysz" => 80,\n    "Podkładka" => 50\n];\n$suma = 0;\n$liczbaProduktow = 0;\nforeach ($zamowienie as $nazwa => $cena) {\n    if ($cena === 0) {\n        echo "Pominięto produkt: " . $nazwa . "<br>";\n        continue;\n    }\n    echo $nazwa . " – " . $cena . " zł<br>";\n    $suma += $cena;\n    $liczbaProduktow++;\n}\necho "Liczba produktów: " . $liczbaProduktow . "<br>";\necho "Wartość zamówienia: " . $suma . " zł<br>";\nfor ($i = 1; $i <= $liczbaProduktow; $i++) {\n    echo "Etykieta produktu numer " . $i . "<br>";\n}\n$doSpakowania = $liczbaProduktow;\nwhile ($doSpakowania > 0) {\n    echo "Pozostało do spakowania: " . $doSpakowania . "<br>";\n    $doSpakowania--;\n}\necho "Zamówienie gotowe do wysyłki.";',
      output:
        "Klawiatura – 120 zł\nPominięto produkt: Kamera\nMysz – 80 zł\nPodkładka – 50 zł\nLiczba produktów: 3\nWartość zamówienia: 250 zł\nEtykieta produktu numer 1\nEtykieta produktu numer 2\nEtykieta produktu numer 3\nPozostało do spakowania: 3\nPozostało do spakowania: 2\nPozostało do spakowania: 1\nZamówienie gotowe do wysyłki.",
    },
    questions: [
      {
        prompt: "Co przechowuje $nazwa?",
        options: ["Cenę produktu", "Liczbę obrotów", "Klucz, np. Klawiatura"],
        answer: 2,
        explanation: "W as $nazwa => $cena pierwsza zmienna otrzymuje klucz.",
        code: "foreach ($zamowienie as $nazwa => $cena) { /* ... */ }",
      },
      {
        prompt: "Kiedy zwiększyć licznik dostępnych produktów?",
        options: [
          "Dopiero po sprawdzeniu i pominięciu ceny 0",
          "Przed każdym continue",
          "Tylko raz po pętli",
        ],
        answer: 0,
        explanation:
          "Niedostępna kamera nie może dostać etykiety ani wejść do licznika.",
      },
      {
        prompt: "Jaka suma i liczba produktów wynikają z Zad 4 b?",
        options: ["330 zł, 4", "250 zł, 3", "250 zł, 4"],
        answer: 1,
        explanation: "120 + 80 + 50 = 250; cena 0 jest pomijana.",
      },
    ],
  },
  {
    id: "podsumowanie",
    title: "Projekt: kontrola i pakowanie",
    short: "Zad 4 a — od danych do działającego skryptu",
    minutes: 35,
    goals: [
      "Łączysz for, if, continue i while",
      "Wyliczasz liczbę sztuk oraz wartość z danych",
      "Testujesz zmianę danych i opcjonalną płatność",
    ],
    sources: ["Zad 4 a.docx", "Zad 4 b.docx", "zad 3.docx"],
    sections: [
      {
        title: "Najpierw plan i dane z karty",
        text: "W Zad 4 a jest 5 sztuk po 40 zł, numer 3 jest uszkodzony. Plan: przygotuj liczniki → sprawdź każdą sztukę for → pomiń uszkodzoną przez continue → wylicz podsumowanie → odlicz pakowanie while. To inne zadanie niż tablica produktów z Zad 4 b.",
      },
      {
        title: "Suma i licznik tylko dla przyjętych sztuk",
        text: "Uszkodzoną sztukę zgłaszamy i natychmiast pomijamy. Pozostałe zwiększają licznik i wartość zamówienia. Jeśli użyjesz break, sztuki 4 i 5 nigdy nie zostaną sprawdzone. Przygotowanie sum poza pętlą jest kluczowe.",
        code: '<?php\n$liczbaSztuk = 5;\n$cenaSztuki = 40;\n$numerUszkodzonejSztuki = 3;\n$liczbaDoWysylki = 0;\n$wartoscZamowienia = 0;\nfor ($i = 1; $i <= $liczbaSztuk; $i++) {\n    if ($i === $numerUszkodzonejSztuki) {\n        continue;\n    }\n    $liczbaDoWysylki++;\n    $wartoscZamowienia += $cenaSztuki;\n}\necho $liczbaDoWysylki . " szt., " . $wartoscZamowienia . " zł";',
        output: "4 szt., 160 zł",
      },
      {
        title: "Jak sprawdzić, czy rozwiązanie jest ogólne?",
        text: "Zmień uszkodzony numer na 1 albo 5: dalej wyjdą 4 sztuki. Zmień liczbę sztuk na 2, pozostawiając uszkodzony numer 3: wyjdą 2 sztuki i 80 zł, bo żadna kontrolowana sztuka nie ma numeru 3. Ustaw 0 sztuk: wartość i licznik zostają 0. Pętla pakowania nie powinna wypisać ani jednej sztuki.",
      },
      {
        title: "Opcjonalna płatność i powtórka wyboru pętli",
        text: "Dodatek z Zad 4 a to wpłaty po 50 zł w do...while. Wstaw go po podsumowaniu, przed pakowaniem. Dla Zad 4 b wpłaty są po 100 zł, przed etykietami. for opisuje zakres numerów; while działa dopóki coś zostało; do...while gwarantuje pierwszą próbę; foreach przegląda elementy tablicy.",
      },
    ],
    mistake:
      "Nie podstawiaj wyników 4, 160 i reszty 40 bezpośrednio do echo. Wszystkie te liczby mają wynikać z danych i obliczeń. Kwota przykładowa w osobnym ćwiczeniu płatności nie może nadpisywać sumy w pełnym projekcie.",
    task: {
      prompt:
        "Napisz całą podstawową wersję zamowienie.php z Zad 4 a: kontrola wszystkich sztuk z komunikatami, pominięcie numeru 3, podsumowanie i pakowanie. Wykorzystaj wszystkie zmienne podane w materiale. Zmień dane i sprawdź wynik.",
      hint: "Najpierw for z continue, potem dwa komunikaty podsumowania, potem while. Nie potrzebujesz tablicy w tym wariancie.",
      solution:
        '<?php\n$liczbaSztuk = 5;\n$cenaSztuki = 40;\n$numerUszkodzonejSztuki = 3;\n$liczbaDoWysylki = 0;\n$wartoscZamowienia = 0;\nfor ($i = 1; $i <= $liczbaSztuk; $i++) {\n    if ($i === $numerUszkodzonejSztuki) {\n        echo "Sztuka numer " . $i . " – uszkodzona, pominięto<br>";\n        continue;\n    }\n    echo "Sztuka numer " . $i . " – przyjęta do wysyłki<br>";\n    $liczbaDoWysylki++;\n    $wartoscZamowienia += $cenaSztuki;\n}\necho "Liczba sztuk do wysyłki: " . $liczbaDoWysylki . "<br>";\necho "Wartość zamówienia: " . $wartoscZamowienia . " zł<br>";\n$doSpakowania = $liczbaDoWysylki;\nwhile ($doSpakowania > 0) {\n    echo "Pozostało do spakowania: " . $doSpakowania . "<br>";\n    $doSpakowania--;\n}\necho "Zamówienie gotowe do wysyłki.";',
      output:
        "Sztuka numer 1 – przyjęta do wysyłki\nSztuka numer 2 – przyjęta do wysyłki\nSztuka numer 3 – uszkodzona, pominięto\nSztuka numer 4 – przyjęta do wysyłki\nSztuka numer 5 – przyjęta do wysyłki\nLiczba sztuk do wysyłki: 4\nWartość zamówienia: 160 zł\nPozostało do spakowania: 4\nPozostało do spakowania: 3\nPozostało do spakowania: 2\nPozostało do spakowania: 1\nZamówienie gotowe do wysyłki.",
    },
    questions: [
      {
        prompt: "Dlaczego w Zad 4 a używamy continue zamiast break?",
        options: [
          "Żeby zakończyć kontrolę",
          "Żeby pominąć jedną sztukę, ale sprawdzić pozostałe",
          "Żeby wyzerować sumę",
        ],
        answer: 1,
        explanation: "Sztuki po uszkodzonej nadal wymagają sprawdzenia.",
      },
      {
        prompt: "Gdzie wyzerować sumę i licznik przyjętych sztuk?",
        options: ["W każdym obrocie", "Po dodaniu ceny", "Przed for"],
        answer: 2,
        explanation: "W środku pętli trzeba zachować wcześniejsze wyniki.",
      },
      {
        prompt:
          "5 sztuk po 40 zł, uszkodzona nr 3; wpłaty po 50 zł. Jaka reszta?",
        options: ["40 zł", "10 zł", "50 zł"],
        answer: 0,
        explanation:
          "Wysyłamy 4 × 40 = 160 zł, wpłacamy 200 zł; reszta to 40 zł.",
      },
    ],
    workshops: [
      {
        prompt:
          "Dodaj opcjonalną płatność do pełnego projektu. Wstaw ją między podsumowaniem a pakowaniem. Nie przepisuj przypisania $wartoscZamowienia = 160 do zintegrowanego skryptu — ma zostać wynik kontroli. Poniżej samodzielny fragment do przećwiczenia.",
        hint: "Warunek > 0 dodatkowo chroni pusty koszyk przed sztuczną pierwszą wpłatą. To rozszerzenie względem podstawowego wzoru.",
        solution:
          '<?php\n// W pełnym skrypcie użyj wartości już obliczonej przez kontrolę.\n$wartoscZamowienia = 160;\n$wplaconaKwota = 0;\nif ($wartoscZamowienia > 0) {\n    do {\n        $wplaconaKwota += 50;\n        echo "Wpłacono: " . $wplaconaKwota . " zł<br>";\n    } while ($wplaconaKwota < $wartoscZamowienia);\n}\n$reszta = $wplaconaKwota - $wartoscZamowienia;\necho "Reszta: " . $reszta . " zł";',
        output:
          "Wpłacono: 50 zł\nWpłacono: 100 zł\nWpłacono: 150 zł\nWpłacono: 200 zł\nReszta: 40 zł",
        title: "Opcja: płatność przed pakowaniem",
        source: "Zad 4 a.docx",
      },
    ],
  },
];

export const PHP_MINUTES = PHP_LESSONS.reduce(
  (sum, lesson) => sum + lesson.minutes,
  0,
);
export const PHP_QUESTION_COUNT = PHP_LESSONS.reduce(
  (sum, lesson) => sum + lesson.questions.length,
  0,
);
export const PHP_TASK_COUNT = PHP_LESSONS.reduce(
  (sum, lesson) => sum + 1 + (lesson.workshops?.length ?? 0),
  0,
);
