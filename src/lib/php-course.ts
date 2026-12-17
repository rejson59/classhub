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
  title: string;
  steps: string[];
  prompt: string;
  hint: string;
  solution: string;
  output: string;
};
export type PhpWorkshop = PhpTask & { focus: string };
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

export const PHP_MATERIALS: { file: string; scope: string; providedAsText?: boolean }[] = [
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
  {"file": "Funkcje w PHP — materiał z lekcji", "scope": "Pełna treść materiału: definicje, parametry, wartości domyślne, return, referencje, ... oraz typy i strict_types. Zadanie: koszt biletów do kina.", "providedAsText": true},
];

// Original exercises aligned with classroom skills; every prompt is self-contained.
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
      title: "Tablica ogłoszeń biblioteki",
      prompt:
        "Tworzysz pierwszy ekran szkolnej biblioteki. Wszystkie teksty są stałe — nie potrzebujesz jeszcze zmiennych.",
      steps: [
        "Rozpocznij kod znacznikiem <?php. Jednym echo wyświetl nagłówek <h2>Biblioteka szkolna</h2>.",
        "Jednym echo z trzema parametrami wypisz „Czytaj, odkrywaj, pytaj!” i dodaj <br>.",
        "Przez print wypisz „Dzisiaj otwarte do 16:00”. Dodaj komentarz jednoliniowy opisujący kod.",
        "Dodatkowe echo z tekstem „Biblioteka zamknięta” wyłącz komentarzem /* ... */. Ten tekst nie ma pojawić się w wyniku.",
      ],
      hint: "Przecinki w echo rozdzielają parametry. Przecinki widoczne w zdaniu muszą być częścią tekstu.",
      solution:
        '<?php\n// Ekran informacyjny biblioteki\necho "<h2>Biblioteka szkolna</h2>";\necho "Czytaj, ", "odkrywaj, ", "pytaj!<br>";\nprint "Dzisiaj otwarte do 16:00";\n/* echo "Biblioteka zamknięta"; */',
      output:
        "Biblioteka szkolna\nCzytaj, odkrywaj, pytaj!\nDzisiaj otwarte do 16:00",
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
      title: "Dane ze stacji pogodowej",
      prompt:
        'Przygotuj dane pomiarowe: $miasto = "Krakow", $temperatura = 18.5, $wilgotnosc = 62, $czyPada = false, $pomiary = [18, 19, 20], $alarm = NULL.',
      steps: [
        "Utwórz wszystkie sześć zmiennych i sprawdź każdą za pomocą osobnego var_dump(). Nie używaj pętli.",
        'Zachowaj czytelny układ diagnostyki, umieszczając ją pomiędzy echo "<pre>" a echo "</pre>".',
        'Tej samej zmiennej $status przypisz najpierw 1, a następnie "gotowe". Po każdym przypisaniu wywołaj var_dump().',
        "Nazwij typy danych w komentarzach. Wskaż, która zmienna zmieniła typ.",
      ],
      hint: "false i NULL zapisujemy bez cudzysłowów. var_dump() pokazuje zarówno typ, jak i wartość.",
      solution:
        '<?php\n$miasto = "Krakow"; // string\n$temperatura = 18.5; // float\n$wilgotnosc = 62; // int\n$czyPada = false; // bool\n$pomiary = [18, 19, 20]; // array\n$alarm = NULL; // null\necho "<pre>";\nvar_dump($miasto);\nvar_dump($temperatura);\nvar_dump($wilgotnosc);\nvar_dump($czyPada);\nvar_dump($pomiary);\nvar_dump($alarm);\n$status = 1;\nvar_dump($status);\n$status = "gotowe";\nvar_dump($status); // $status zmienił typ z int na string.\necho "</pre>";',
      output:
        'string(6) "Krakow"\nfloat(18.5)\nint(62)\nbool(false)\narray(3) {\n  [0]=>\n  int(18)\n  [1]=>\n  int(19)\n  [2]=>\n  int(20)\n}\nNULL\nint(1)\nstring(6) "gotowe"',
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
        title: "Panel robota",
        prompt:
          'Robot ma dane: $model = "R2", $bateria = 87, $predkosc = 2.5, $aktywny = true, $czujniki = ["laser", "kamera"], $usterka = NULL.',
        steps: [
          "Utwórz zmienne i wyświetl pełną diagnostykę każdej przez var_dump(), bez pętli.",
          "Pierwszy czujnik odczytaj indeksem 0 i wyświetl przed diagnostyką jako „Czujnik: laser”.",
          'Zmień $usterka z NULL na "brak sygnalu" i ponownie wywołaj var_dump($usterka).',
        ],
        hint: "Tablica ma typ array. Zmiana wartości $usterka zmieni jej typ z null na string.",
        solution:
          '<?php\n$model = "R2";\n$bateria = 87;\n$predkosc = 2.5;\n$aktywny = true;\n$czujniki = ["laser", "kamera"];\n$usterka = NULL;\necho "Czujnik: " . $czujniki[0] . "<br>";\necho "<pre>";\nvar_dump($model);\nvar_dump($bateria);\nvar_dump($predkosc);\nvar_dump($aktywny);\nvar_dump($czujniki);\nvar_dump($usterka);\n$usterka = "brak sygnalu";\nvar_dump($usterka);\necho "</pre>";',
        output:
          'Czujnik: laser\nstring(2) "R2"\nint(87)\nfloat(2.5)\nbool(true)\narray(2) {\n  [0]=>\n  string(5) "laser"\n  [1]=>\n  string(6) "kamera"\n}\nNULL\nstring(12) "brak sygnalu"',
        focus: "tablice, null i zmiana typu",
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
      title: "Zaproszenie na warsztaty robotyki",
      prompt:
        'Organizujesz wydarzenie. Dane: $imie = "Lena", $temat = "Robotyka", $sala = 12, $kod = "robot26".',
      steps: [
        "Wyświetl nagłówek h2 „Zaproszenie na warsztaty”.",
        "Podwójnymi cudzysłowami i interpolacją wypisz „Uczestnik: Lena”.",
        "Jednym echo z kilkoma parametrami wypisz „Temat: Robotyka, sala: 12”.",
        "Przez print z apostrofami i kropką wypisz „Do zobaczenia, Lena!”. Każdy komunikat umieść w nowym wierszu.",
        "Użyj strtoupper(), aby wyświetlić „Kod: ROBOT26”, oraz strlen(), aby wyświetlić „Długość kodu: 7”.",
      ],
      hint: "Przy print doklej imię kropką. Kod zawiera wyłącznie litery ASCII i cyfry, więc strlen() odpowiada tutaj liczbie znaków.",
      solution:
        '<?php\n$imie = "Lena";\n$temat = "Robotyka";\n$sala = 12;\n$kod = "robot26";\necho "<h2>Zaproszenie na warsztaty</h2>";\necho "Uczestnik: $imie<br>";\necho "Temat: ", $temat, ", sala: ", $sala, "<br>";\nprint \'Do zobaczenia, \' . $imie . \'!<br>\';\necho "Kod: " . strtoupper($kod) . "<br>";\necho "Długość kodu: " . strlen($kod);',
      output:
        "Zaproszenie na warsztaty\nUczestnik: Lena\nTemat: Robotyka, sala: 12\nDo zobaczenia, Lena!\nKod: ROBOT26\nDługość kodu: 7",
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
        title: "Bilet do muzeum",
        prompt:
          'Przygotuj bilet dla $zwiedzajacy = "Oskar", $wystawa = "Kosmos", $godzina = "10:30", $numerBiletu = 24.',
        steps: [
          "Użyj echo i h2 do nagłówka „Bilet do muzeum”.",
          "Interpolacją wyświetl imię i wystawę w osobnych wierszach.",
          "Jednym echo z wieloma parametrami wypisz godzinę i numer biletu.",
          "Użyj print z apostrofami i kropką do komunikatu „Miłego zwiedzania, Oskar!”.",
        ],
        hint: "Godzina jest tekstem. Pamiętaj o odstępach i <br>.",
        solution:
          '<?php\n$zwiedzajacy = "Oskar";\n$wystawa = "Kosmos";\n$godzina = "10:30";\n$numerBiletu = 24;\necho "<h2>Bilet do muzeum</h2>";\necho "Gość: $zwiedzajacy<br>";\necho "Wystawa: $wystawa<br>";\necho "Godzina: ", $godzina, ", bilet: ", $numerBiletu, "<br>";\nprint \'Miłego zwiedzania, \' . $zwiedzajacy . \'!\';',
        output:
          "Bilet do muzeum\nGość: Oskar\nWystawa: Kosmos\nGodzina: 10:30, bilet: 24\nMiłego zwiedzania, Oskar!",
        focus: "echo, print i cudzysłowy",
      },
      {
        title: "Identyfikator drużyny",
        prompt:
          'Dane drużyny: $nazwa = "Komety", $kapitan = "Iga", $kod = "liga26".',
        steps: [
          "Wypisz nazwę drużyny i kapitana w dwóch wierszach, używając operatora kropki.",
          "Zmień $kod na wielkie litery i wyświetl go jako „Identyfikator: LIGA26”.",
          "Policz długość kodu przez strlen() i wypisz „Bajty kodu: 6”.",
        ],
        hint: "Wynik strtoupper() przypisz z powrotem do $kod.",
        solution:
          '<?php\n$nazwa = "Komety";\n$kapitan = "Iga";\n$kod = "liga26";\necho "Drużyna: " . $nazwa . "<br>";\necho "Kapitan: " . $kapitan . "<br>";\n$kod = strtoupper($kod);\necho "Identyfikator: " . $kod . "<br>";\necho "Bajty kodu: " . strlen($kod);',
        output:
          "Drużyna: Komety\nKapitan: Iga\nIdentyfikator: LIGA26\nBajty kodu: 6",
        focus: "strtoupper(), strlen() i konkatenacja",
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
      title: "Budżet klasowej wycieczki",
      prompt:
        "Wycieczka ma 18 uczestników. Bilet dla jednej osoby kosztuje 27.50 zł, a autokar 640 zł. Szkoła dopłaca 200 zł. Zapisz dane w zmiennych $uczestnicy, $cenaBiletu, $autokar, $doplata.",
      steps: [
        "Oblicz łączny koszt biletów i całej wycieczki po dopłacie.",
        "Oblicz koszt na osobę przez dzielenie i round(..., 2).",
        'Wyświetl trzy kwoty z podpisami i dwoma miejscami po przecinku, używając number_format($kwota, 2, ",", " ").',
        "Zmień liczbę uczestników na 20 i sprawdź przeliczenie. Przyjmujemy, że liczba uczestników jest dodatnia.",
      ],
      hint: "Koszt po dopłacie = uczestnicy × cena biletu + autokar − dopłata. Dopiero potem dziel przez liczbę osób.",
      solution:
        '<?php\n$uczestnicy = 18;\n$cenaBiletu = 27.50;\n$autokar = 640;\n$doplata = 200;\n$bilety = $uczestnicy * $cenaBiletu;\n$koszt = $bilety + $autokar - $doplata;\n$naOsobe = round($koszt / $uczestnicy, 2);\necho "Bilety: " . number_format($bilety, 2, ",", " ") . " zł<br>";\necho "Koszt po dopłacie: " . number_format($koszt, 2, ",", " ") . " zł<br>";\necho "Na osobę: " . number_format($naOsobe, 2, ",", " ") . " zł";',
      output:
        "Bilety: 495,00 zł\nKoszt po dopłacie: 935,00 zł\nNa osobę: 51,94 zł",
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
        title: "Koszt pracy drukarki 3D",
        prompt:
          'Dane: $stawka = 6.25 zł za godzinę, $godziny = 5, $materialy = ["PLA", "PETG"], $uwagi = NULL.',
        steps: [
          "Oblicz koszt pracy i wypisz „Materiał: PLA” oraz „Koszt: 31,25 zł”.",
          "Materiał odczytaj z tablicy, a kwotę sformatuj przez number_format().",
          "Wywołaj var_dump() dla kosztu, tablicy i uwag w bloku <pre>.",
        ],
        hint: "6.25 × 5 daje 31.25. Wyświetlanie przez number_format() nie powinno zastępować liczby używanej do obliczeń.",
        solution:
          '<?php\n$stawka = 6.25;\n$godziny = 5;\n$materialy = ["PLA", "PETG"];\n$uwagi = NULL;\n$koszt = $stawka * $godziny;\necho "Materiał: " . $materialy[0] . "<br>";\necho "Koszt: " . number_format($koszt, 2, ",", " ") . " zł<br>";\necho "<pre>";\nvar_dump($koszt);\nvar_dump($materialy);\nvar_dump($uwagi);\necho "</pre>";',
        output:
          'Materiał: PLA\nKoszt: 31,25 zł\nfloat(31.25)\narray(2) {\n  [0]=>\n  string(3) "PLA"\n  [1]=>\n  string(4) "PETG"\n}\nNULL',
        focus: "mnożenie, formatowanie i diagnostyka",
      },
      {
        title: "Pomiary na boisku",
        prompt:
          "Zapisz pomiary $a = 12, $b = 9, $c = 15 oraz błąd pomiaru $blad = -4 i pole kwadratu $pole = 144.",
        steps: [
          "Za pomocą min() i max() wyznacz najmniejszy i największy pomiar.",
          "Przez abs() oblicz wielkość błędu bez znaku.",
          "Przez sqrt() oblicz bok kwadratu o podanym polu. Wyświetl cztery wyniki z podpisami.",
        ],
        hint: "Do min() i max() przekaż trzy pomiary jako osobne argumenty.",
        solution:
          '<?php\n$a = 12;\n$b = 9;\n$c = 15;\n$blad = -4;\n$pole = 144;\necho "Minimum: " . min($a, $b, $c) . "<br>";\necho "Maksimum: " . max($a, $b, $c) . "<br>";\necho "Wielkość błędu: " . abs($blad) . "<br>";\necho "Bok kwadratu: " . sqrt($pole);',
        output: "Minimum: 9\nMaksimum: 15\nWielkość błędu: 4\nBok kwadratu: 12",
        focus: "min(), max(), abs() i sqrt()",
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
      title: "Sklep z modelami rakiet",
      prompt:
        'Napisz kalkulator zamówienia. Dane: $imieNazwisko = "Maja Lis", $nazwaProduktu = "Model rakiety", $cenaJednostkowa = 129.90, $ilosc = 4, $stanMagazynowy = 6, $kodRabatowy = "start10", $stalyKlient = true.',
      steps: [
        "Jeśli strlen(imienia i nazwiska) < 3, cena <= 0 lub ilość <= 0, wypisz „Błąd: podano nieprawidłowe dane zamówienia.” i nie licz ceny. Jeśli ilość przekracza stan, wypisz „Nie można zrealizować zamówienia. Brak wymaganej liczby produktów.” i również nie licz ceny.",
        "Oblicz wartość produktów. Zamień kod na wielkie litery. Przyznaj 10% rabatu, gdy kod jest identyczny z START10 i wartość wynosi co najmniej 400 zł. W przeciwnym razie przyznaj 5%, jeśli klient jest stały lub kupuje co najmniej 6 sztuk. Inaczej rabat to 0%. Rabaty się nie łączą.",
        "Zaokrąglij kwotę rabatu i cenę po rabacie do dwóch miejsc. Dostawa jest darmowa od 450 zł po rabacie, w innym przypadku kosztuje 12.50 zł.",
        "Oblicz cenę końcową z dostawą. Kategoria od tej ceny: powyżej 900 zł „Zamówienie premium”, od 450 do 900 zł włącznie „Duże zamówienie”, poniżej 450 zł „Zamówienie standardowe”.",
        'Wyświetl klienta, produkt, cenę sztuki, ilość, wartość produktów, procent i kwotę rabatu, dostawę, kwotę do zapłaty i kategorię. Kwoty formatuj number_format(..., 2, ",", " ").',
        "Przetestuj osobno: cenę 0, ilość 10, błędny kod przy stałym kliencie oraz błędny kod przy nowym kliencie. Wyniki mają przeliczać się po zmianie danych.",
      ],
      hint: "Zastosuj zewnętrzny if/elseif/else do walidacji. W jego else umieść drugi łańcuch warunków do rabatu, potem dostawę i kategorię.",
      solution:
        '<?php\n// Autorskie ćwiczenie: sklep z modelami\n$imieNazwisko = "Maja Lis";\n$nazwaProduktu = "Model rakiety";\n$cenaJednostkowa = 129.90;\n$ilosc = 4;\n$stanMagazynowy = 6;\n$kodRabatowy = "start10";\n$stalyKlient = true;\n\nif (strlen($imieNazwisko) < 3 || $cenaJednostkowa <= 0 || $ilosc <= 0) {\n    echo "Błąd: podano nieprawidłowe dane zamówienia.";\n} elseif ($ilosc > $stanMagazynowy) {\n    echo "Nie można zrealizować zamówienia. Brak wymaganej liczby produktów.";\n} else {\n    $wartoscProduktow = round($cenaJednostkowa * $ilosc, 2);\n    $kodRabatowy = strtoupper($kodRabatowy);\n    if ($kodRabatowy === "START10" && $wartoscProduktow >= 400) {\n        $procentRabatu = 0.10;\n    } elseif ($stalyKlient || $ilosc >= 6) {\n        $procentRabatu = 0.05;\n    } else {\n        $procentRabatu = 0;\n    }\n    $kwotaRabatu = round($wartoscProduktow * $procentRabatu, 2);\n    $cenaPoRabacie = round($wartoscProduktow - $kwotaRabatu, 2);\n    if ($cenaPoRabacie >= 450) {\n        $dostawa = 0;\n    } else {\n        $dostawa = 12.50;\n    }\n    $cenaKoncowa = round($cenaPoRabacie + $dostawa, 2);\n    if ($cenaKoncowa > 900) {\n        $kategoria = "Zamówienie premium";\n    } elseif ($cenaKoncowa >= 450 && $cenaKoncowa <= 900) {\n        $kategoria = "Duże zamówienie";\n    } else {\n        $kategoria = "Zamówienie standardowe";\n    }\n    echo "PODSUMOWANIE ZAMÓWIENIA<br>";\n    echo "Klient: " . $imieNazwisko . "<br>";\n    echo "Produkt: " . $nazwaProduktu . "<br>";\n    echo "Cena jednostkowa: " . number_format($cenaJednostkowa, 2, ",", " ") . " zł<br>";\n    echo "Liczba sztuk: " . $ilosc . "<br>";\n    echo "Wartość produktów: " . number_format($wartoscProduktow, 2, ",", " ") . " zł<br>";\n    echo "Rabat: " . ($procentRabatu * 100) . "%<br>";\n    echo "Kwota rabatu: " . number_format($kwotaRabatu, 2, ",", " ") . " zł<br>";\n    echo "Dostawa: " . number_format($dostawa, 2, ",", " ") . " zł<br>";\n    echo "Do zapłaty: " . number_format($cenaKoncowa, 2, ",", " ") . " zł<br>";\n    echo "Kategoria: " . $kategoria;\n}',
      output:
        "PODSUMOWANIE ZAMÓWIENIA\nKlient: Maja Lis\nProdukt: Model rakiety\nCena jednostkowa: 129,90 zł\nLiczba sztuk: 4\nWartość produktów: 519,60 zł\nRabat: 10%\nKwota rabatu: 51,96 zł\nDostawa: 0,00 zł\nDo zapłaty: 467,64 zł\nKategoria: Duże zamówienie",
    },
    questions: [
      {
        prompt:
          "W przykładzie lekcji kod TECH10 daje 10% rabatu od 500 zł, a stały klient 5% tylko w przeciwnym przypadku. Jaki rabat przy poprawnym kodzie, wartości 600 zł i stałym kliencie?",
        options: ["15%", "10%", "5%"],
        answer: 1,
        explanation:
          "Pierwszy warunek pasuje. elseif nie zostanie wykonany, więc rabaty się nie sumują.",
      },
      {
        prompt:
          "W przykładzie lekcji dostawa jest darmowa od 500 zł po rabacie. Który warunek sprawdzi tę regułę?",
        options: [
          "Gdy cena przed rabatem >= 500",
          "Zawsze dla stałego klienta",
          "Gdy cena po rabacie >= 500",
        ],
        answer: 2,
        explanation:
          "Sprawdzamy cenę po odjęciu rabatu, a nie pierwotną wartość produktów. To reguła przykładu — autorskie zadania mogą mieć inne progi.",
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
        title: "Wejście na basen",
        prompt:
          'Dane: $imie = "Tomek", $wiek = 15, $cena = 32. Osoby poniżej 16 lat otrzymują rabat 25%, pozostałe płacą pełną cenę.',
        steps: [
          "Ustal rabat przez if...else, używając porównania < 16.",
          "Oblicz cenę po rabacie i zaokrąglij ją do dwóch miejsc.",
          "Wypisz imię, procent rabatu i cenę, używając kropki. Przetestuj także wiek równy 16.",
        ],
        hint: "Rabat 25% zapiszesz jako 0.25. Przy wieku 16 lat rabat już nie przysługuje.",
        solution:
          '<?php\n$imie = "Tomek";\n$wiek = 15;\n$cena = 32;\nif ($wiek < 16) {\n    $rabat = 0.25;\n} else {\n    $rabat = 0;\n}\n$doZaplaty = round($cena - $cena * $rabat, 2);\necho "Klient: " . $imie . "<br>";\necho "Rabat: " . ($rabat * 100) . "%<br>";\necho "Do zapłaty: " . $doZaplaty . " zł";',
        output: "Klient: Tomek\nRabat: 25%\nDo zapłaty: 24 zł",
        focus: "if...else i granica wieku",
      },
      {
        title: "Opłata za przetrzymaną książkę",
        prompt:
          "Przyjmij $dniSpoznienia = 6. Za 0 dni opłata wynosi 0 zł, za 1–7 dni wynosi 2 zł za każdy dzień, a powyżej 7 dni wynosi 14 zł plus 3 zł za każdy kolejny dzień. Zakładamy nieujemną całkowitą liczbę dni.",
        steps: [
          "Zapisz trzy warianty przez if/elseif/else.",
          "Oblicz opłatę ze zmiennej, a nie z gotowego wyniku.",
          "Wyświetl liczbę dni i opłatę. Sprawdź też 0, 7 i 8 dni.",
        ],
        hint: "Dla 8 dni zapłacisz 14 + (8 − 7) × 3 = 17 zł.",
        solution:
          '<?php\n$dniSpoznienia = 6;\nif ($dniSpoznienia === 0) {\n    $oplata = 0;\n} elseif ($dniSpoznienia <= 7) {\n    $oplata = $dniSpoznienia * 2;\n} else {\n    $oplata = 14 + ($dniSpoznienia - 7) * 3;\n}\necho "Dni spóźnienia: " . $dniSpoznienia . "<br>";\necho "Opłata: " . $oplata . " zł";',
        output: "Dni spóźnienia: 6\nOpłata: 12 zł",
        focus: "elseif i przedziały",
      },
      {
        title: "Promocja na sadzonki",
        prompt:
          'Dane: $cena = 18, $ilosc = 5, $kod = "OGROD", $maKarte = false. To osobne ćwiczenie z własnymi zasadami.',
        steps: [
          "Oblicz wartość produktów. Rabat 20% przyznaj tylko przy identycznym kodzie OGROD i wartości co najmniej 80 zł, w innych przypadkach 0%.",
          "Dostawa jest darmowa przy karcie klienta lub kwocie po rabacie co najmniej 100 zł; inaczej kosztuje 9 zł.",
          "Pokaż wartość produktów, kwotę rabatu, dostawę i kwotę końcową. Operatorem % sprawdź, czy ilość jest parzysta, i wypisz „Liczba sztuk: parzysta” albo „Liczba sztuk: nieparzysta”.",
        ],
        hint: "W warunku rabatu użyj &&, w warunku dostawy ||. Znak % nie oblicza procentowego rabatu.",
        solution:
          '<?php\n$cena = 18;\n$ilosc = 5;\n$kod = "OGROD";\n$maKarte = false;\n$wartosc = $cena * $ilosc;\nif ($kod === "OGROD" && $wartosc >= 80) {\n    $rabat = round($wartosc * 0.20, 2);\n} else {\n    $rabat = 0;\n}\n$poRabacie = $wartosc - $rabat;\nif ($maKarte || $poRabacie >= 100) {\n    $dostawa = 0;\n} else {\n    $dostawa = 9;\n}\n$doZaplaty = $poRabacie + $dostawa;\necho "Wartość produktów: " . $wartosc . " zł<br>";\necho "Rabat: " . $rabat . " zł<br>";\necho "Dostawa: " . $dostawa . " zł<br>";\necho "Do zapłaty: " . $doZaplaty . " zł<br>";\nif ($ilosc % 2 === 0) {\n    echo "Liczba sztuk: parzysta";\n} else {\n    echo "Liczba sztuk: nieparzysta";\n}',
        output:
          "Wartość produktów: 90 zł\nRabat: 18 zł\nDostawa: 9 zł\nDo zapłaty: 81 zł\nLiczba sztuk: nieparzysta",
        focus: "&&, || i modulo",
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
      title: "Kolejka wydruków",
      prompt: "Drukarka ma $pozostaloStron = 6 stron do wydrukowania.",
      steps: [
        "Pętlą while wyświetlaj „Pozostało stron: ” i aktualną liczbę.",
        "Po każdym komunikacie zmniejsz liczbę o 1. Pętla ma działać tylko przy wartości większej od 0.",
        "Po pętli wypisz „Drukowanie zakończone.” dokładnie raz.",
        "Sprawdź także początkową wartość 0 — bez komunikatu o stronie 0.",
      ],
      hint: "Warunek sprawdzany jest przed blokiem. Nie zapomnij o --.",
      solution:
        '<?php\n$pozostaloStron = 6;\nwhile ($pozostaloStron > 0) {\n    echo "Pozostało stron: " . $pozostaloStron . "<br>";\n    $pozostaloStron--;\n}\necho "Drukowanie zakończone.";',
      output:
        "Pozostało stron: 6\nPozostało stron: 5\nPozostało stron: 4\nPozostało stron: 3\nPozostało stron: 2\nPozostało stron: 1\nDrukowanie zakończone.",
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
        title: "Odliczanie do startu rakiety",
        prompt:
          "Przyjmij $odliczanie = 8. Przygotuj prosty licznik startowy bez opóźnień czasowych.",
        steps: [
          "Pętlą while wypisz liczby od 8 do 1, każdą w nowym wierszu.",
          "Zmniejszaj licznik w każdym obrocie.",
          "Po pętli wypisz „Start!”. Sprawdź też startową wartość 1.",
        ],
        hint: "Użyj > 0 zamiast >= 0, jeśli nie chcesz wyświetlać zera.",
        solution:
          '<?php\n$odliczanie = 8;\nwhile ($odliczanie > 0) {\n    echo $odliczanie . "<br>";\n    $odliczanie--;\n}\necho "Start!";',
        output: "8\n7\n6\n5\n4\n3\n2\n1\nStart!",
        focus: "while i licznik malejący",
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
      title: "Opłata parkingowa w automacie",
      prompt:
        "Parking kosztuje $cena = 11 zł. Początkowo $wplacono = 0. Automat przyjmuje w tej symulacji wyłącznie wpłaty po $moneta = 3 zł.",
      steps: [
        "Użyj do...while: w każdym obrocie dodaj monetę, a potem wypisz sumę jako „Wpłacono: ... zł”.",
        "Powtarzaj, dopóki wpłacona kwota jest mniejsza od ceny. Nie oczekuj dokładnej równości.",
        "Po pętli oblicz resztę i wyświetl ją. Sprawdź też cenę 12 zł — reszta ma wynieść 0.",
      ],
      hint: "Wpłaty osiągną 3, 6, 9 i 12 zł. Odejmij cenę od końcowej sumy wpłat.",
      solution:
        '<?php\n$cena = 11;\n$wplacono = 0;\n$moneta = 3;\ndo {\n    $wplacono += $moneta;\n    echo "Wpłacono: " . $wplacono . " zł<br>";\n} while ($wplacono < $cena);\n$reszta = $wplacono - $cena;\necho "Reszta: " . $reszta . " zł";',
      output:
        "Wpłacono: 3 zł\nWpłacono: 6 zł\nWpłacono: 9 zł\nWpłacono: 12 zł\nReszta: 1 zł",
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
        title: "Ładowanie energii bohatera",
        prompt:
          "Bohater zaczyna z $energia = 0. Każdy kryształ dodaje $mocKrysztalu = 7 punktów. Celem jest co najmniej $cel = 30 punktów.",
        steps: [
          "Za pomocą do...while dodawaj moc kryształu i wyświetlaj aktualną energię.",
          "Zakończ po osiągnięciu lub przekroczeniu celu.",
          "Po pętli wypisz „Bohater gotowy!”. Porównaj z celem równym 7.",
        ],
        hint: "Nie trafisz dokładnie w 30. Użyj warunku $energia < $cel.",
        solution:
          '<?php\n$energia = 0;\n$mocKrysztalu = 7;\n$cel = 30;\ndo {\n    $energia += $mocKrysztalu;\n    echo "Energia: " . $energia . "<br>";\n} while ($energia < $cel);\necho "Bohater gotowy!";',
        output:
          "Energia: 7\nEnergia: 14\nEnergia: 21\nEnergia: 28\nEnergia: 35\nBohater gotowy!",
        focus: "do...while i przekroczenie progu",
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
      title: "Stanowiska na turnieju",
      prompt: "Na szkolny turniej przygotowano $liczbaStanowisk = 7 stanowisk.",
      steps: [
        "Użyj for do wypisania „Przygotuj stanowisko nr 1” aż do numeru ze zmiennej, po jednym komunikacie w wierszu.",
        "Po pętli wyświetl „Sala gotowa.”. Nie wpisuj 7 w warunku pętli — użyj zmiennej.",
        "Przetestuj 0 i 3 stanowiska bez zmieniania nagłówka for.",
      ],
      hint: "Start od 1, warunek <= $liczbaStanowisk, krok ++.",
      solution:
        '<?php\n$liczbaStanowisk = 7;\nfor ($numer = 1; $numer <= $liczbaStanowisk; $numer++) {\n    echo "Przygotuj stanowisko nr " . $numer . "<br>";\n}\necho "Sala gotowa.";',
      output:
        "Przygotuj stanowisko nr 1\nPrzygotuj stanowisko nr 2\nPrzygotuj stanowisko nr 3\nPrzygotuj stanowisko nr 4\nPrzygotuj stanowisko nr 5\nPrzygotuj stanowisko nr 6\nPrzygotuj stanowisko nr 7\nSala gotowa.",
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
        title: "Plan treningu",
        prompt:
          "Trener planuje $rundy = 4 rundy. W każdej kolejnej rundzie ćwiczący wykonuje numer rundy pomnożony przez $mnoznik = 6 przysiadów.",
        steps: [
          "Pętlą for oblicz i wypisz liczbę przysiadów w każdej rundzie.",
          "Komunikat ma postać „Runda 1: 6 przysiadów”.",
          "Zmień mnożnik na 8 i sprawdź, czy zmieniły się wszystkie wyniki.",
        ],
        hint: "Wewnątrz pętli oblicz $powtorzenia = $runda * $mnoznik.",
        solution:
          '<?php\n$rundy = 4;\n$mnoznik = 6;\nfor ($runda = 1; $runda <= $rundy; $runda++) {\n    $powtorzenia = $runda * $mnoznik;\n    echo "Runda " . $runda . ": " . $powtorzenia . " przysiadów<br>";\n}',
        output:
          "Runda 1: 6 przysiadów\nRunda 2: 12 przysiadów\nRunda 3: 18 przysiadów\nRunda 4: 24 przysiadów",
        focus: "for i obliczenia w pętli",
      },
      {
        title: "Numery nieparzyste do losowania",
        prompt: "Przejdź pętlą for przez numery od 1 do $limit = 9.",
        steps: [
          "Jeśli numer jest parzysty, pomiń resztę obrotu za pomocą continue.",
          "Pozostałe numery wypisz jako „Los nr ...”, każdy w nowej linii.",
          "Nie zmieniaj kroku licznika na 2 — celem ćwiczenia jest użycie if, % i continue.",
        ],
        hint: "Warunek parzystości to $numer % 2 === 0. Umieść go przed echo.",
        solution:
          '<?php\n$limit = 9;\nfor ($numer = 1; $numer <= $limit; $numer++) {\n    if ($numer % 2 === 0) {\n        continue;\n    }\n    echo "Los nr " . $numer . "<br>";\n}',
        output: "Los nr 1\nLos nr 3\nLos nr 5\nLos nr 7\nLos nr 9",
        focus: "continue i parzystość",
      },
      {
        title: "Szukanie działającego połączenia",
        prompt:
          "Symulujesz maksymalnie $maksProb = 6 prób połączenia. Zaczynasz od $proba = 1. Połączenie udaje się przy numerze $udanaProba = 4.",
        steps: [
          "Pętlą while wypisuj „Próba połączenia: ...”.",
          "Jeżeli numer jest równy udanej próbie, wypisz „Połączono!” i zakończ przez break.",
          "Po nieudanej próbie wypisz „Brak połączenia” i zwiększ licznik. Sprawdź też $udanaProba = 9 — wykonaj najwyżej 6 prób.",
        ],
        hint: "Zwiększaj licznik po obsłudze nieudanej próby. Warunek while pilnuje limitu nawet wtedy, gdy sukces nie nastąpi.",
        solution:
          '<?php\n$proba = 1;\n$maksProb = 6;\n$udanaProba = 4;\nwhile ($proba <= $maksProb) {\n    echo "Próba połączenia: " . $proba . "<br>";\n    if ($proba === $udanaProba) {\n        echo "Połączono!";\n        break;\n    }\n    echo "Brak połączenia<br>";\n    $proba++;\n}',
        output:
          "Próba połączenia: 1\nBrak połączenia\nPróba połączenia: 2\nBrak połączenia\nPróba połączenia: 3\nBrak połączenia\nPróba połączenia: 4\nPołączono!",
        focus: "while, if i break",
      },
    ],
  },
  {
    "id": "tablice",
    "title": "Tablice (arrays) w PHP",
    "short": "Listy, klucze tekstowe, zmiana elementów i tablice zagnieżdżone",
    "minutes": 28,
    "goals": [
      "Tworzysz tablice przez [] oraz array() i odczytujesz element o indeksie 0",
      "Odróżniasz listę od tablicy asocjacyjnej i korzystasz z operatora =>",
      "Dodajesz, zmieniasz i usuwasz elementy bez mylenia count() z indeksem",
      "Odczytujesz zagnieżdżone dane i zabezpieczasz brakujący klucz"
    ],
    "sources": [
      "zad 3.docx",
      "Zad 4 b.docx"
    ],
    "sections": [
      {
        "title": "Tablica to wiele wartości pod jedną nazwą",
        "text": "Array, czyli tablica, przechowuje elementy w postaci klucz → wartość. Zamiast tworzyć $produkt1, $produkt2 i $produkt3, zapisujesz jedną tablicę $produkty. PHP zachowuje kolejność wstawiania elementów. Wartości mogą być różnych typów, a nawet kolejnymi tablicami. Na początek oddzielaj listę produktów od rekordu opisującego jeden produkt."
      },
      {
        "title": "Tworzenie listy: [] albo array()",
        "text": "Oba zapisy tworzą tablicę. Gdy nie podajesz kluczy, zwykła nowa lista otrzymuje indeksy 0, 1, 2… Pierwszy element ma indeks 0, nie 1. Pusta tablica to [].",
        "code": "<?php\n$produkty = [\"Chleb\", \"Mleko\", \"Ser\"];\n$takSamo = array(\"Chleb\", \"Mleko\", \"Ser\");\necho $produkty[0] . \"<br>\";\necho $takSamo[2];",
        "output": "Chleb\nSer",
        "explanation": "W zapisie $produkty[2] nawias wskazuje klucz elementu, a nie liczbę elementów."
      },
      {
        "title": "Odczyt, zmiana i dopisywanie",
        "text": "Odczytujesz wartość przez $tablica[klucz]. Przypisanie do istniejącego klucza nadpisuje tę jedną wartość. Puste nawiasy po nazwie, np. $produkty[] = \"Jogurt\", dopisują nowy element z automatycznym kluczem całkowitym. Dla tej zwykłej listy jest to kolejny indeks.",
        "code": "<?php\n$produkty = [\"Chleb\", \"Mleko\", \"Ser\"];\n$produkty[1] = \"Kefir\";\n$produkty[] = \"Jogurt\";\necho $produkty[1] . \"<br>\";\necho $produkty[3] . \"<br>\";\necho \"Elementów: \" . count($produkty);",
        "output": "Kefir\nJogurt\nElementów: 4"
      },
      {
        "title": "Tablica asocjacyjna: nazwane klucze",
        "text": "Tablica asocjacyjna używa np. kluczy tekstowych. Operator => łączy klucz z wartością; nie jest porównaniem. Klucz tekstowy zapisuj w cudzysłowie. $produkt[\"cena\"] to jedna liczba, nie cała tablica. Ponowne przypisanie do tego samego klucza zastępuje wartość — nie tworzy drugiego pola o identycznym kluczu.",
        "code": "<?php\n$produkt = [\"nazwa\" => \"Zeszyt\", \"cena\" => 8, \"sztuki\" => 3];\n$produkt[\"sztuki\"] = 4;\n$produkt[\"dostepny\"] = true;\n$koszt = $produkt[\"cena\"] * $produkt[\"sztuki\"];\necho $produkt[\"nazwa\"] . \"<br>\";\necho \"Koszt: $koszt zł<br>\";\necho \"Pól: \" . count($produkt);",
        "output": "Zeszyt\nKoszt: 32 zł\nPól: 4"
      },
      {
        "title": "Nieistniejący klucz i bezpieczny odczyt",
        "text": "Odczyt nieistniejącego klucza bez zabezpieczenia powoduje ostrzeżenie w aktualnym PHP. Operator ?? daje wartość zastępczą, gdy klucz nie istnieje albo jego wartością jest null. isset() też zwraca false dla brakującego klucza i dla null. array_key_exists() odróżnia obecność klucza od wartości null. Dla ceny 0 operator ?? zachowuje zero.",
        "code": "<?php\n$produkt = [\"nazwa\" => \"Notes\", \"cena\" => 0, \"opis\" => null];\necho ($produkt[\"kategoria\"] ?? \"Brak kategorii\") . \"<br>\";\necho ($produkt[\"cena\"] ?? 99) . \"<br>\";\necho (isset($produkt[\"opis\"]) ? \"isset: tak\" : \"isset: nie\") . \"<br>\";\necho (array_key_exists(\"opis\", $produkt) ? \"klucz: tak\" : \"klucz: nie\");",
        "output": "Brak kategorii\n0\nisset: nie\nklucz: tak"
      },
      {
        "title": "Usuwanie nie przesuwa indeksów",
        "text": "unset($lista[1]) usuwa element o kluczu 1, ale nie numeruje pozostałych od nowa. count() liczy istniejące elementy, a nie największy indeks plus jeden. array_values() zwraca nową listę wartości z indeksami od 0 — przypisz ją, jeśli potrzebujesz ciągłej numeracji.",
        "code": "<?php\n$lista = [\"A\", \"B\", \"C\"];\nunset($lista[1]);\necho \"Elementów: \" . count($lista) . \"<br>\";\necho \"Pod kluczem 2: \" . $lista[2] . \"<br>\";\necho \"Pod kluczem 1: \" . ($lista[1] ?? \"brak\") . \"<br>\";\n$lista = array_values($lista);\necho \"Po numeracji, klucz 1: \" . $lista[1];",
        "output": "Elementów: 2\nPod kluczem 2: C\nPod kluczem 1: brak\nPo numeracji, klucz 1: C",
        "explanation": "Po usunięciu elementu nie zakładaj, że ostatni element jest pod count($lista)-1. Po lukach wygodniejsze jest foreach, które poznasz w następnej lekcji."
      },
      {
        "title": "Tablice zagnieżdżone: lista rekordów",
        "text": "Tablica może przechowywać kolejne tablice. W $koszyk[1][\"cena\"] najpierw wybierasz drugi rekord z listy, a potem pole cena tego rekordu. count($koszyk) liczy tu produkty na zewnętrznym poziomie, nie wszystkie pola wewnętrznych tablic.",
        "code": "<?php\n$koszyk = [\n    [\"nazwa\" => \"Zeszyt\", \"cena\" => 8, \"sztuki\" => 2],\n    [\"nazwa\" => \"Długopis\", \"cena\" => 5, \"sztuki\" => 3],\n];\necho $koszyk[1][\"nazwa\"] . \"<br>\";\n$koszt = $koszyk[1][\"cena\"] * $koszyk[1][\"sztuki\"];\necho \"Koszt drugiego produktu: $koszt zł<br>\";\necho \"Produktów: \" . count($koszyk);",
        "output": "Długopis\nKoszt drugiego produktu: 15 zł\nProduktów: 2"
      },
      {
        "title": "Jak wyświetlić całą tablicę i co dalej?",
        "text": "Nie pisz echo $tablica — to nie wypisuje jej elementów i powoduje ostrzeżenie konwersji tablicy na tekst. Do sprawdzenia struktury użyj print_r($tablica) lub var_dump($tablica); <pre> zachowa układ w przeglądarce. Do prezentowania elementów użytkownikowi służy pętla foreach z następnej lekcji. Przy wyświetlaniu tekstu pochodzącego od użytkownika stosuj htmlspecialchars(). W tej lekcji używamy stałych, zaufanych danych przykładowych."
      }
    ],
    "mistake": "Najczęstsze pomyłki: pierwszy element pod indeksem 1 zamiast 0, echo całej tablicy, klucz tekstowy bez cudzysłowu oraz założenie, że unset() automatycznie przesuwa indeksy. Klucz to adres elementu, wartość to jego zawartość, a count() to liczba elementów.",
    "task": {
      "title": "Lista zakupów i karta produktu",
      "prompt": "Przygotuj listę [\"Notes\", \"Ołówek\", \"Gumka\"]. Zmień Ołówek na Długopis, dopisz Linijkę, usuń Gumkę i ponumeruj listę od nowa. Osobno utwórz rekord produktu Notes o cenie 12 zł i liczbie sztuk 3. Wyświetl wyniki bez pętli.",
      "steps": [
        "Utwórz listę, zmień element o indeksie 1 i dopisz Linijkę przez puste nawiasy [].",
        "Usuń element o kluczu 2 za pomocą unset(), następnie przypisz wynik array_values() do tej samej listy.",
        "Wyświetl liczbę elementów oraz pierwszy i trzeci element gotowej listy.",
        "W tablicy asocjacyjnej zapisz nazwę, cenę i liczbę sztuk produktu; oblicz koszt z pól tablicy i wyświetl go."
      ],
      "hint": "Po usunięciu Gumki klucze to 0, 1, 3. Dopiero array_values() zmienia je na 0, 1, 2. Koszt Notesu to cena razy sztuki.",
      "solution": "<?php\n$lista = [\"Notes\", \"Ołówek\", \"Gumka\"];\n$lista[1] = \"Długopis\";\n$lista[] = \"Linijka\";\nunset($lista[2]);\n$lista = array_values($lista);\necho \"Elementów: \" . count($lista) . \"<br>\";\necho \"Pierwszy: \" . $lista[0] . \"<br>\";\necho \"Trzeci: \" . $lista[2] . \"<br>\";\n$produkt = [\"nazwa\" => \"Notes\", \"cena\" => 12, \"sztuki\" => 3];\n$koszt = $produkt[\"cena\"] * $produkt[\"sztuki\"];\necho $produkt[\"nazwa\"] . \": \" . $koszt . \" zł\";",
      "output": "Elementów: 3\nPierwszy: Notes\nTrzeci: Linijka\nNotes: 36 zł"
    },
    "questions": [
      {
        "prompt": "Co zwróci $kolory[0] dla [\"czerwony\", \"zielony\", \"niebieski\"]?",
        "options": [
          "czerwony",
          "zielony",
          "3"
        ],
        "answer": 0,
        "explanation": "Zwykła lista bez jawnych kluczy zaczyna indeksowanie od 0."
      },
      {
        "prompt": "Jak odczytać cenę z [\"nazwa\" => \"Notes\", \"cena\" => 12] zapisanej w $produkt?",
        "options": [
          "$produkt[0]",
          "$produkt[\"cena\"]",
          "$produkt->cena"
        ],
        "answer": 1,
        "explanation": "To tablica z kluczami tekstowymi: wskazujemy pole przez [\"cena\"]. Zapis -> dotyczy obiektów."
      },
      {
        "prompt": "Ile elementów ma [\"A\", \"B\", \"C\"] po unset($lista[1])?",
        "options": [
          "3",
          "1",
          "2"
        ],
        "answer": 2,
        "explanation": "Usunięto jeden element. Pozostały klucze 0 i 2; count() zwraca 2, mimo luki."
      },
      {
        "prompt": "Jak dopisać nowy element do listy bez ręcznego wybierania klucza?",
        "options": [
          "$lista[] = \"Nowy\";",
          "$lista = \"Nowy\";",
          "unset($lista[0]);"
        ],
        "answer": 0,
        "explanation": "Puste nawiasy dopisują element. Samo $lista = \"Nowy\" zastąpiłoby całą tablicę tekstem."
      },
      {
        "prompt": "Co oznacza $koszyk[1][\"cena\"] w liście rekordów?",
        "options": [
          "Cenę pierwszego produktu",
          "Liczbę wszystkich produktów",
          "Pole cena drugiego rekordu"
        ],
        "answer": 2,
        "explanation": "Indeks 1 wybiera drugi rekord, a [\"cena\"] jego nazwane pole."
      }
    ]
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
      title: "Zamówienie w szkolnej kawiarni",
      prompt:
        'Każdy dostępny produkt zamawiamy po jednej sztuce. Dane: $menu = ["Herbata" => 12, "Muffin" => 0, "Kawa" => 18, "Kanapka" => 20]. Cena 0 oznacza niedostępność.',
      steps: [
        "Przygotuj $suma = 0 i $liczbaProduktow = 0 przed pętlą.",
        "Przejdź przez tablicę foreach z kluczem i wartością. Przy cenie 0 wypisz „Niedostępne: Muffin” i użyj continue. Dla pozostałych wypisz nazwę i cenę, dodaj ją do sumy i zwiększ licznik.",
        "Wypisz liczbę dostępnych produktów i sumę zamówienia.",
        "Pętlą for wygeneruj bileciki o numerach od 1 do obliczonej liczby produktów. Nie wpisuj liczby 3 na stałe.",
        "Skopiuj licznik do $doPrzygotowania. Pętlą while odliczaj liczbę pozycji do przygotowania. Na końcu wypisz „Zamówienie gotowe.”.",
        "Ustaw wszystkie ceny na 0 i sprawdź: suma i licznik powinny wynieść 0, bez bilecików i bez odliczania.",
      ],
      hint: "continue musi znajdować się przed zwiększeniem sumy i licznika. Przygotowujesz tylko dostępne pozycje.",
      solution:
        '<?php\n$menu = ["Herbata" => 12, "Muffin" => 0, "Kawa" => 18, "Kanapka" => 20];\n$suma = 0;\n$liczbaProduktow = 0;\nforeach ($menu as $nazwa => $cena) {\n    if ($cena === 0) {\n        echo "Niedostępne: " . $nazwa . "<br>";\n        continue;\n    }\n    echo $nazwa . " – " . $cena . " zł<br>";\n    $suma += $cena;\n    $liczbaProduktow++;\n}\necho "Liczba produktów: " . $liczbaProduktow . "<br>";\necho "Suma: " . $suma . " zł<br>";\nfor ($numer = 1; $numer <= $liczbaProduktow; $numer++) {\n    echo "Bilecik nr " . $numer . "<br>";\n}\n$doPrzygotowania = $liczbaProduktow;\nwhile ($doPrzygotowania > 0) {\n    echo "Do przygotowania: " . $doPrzygotowania . "<br>";\n    $doPrzygotowania--;\n}\necho "Zamówienie gotowe.";',
      output:
        "Herbata – 12 zł\nNiedostępne: Muffin\nKawa – 18 zł\nKanapka – 20 zł\nLiczba produktów: 3\nSuma: 50 zł\nBilecik nr 1\nBilecik nr 2\nBilecik nr 3\nDo przygotowania: 3\nDo przygotowania: 2\nDo przygotowania: 1\nZamówienie gotowe.",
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
        prompt:
          "W tablicy cen mamy 120, 0, 80 i 50. Cena 0 oznacza niedostępny produkt, który pomijamy. Jaka będzie suma i liczba dostępnych produktów?",
        options: ["330 zł, 4", "250 zł, 3", "250 zł, 4"],
        answer: 1,
        explanation: "120 + 80 + 50 = 250; cena 0 jest pomijana.",
      },
    ],
  },
  {
    "id": "funkcje-podstawy",
    "title": "Funkcje: definicja i wywołanie",
    "short": "Nazwany fragment kodu, funkcje wbudowane i własne",
    "minutes": 18,
    "goals": [
      "Odróżniasz funkcję wbudowaną od własnej",
      "Definiujesz funkcję słowem function",
      "Wywołujesz tę samą funkcję wielokrotnie i przewidujesz wynik"
    ],
    "sources": [
      "Funkcje w PHP — materiał z lekcji"
    ],
    "sections": [
      {
        "title": "Po co funkcje?",
        "text": "Funkcja to nazwany fragment kodu wykonujący określone zadanie. Definiujesz go raz, a uruchamiasz wielokrotnie. Jak program pralki: wybierasz zadanie, ewentualnie podajesz dane i otrzymujesz efekt. W aplikacji funkcja może wyświetlać powitanie, obliczać koszt lub sprawdzać warunek."
      },
      {
        "title": "Wbudowane a własne",
        "text": "count() jest gotową funkcją PHP. Funkcję obliczKoszt() piszesz samodzielnie według zasad aplikacji. Nawiasy wskazują wywołanie, a wartość przekazana w nawiasach jest argumentem. Wcześniej używałeś już strlen(), round() i number_format().",
        "code": "<?php\n$produkty = array(\"Chleb\", \"Mleko\", \"Ser\");\necho count($produkty);",
        "output": "3"
      },
      {
        "title": "Definicja nie uruchamia kodu",
        "text": "function rozpoczyna definicję. Nawiasy () zawierają parametry lub pozostają puste, a klamry { } wyznaczają ciało funkcji. Samo zapisanie definicji nie wyświetli powitania. W przykładzie efekt pojawi się dopiero przy dwóch wywołaniach.",
        "code": "<?php\nfunction wyswietlPowitanie() {\n    echo \"<p>Witaj na stronie!</p>\";\n}\n\nwyswietlPowitanie();\nwyswietlPowitanie();",
        "output": "Witaj na stronie!\nWitaj na stronie!",
        "explanation": "Definicję zapisaliśmy raz. Dwa wywołania dają dwa akapity. Średnik kończy wywołanie, nie zastępuje klamer definicji."
      },
      {
        "title": "Nazwy, nawiasy i kolejność",
        "text": "Nazwa powinna opisywać zadanie: wyswietlListe(), obliczCene(), sprawdzBilet(). W szkolnych przykładach zaczynaj od litery lub _, nigdy od cyfry. PHP nie rozróżnia wielkości liter w nazwach funkcji, ale zapisuj nazwę konsekwentnie. Funkcje bez parametrów też wywołujesz z (). Dla czytelności najpierw zapisuj definicje, potem wywołania. Funkcję definiuj raz, nie w każdej iteracji pętli."
      }
    ],
    "mistake": "Sama definicja to instrukcja obsługi, a nie wykonanie. Gdy nic się nie wyświetla, sprawdź wywołanie z () i średnikiem.",
    "task": {
      "title": "Dwa komunikaty na stronie",
      "prompt": "Utwórz funkcję pokazKomunikat(), która wyświetla akapit „Zapisy są otwarte.”. Wywołaj ją dwa razy.",
      "steps": [
        "Zapisz pełny skrypt PHP i jedną definicję pokazKomunikat().",
        "W ciele funkcji wyświetl podany komunikat jako akapit HTML.",
        "Po definicji wywołaj funkcję dwukrotnie z pustymi nawiasami."
      ],
      "hint": "Oddziel definicję od wywołań. W funkcji użyj echo, po klamrze zamykającej dodaj dwa wywołania.",
      "solution": "<?php\nfunction pokazKomunikat() {\n    echo \"<p>Zapisy są otwarte.</p>\";\n}\n\npokazKomunikat();\npokazKomunikat();",
      "output": "Zapisy są otwarte.\nZapisy są otwarte."
    },
    "questions": [
      {
        "prompt": "Co wyświetli sama definicja funkcji z echo, bez żadnego wywołania?",
        "options": [
          "Nic",
          "Jeden komunikat",
          "Komunikat przy każdym odświeżeniu dwa razy"
        ],
        "answer": 0,
        "explanation": "Ciało funkcji jest wykonywane dopiero po jej wywołaniu."
      },
      {
        "prompt": "Który zapis jest wywołaniem funkcji bez parametrów?",
        "options": [
          "function pokaz() { }",
          "pokaz();",
          "$pokaz;"
        ],
        "answer": 1,
        "explanation": "Nazwa z () i średnikiem uruchamia funkcję."
      },
      {
        "prompt": "Która funkcja jest wbudowana w PHP?",
        "options": [
          "obliczMojRabat()",
          "pokazMojeMenu()",
          "count()"
        ],
        "answer": 2,
        "explanation": "count() jest częścią PHP i liczy elementy tablicy."
      }
    ]
  },
  {
    "id": "funkcje-parametry-return",
    "title": "Parametry, argumenty i return",
    "short": "Dane wejściowe, wartości domyślne i wynik funkcji",
    "minutes": 25,
    "goals": [
      "Odróżniasz parametr od argumentu i zachowujesz kolejność",
      "Stosujesz parametr domyślny po wymaganych",
      "Rozdzielasz obliczenia przez return od wyświetlania przez echo"
    ],
    "sources": [
      "Funkcje w PHP — materiał z lekcji"
    ],
    "sections": [
      {
        "title": "Parametr to miejsce, argument to wartość",
        "text": "W definicji przywitaj($imie) zmienna $imie jest parametrem. W wywołaniu przywitaj(\"Ola\") napis \"Ola\" jest argumentem. Przy każdym wywołaniu parametr otrzymuje nową przekazaną wartość.",
        "code": "<?php\nfunction przywitaj($imie) {\n    echo \"<p>Cześć, $imie!</p>\";\n}\nprzywitaj(\"Ola\");\nprzywitaj(\"Kamil\");",
        "output": "Cześć, Ola!\nCześć, Kamil!"
      },
      {
        "title": "Kilka parametrów: kolejność ma znaczenie",
        "text": "Parametry i argumenty rozdzielasz przecinkami. W tych wywołaniach argumenty są pozycyjne: najpierw nazwa produktu, potem cena. Zamiana kolejności zmieni ich znaczenie.",
        "code": "<?php\nfunction pokazZakup($produkt, $cena) {\n    echo \"<p>Produkt: $produkt. Cena: $cena zł.</p>\";\n}\npokazZakup(\"Plecak\", 120);\npokazZakup(\"Zeszyt\", 8);",
        "output": "Produkt: Plecak. Cena: 120 zł.\nProdukt: Zeszyt. Cena: 8 zł."
      },
      {
        "title": "Domyślna wartość parametru",
        "text": "Wartość domyślna działa, gdy pominiemy argument. Jawne 0 nie oznacza braku argumentu. Parametry opcjonalne zapisuj po wymaganych, np. pokazZamowienie($produkt, $dostawa = 15).",
        "code": "<?php\nfunction pokazDostawe($koszt = 15) {\n    echo \"<p>Koszt dostawy: $koszt zł.</p>\";\n}\npokazDostawe(8);\npokazDostawe();\npokazDostawe(0);",
        "output": "Koszt dostawy: 8 zł.\nKoszt dostawy: 15 zł.\nKoszt dostawy: 0 zł."
      },
      {
        "title": "return oddaje wynik i kończy wykonanie",
        "text": "echo wyświetla dane, ale samo nie kończy funkcji. return przekazuje wartość do miejsca wywołania i kończy bieżące wykonanie funkcji. Dzięki temu wynik można zapisać w zmiennej lub użyć w dalszym działaniu. Funkcja bez return nie daje użytecznej liczby do obliczeń — zwraca null.",
        "code": "<?php\nfunction obliczKoszt($cena, $liczbaSztuk) {\n    return $cena * $liczbaSztuk;\n}\n$koszt = obliczKoszt(12, 3);\necho \"<p>Do zapłaty: $koszt zł.</p>\";\n$razem = obliczKoszt(12, 3) + 15;\necho \"<p>Zakupy z dostawą: $razem zł.</p>\";",
        "output": "Do zapłaty: 36 zł.\nZakupy z dostawą: 51 zł.",
        "explanation": "Wywołanie → parametry 12 i 3 → mnożenie → return 36 → przypisanie do $koszt → echo. Kod po wykonanym return wewnątrz funkcji nie zostanie wykonany."
      },
      {
        "title": "Zakres lokalny: podawaj potrzebne dane",
        "text": "Zmienna zdefiniowana poza funkcją nie staje się automatycznie lokalną zmienną w jej ciele. Przekazuj dane jako parametry i oddawaj wynik przez return. Nie potrzebujesz global do kalkulatora ceny. Nazwy parametrów nie muszą być identyczne z nazwami zmiennych w miejscu wywołania."
      }
    ],
    "mistake": "Nie zastępuj return przez echo w funkcji obliczeniowej. Wyświetlenie 36 to nie to samo co zwrócenie liczby 36.",
    "task": {
      "title": "Koszt biletów do kina",
      "prompt": "Utwórz stronę „Koszt biletów do kina”. Funkcja obliczKosztBiletow($cenaBiletu, $liczbaOsob) ma zwracać koszt, a strona ma wyświetlać cenę, liczbę osób i wynik. Test: 25 zł i 4 osoby → 100 zł.",
      "steps": [
        "Zdefiniuj funkcję z dwoma parametrami i instrukcją return zwracającą ich iloczyn.",
        "Ustaw cenę biletu na 25 i liczbę osób na 4, a wynik zapisz w zmiennej.",
        "Poza funkcją wyświetl nagłówek strony, cenę, liczbę osób oraz koszt w akapitach."
      ],
      "hint": "W funkcji wykonaj tylko obliczenie. echo umieść poza funkcją, po przypisaniu wyniku.",
      "solution": "<?php\nfunction obliczKosztBiletow($cenaBiletu, $liczbaOsob) {\n    return $cenaBiletu * $liczbaOsob;\n}\n$cena = 25;\n$osoby = 4;\n$koszt = obliczKosztBiletow($cena, $osoby);\necho \"<h1>Koszt biletów do kina</h1>\";\necho \"<p>Cena biletu: $cena zł</p>\";\necho \"<p>Liczba osób: $osoby</p>\";\necho \"<p>Do zapłaty: $koszt zł</p>\";",
      "output": "Koszt biletów do kina\nCena biletu: 25 zł\nLiczba osób: 4\nDo zapłaty: 100 zł"
    },
    "questions": [
      {
        "prompt": "W definicji przywitaj($imie) i wywołaniu przywitaj(\"Ola\") parametrem jest…",
        "options": [
          "\"Ola\"",
          "$imie",
          "przywitaj"
        ],
        "answer": 1,
        "explanation": "Parametr to zmienna w definicji, argument to konkretna przekazana wartość."
      },
      {
        "prompt": "Funkcja pokazDostawe($koszt = 15) została wywołana jako pokazDostawe(). Jaki koszt wykorzysta?",
        "options": [
          "0",
          "Błąd braku argumentu",
          "15"
        ],
        "answer": 2,
        "explanation": "Pominięcie argumentu uruchamia wartość domyślną."
      },
      {
        "prompt": "Ile wynosi $razem, jeśli obliczKoszt(12, 3) zwraca iloczyn?",
        "options": [
          "36",
          "51",
          "15"
        ],
        "answer": 1,
        "explanation": "return oddaje 36, a poza funkcją dodajemy 15.",
        "code": "<?php\n$razem = obliczKoszt(12, 3) + 15;"
      }
    ]
  },
  {
    "id": "funkcje-referencje",
    "title": "Wartość, referencja i wiele argumentów",
    "short": "Kiedy funkcja zmienia zmienną oraz jak działa ...",
    "minutes": 23,
    "goals": [
      "Przewidujesz zmianę liczby przekazanej przez wartość i referencję",
      "Rozpoznajesz & przy parametrze i przekazujesz do niego zmienną",
      "Zbierasz argumenty przez ... do tablicy i przetwarzasz je foreach"
    ],
    "sources": [
      "Funkcje w PHP — materiał z lekcji"
    ],
    "sections": [
      {
        "title": "Przekazanie przez wartość",
        "text": "Dla zwykłych wartości, takich jak liczby, funkcja pracuje na własnej wartości parametru. Zmiana $kwota w funkcji nie zmieni $pieniadze poza nią. Przykład dotyczy liczb — nie jest ogólną zasadą kopiowania obiektów PHP.",
        "code": "<?php\nfunction dodajPiecWartosc($kwota) {\n    $kwota = $kwota + 5;\n}\n$pieniadze = 20;\ndodajPiecWartosc($pieniadze);\necho $pieniadze;",
        "output": "20"
      },
      {
        "title": "Przekazanie przez referencję: &",
        "text": "Znak & przed parametrem w definicji pozwala funkcji zmienić przekazaną zmienną. Wywołanie wygląda zwyczajnie: bez &. Podaj zmienną, np. $pieniadze, nie literał 20 ani wynik działania. Zmiana jest skutkiem ubocznym — stosuj ją świadomie.",
        "code": "<?php\nfunction dodajPiecReferencja(&$kwota) {\n    $kwota = $kwota + 5;\n}\n$pieniadze = 20;\ndodajPiecReferencja($pieniadze);\necho $pieniadze;",
        "output": "25"
      },
      {
        "title": "Czytelna alternatywa: return i przypisanie",
        "text": "Na początku zwykle prościej oddać nową wartość i jawnie przypisać ją do zmiennej. Od razu widzisz w miejscu wywołania, która zmienna się zmienia.",
        "code": "<?php\nfunction kwotaPoDodaniu($kwota) {\n    return $kwota + 5;\n}\n$pieniadze = 20;\n$pieniadze = kwotaPoDodaniu($pieniadze);\necho $pieniadze;",
        "output": "25"
      },
      {
        "title": "... zbiera argumenty do tablicy",
        "text": "Parametr ...$ceny jest wariadyczny: zbiera pozostałe argumenty do tablicy. foreach przechodzi po jej elementach. Taki parametr może być tylko jeden i musi być ostatni. Gdy nie podasz żadnych cen, tablica będzie pusta i suma pozostanie zerem.",
        "code": "<?php\nfunction sumaZakupow(...$ceny) {\n    $suma = 0;\n    foreach ($ceny as $cena) {\n        $suma = $suma + $cena;\n    }\n    return $suma;\n}\necho sumaZakupow(10, 20, 5) . \"<br>\";\necho sumaZakupow(8, 12) . \"<br>\";\necho sumaZakupow();",
        "output": "35\n20\n0"
      },
      {
        "title": "Parametr wymagany przed wariadycznym",
        "text": "Możesz najpierw odebrać kategorię, a potem dowolną liczbę produktów. Pierwszy argument trafia do $kategoria, pozostałe do tablicy $produkty. Nie stawiaj kolejnego parametru po ...$produkty.",
        "code": "<?php\nfunction pokazProdukty($kategoria, ...$produkty) {\n    echo \"<h2>$kategoria</h2>\";\n    foreach ($produkty as $produkt) {\n        echo \"<p>$produkt</p>\";\n    }\n}\npokazProdukty(\"Papiernicze\", \"Zeszyt\", \"Długopis\");",
        "output": "Papiernicze\nZeszyt\nDługopis"
      }
    ],
    "mistake": "& zapisujemy przy parametrze w definicji, nie w wywołaniu. ... to zbieranie argumentów do tablicy, a nie referencja.",
    "task": {
      "title": "Suma cen bez ograniczenia liczby produktów",
      "prompt": "Napisz funkcję sumaCen(...$ceny), która przez foreach oblicza i zwraca sumę. Przetestuj trzy ceny: 12, 8 i 5 oraz wywołanie bez argumentów.",
      "steps": [
        "Zdefiniuj jeden parametr wariadyczny jako ostatni parametr funkcji.",
        "Przed pętlą ustaw sumę na zero, w pętli dodawaj ceny i po pętli zwróć wynik.",
        "Poza funkcją wyświetl wynik dla trzech cen oraz osobno dla pustej listy."
      ],
      "hint": "return umieść za foreach. return wewnątrz pętli zakończyłby funkcję po pierwszej cenie.",
      "solution": "<?php\nfunction sumaCen(...$ceny) {\n    $suma = 0;\n    foreach ($ceny as $cena) {\n        $suma += $cena;\n    }\n    return $suma;\n}\necho \"<p>Suma: \" . sumaCen(12, 8, 5) . \" zł</p>\";\necho \"<p>Pusta lista: \" . sumaCen() . \" zł</p>\";",
      "output": "Suma: 25 zł\nPusta lista: 0 zł"
    },
    "questions": [
      {
        "prompt": "Funkcja zmienia parametr liczbowy bez & i nie zwraca wyniku. Czy zmienia pierwotną zmienną?",
        "options": [
          "Tak, zawsze",
          "Nie, w tym przypadku pracuje na przekazanej wartości",
          "Tylko gdy wywołano ją dwa razy"
        ],
        "answer": 1,
        "explanation": "Dla liczby przekazanej przez wartość lokalne przypisanie nie zmieni zmiennej wywołującego."
      },
      {
        "prompt": "Gdzie zapisujemy & dla parametru przekazywanego przez referencję?",
        "options": [
          "Przed parametrem w definicji",
          "Przed argumentem przy każdym wywołaniu",
          "Po nazwie funkcji"
        ],
        "answer": 0,
        "explanation": "Przykład: function dodajPiec(&$kwota). Wywołujesz dodajPiec($pieniadze)."
      },
      {
        "prompt": "Która lista parametrów jest poprawna?",
        "options": [
          "(...$ceny, $kategoria)",
          "(...$a, ...$b)",
          "($kategoria, ...$ceny)"
        ],
        "answer": 2,
        "explanation": "Wariadyczny parametr występuje tylko raz i na końcu."
      }
    ]
  },
  {
    "id": "funkcje-typy-projekt",
    "title": "Typy funkcji i strona z podsumowaniem",
    "short": "strict_types, kontrakt funkcji i oddzielenie obliczeń od HTML",
    "minutes": 28,
    "goals": [
      "Czytasz typy parametrów oraz typ wyniku po dwukropku",
      "Umieszczasz declare(strict_types=1) jako pierwszą instrukcję",
      "Budujesz stronę HTML korzystającą z własnych funkcji"
    ],
    "sources": [
      "Funkcje w PHP — materiał z lekcji"
    ],
    "sections": [
      {
        "title": "Typ jako umowa",
        "text": "Zapis int $cena oznacza oczekiwaną liczbę całkowitą, a : int po nawiasie oznacza typ zwracanego wyniku. Podstawowe typy: int — liczba całkowita, float — zmiennoprzecinkowa, string — tekst, bool — true/false, array — tablica. W przykładzie ceny są w pełnych złotych; do cen z groszami w rzeczywistej aplikacji warto używać całkowitych groszy zamiast niedokładnych obliczeń float.",
        "code": "<?php\nfunction kosztCalkowity(int $cena, int $liczbaSztuk): int {\n    return $cena * $liczbaSztuk;\n}\necho kosztCalkowity(8, 3);",
        "output": "24"
      },
      {
        "title": "strict_types i TypeError",
        "text": "Domyślnie PHP może przekształcić np. napis \"3\" na liczbę. declare(strict_types=1); umieść jako pierwszą instrukcję pliku — przed HTML i innym kodem. Przy wywołaniach w tym pliku argument \"3\" nie spełni parametru int, więc dostaniesz TypeError. Ścisłość dotyczy m.in. typów skalarnych; int nadal może zostać przyjęty jako float. Nie jest to walidacja wszystkich reguł biznesowych.",
        "code": "<?php\ndeclare(strict_types=1);\n\nfunction dodaj(int $a, int $b): int {\n    return $a + $b;\n}\necho dodaj(5, 3);\n// echo dodaj(5, \"3\"); // Po odkomentowaniu: TypeError.",
        "output": "8"
      },
      {
        "title": "Typy nie sprawdzają sensu danych",
        "text": "Typ int nie zabrania wartości ujemnych. Typy opisują rodzaj danych, ale aplikacja musi osobno sprawdzić cenę i liczbę sztuk. Nie traktuj strict_types jako zabezpieczenia HTML ani kompletnej walidacji formularza. Funkcja, która tylko wyświetla dane, może deklarować : void i nie zwracać wartości do obliczeń."
      },
      {
        "title": "Kompletna strona: logika przed prezentacją",
        "text": "Najpierw zdefiniuj funkcje i oblicz kwotę. Potem generuj HTML. obliczKoszt() zwraca liczbę, pokazPowitanie() wyświetla komunikat, a kod strony prezentuje dane. htmlspecialchars chroni tekst w HTML; nie zastępuje walidacji liczb.",
        "code": "<?php\ndeclare(strict_types=1);\n\nfunction obliczKoszt(int $cena, int $liczbaSztuk): int {\n    return $cena * $liczbaSztuk;\n}\nfunction pokazPowitanie(string $imie = \"Gościu\"): void {\n    $bezpieczneImie = htmlspecialchars($imie, ENT_QUOTES, \"UTF-8\");\n    echo \"<p>Witaj, $bezpieczneImie!</p>\";\n}\n$produkt = \"Zeszyt\";\n$cena = 8;\n$liczbaSztuk = 3;\n$koszt = obliczKoszt($cena, $liczbaSztuk);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Podsumowanie zakupów</title>\n</head>\n<body>\n<h1>Podsumowanie zakupów</h1>\n<?php\npokazPowitanie(\"Ola\");\n$bezpiecznyProdukt = htmlspecialchars($produkt, ENT_QUOTES, \"UTF-8\");\necho \"<p>Produkt: $bezpiecznyProdukt</p>\";\necho \"<p>Cena za sztukę: $cena zł</p>\";\necho \"<p>Liczba sztuk: $liczbaSztuk</p>\";\necho \"<p>Do zapłaty: $koszt zł</p>\";\n?>\n</body>\n</html>",
        "output": "Podsumowanie zakupów\nWitaj, Ola!\nProdukt: Zeszyt\nCena za sztukę: 8 zł\nLiczba sztuk: 3\nDo zapłaty: 24 zł",
        "explanation": "To kompletna strona HTML. Tytuł karty przeglądarki to „Podsumowanie zakupów”; powyżej pokazujemy widoczną treść body, a nie kod HTML."
      }
    ],
    "mistake": "Nie wstawiaj declare(strict_types=1) po nagłówku HTML. Nie oczekuj też, że typ int sam odrzuci ujemną cenę.",
    "task": {
      "title": "Podsumowanie rezerwacji z typami",
      "prompt": "Utwórz stronę „Rezerwacja sali”. Funkcja kosztRezerwacji(int $cenaGodziny, int $godziny): int ma zwracać koszt. Funkcja pokazStatus(string $status = \"Oczekuje\"): void ma go wyświetlać. Dla ceny 40 i 3 godzin otrzymaj 120 zł.",
      "steps": [
        "Na początku skryptu włącz strict_types i zdefiniuj obie funkcje z podanymi typami.",
        "Oblicz koszt dla trzech godzin po 40 zł, używając return i przypisania.",
        "Wyświetl nagłówek, domyślny status oraz obliczony koszt poza funkcją obliczeniową."
      ],
      "hint": "W funkcji kosztRezerwacji nie używaj echo. Wywołaj pokazStatus() bez argumentu, żeby przećwiczyć wartość domyślną.",
      "solution": "<?php\ndeclare(strict_types=1);\n\nfunction kosztRezerwacji(int $cenaGodziny, int $godziny): int {\n    return $cenaGodziny * $godziny;\n}\nfunction pokazStatus(string $status = \"Oczekuje\"): void {\n    echo \"<p>Status: \" . htmlspecialchars($status, ENT_QUOTES, \"UTF-8\") . \"</p>\";\n}\n$koszt = kosztRezerwacji(40, 3);\necho \"<h1>Rezerwacja sali</h1>\";\npokazStatus();\necho \"<p>Koszt: $koszt zł</p>\";",
      "output": "Rezerwacja sali\nStatus: Oczekuje\nKoszt: 120 zł"
    },
    "questions": [
      {
        "prompt": "Co oznacza : int po liście parametrów funkcji?",
        "options": [
          "Liczbę parametrów",
          "Typ zwracanego wyniku",
          "Automatyczne wyświetlenie liczby"
        ],
        "answer": 1,
        "explanation": "Typ po dwukropku opisuje wartość, którą zwraca funkcja."
      },
      {
        "prompt": "Co się stanie przy dodaj(5, \"3\") w pliku z strict_types=1, jeśli oba parametry mają typ int?",
        "options": [
          "Wynik 8 w każdym przypadku",
          "TypeError",
          "Wynik 53"
        ],
        "answer": 1,
        "explanation": "Napis nie jest liczbą int. Dla tego wywołania strict_types blokuje konwersję."
      },
      {
        "prompt": "Gdzie umieścić declare(strict_types=1)?",
        "options": [
          "Po zamykającym </html>",
          "W dowolnym miejscu funkcji",
          "Jako pierwszą instrukcję PHP, przed HTML"
        ],
        "answer": 2,
        "explanation": "Deklaracja musi być na początku pliku; wcześniej nie wysyłaj HTML."
      }
    ]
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
      title: "Kontrola partii notesów",
      prompt:
        "Pracownia przygotowała $liczbaSztuk = 7 notesów po $cenaSztuki = 25 zł. Notes o numerze $numerUszkodzonejSztuki = 4 jest uszkodzony. Przygotuj $liczbaDoWysylki = 0 i $wartoscZamowienia = 0.",
      steps: [
        "Pętlą for sprawdź wszystkie numery od 1 do $liczbaSztuk. Dla uszkodzonego notesu wypisz „Notes nr 4 – odrzucony” i użyj continue.",
        "Dla pozostałych wypisz „Notes nr ... – przyjęty”, zwiększ licznik do wysyłki i dodaj cenę sztuki do wartości zamówienia.",
        "Wyświetl liczbę notesów do wysyłki i wartość zamówienia. Wyniki muszą pochodzić ze zmiennych, nie z wpisanych na stałe liczb.",
        "Skopiuj liczbę przyjętych sztuk do $doSpakowania. Pętlą while odliczaj je do 1 komunikatem „Do spakowania: ...”. Po pętli wypisz „Paczka gotowa.”.",
        "Przetestuj uszkodzony numer 1 i partię 0 sztuk. Gdy uszkodzony numer jest poza zakresem partii, żadna sztuka nie zostaje odrzucona.",
      ],
      hint: "Licznik i sumę zwiększaj dopiero po sprawdzeniu uszkodzenia. Dzięki continue przejdziesz do kolejnych notesów zamiast zakończyć kontrolę.",
      solution:
        '<?php\n$liczbaSztuk = 7;\n$cenaSztuki = 25;\n$numerUszkodzonejSztuki = 4;\n$liczbaDoWysylki = 0;\n$wartoscZamowienia = 0;\nfor ($numer = 1; $numer <= $liczbaSztuk; $numer++) {\n    if ($numer === $numerUszkodzonejSztuki) {\n        echo "Notes nr " . $numer . " – odrzucony<br>";\n        continue;\n    }\n    echo "Notes nr " . $numer . " – przyjęty<br>";\n    $liczbaDoWysylki++;\n    $wartoscZamowienia += $cenaSztuki;\n}\necho "Notesy do wysyłki: " . $liczbaDoWysylki . "<br>";\necho "Wartość zamówienia: " . $wartoscZamowienia . " zł<br>";\n$doSpakowania = $liczbaDoWysylki;\nwhile ($doSpakowania > 0) {\n    echo "Do spakowania: " . $doSpakowania . "<br>";\n    $doSpakowania--;\n}\necho "Paczka gotowa.";',
      output:
        "Notes nr 1 – przyjęty\nNotes nr 2 – przyjęty\nNotes nr 3 – przyjęty\nNotes nr 4 – odrzucony\nNotes nr 5 – przyjęty\nNotes nr 6 – przyjęty\nNotes nr 7 – przyjęty\nNotesy do wysyłki: 6\nWartość zamówienia: 150 zł\nDo spakowania: 6\nDo spakowania: 5\nDo spakowania: 4\nDo spakowania: 3\nDo spakowania: 2\nDo spakowania: 1\nPaczka gotowa.",
    },
    questions: [
      {
        prompt:
          "Dlaczego w kontroli partii używamy continue zamiast break przy uszkodzonej sztuce?",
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
        title: "Kasa pracowni — wpłaty i reszta",
        prompt:
          "Napisz samodzielny program symulujący płatność za notesy. Dane: $wartoscZamowienia = 150, $wplaconaKwota = 0, $wplata = 40.",
        steps: [
          "Jeśli wartość zamówienia jest dodatnia, w do...while dodawaj wpłaty po 40 zł i wyświetlaj „Wpłacono: ... zł”, dopóki suma jest mniejsza od ceny.",
          "Po zakończeniu oblicz i wypisz resztę. Przy wartości zamówienia 0 nie przyjmuj żadnej wpłaty; wypisz resztę 0.",
          "Opcjonalnie wstaw obsługę płatności do projektu notesów po podsumowaniu, przed pakowaniem. Wtedy usuń początkowe przypisanie 150 — zachowaj wartość wyliczoną podczas kontroli.",
        ],
        hint: "Zewnętrzny if z warunkiem > 0 chroni pustą partię przed pierwszą wpłatą. Przy 150 zł suma wpłat osiągnie 160 zł.",
        solution:
          '<?php\n$wartoscZamowienia = 150;\n$wplaconaKwota = 0;\n$wplata = 40;\nif ($wartoscZamowienia > 0) {\n    do {\n        $wplaconaKwota += $wplata;\n        echo "Wpłacono: " . $wplaconaKwota . " zł<br>";\n    } while ($wplaconaKwota < $wartoscZamowienia);\n}\n$reszta = $wplaconaKwota - $wartoscZamowienia;\necho "Reszta: " . $reszta . " zł";',
        output:
          "Wpłacono: 40 zł\nWpłacono: 80 zł\nWpłacono: 120 zł\nWpłacono: 160 zł\nReszta: 10 zł",
        focus: "projekt, do...while i przypadek pustego zamówienia",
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

/** Lesson ids and the existing cloud progress key remain stable across URL changes. */
export const WEB_SUBJECT_HREF = "/programowanie-aplikacji-internetowych";
export const WEB_SUBJECT_TITLE = "Programowanie aplikacji internetowych";
export const PHP_MODULES = [
  { id: "podstawy", title: "Podstawy PHP i warunki", description: "Wyświetlanie, dane, tekst, obliczenia i decyzje.", lessons: ["pierwszy-program", "zmienne", "tekst", "operatory", "warunki"] },
  { id: "petle", title: "Pętle i kolekcje", description: "Powtarzanie instrukcji i przetwarzanie tablic.", lessons: ["petla-while", "do-while", "petla-for", "tablice", "foreach"] },
  { id: "funkcje", title: "Funkcje w PHP", description: "Materiał z lekcji: od definicji po typowane funkcje na stronie.", lessons: ["funkcje-podstawy", "funkcje-parametry-return", "funkcje-referencje", "funkcje-typy-projekt"] },
  { id: "projekt", title: "Projekt podsumowujący", description: "Utrwal warunki, tablice i pętle. Rozbuduj projekt o własne funkcje.", lessons: ["podsumowanie"] },
];
