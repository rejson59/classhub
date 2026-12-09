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
export type PhpLesson = {
  id: string;
  title: string;
  short: string;
  minutes: number;
  goals: string[];
  sections: PhpSection[];
  mistake: string;
  task: { prompt: string; hint: string; solution: string; output: string };
  questions: PhpQuestion[];
};

export const PHP_LESSONS: PhpLesson[] = [
  {
    id: "pierwszy-program",
    title: "Twój pierwszy program",
    short: "Edytor online i pierwsza instrukcja echo",
    minutes: 15,
    goals: [
      "Rozumiesz, gdzie wykonuje się PHP",
      "Uruchamiasz przykład w edytorze online",
      "Wyświetlasz tekst i dodajesz komentarze",
    ],
    sections: [
      {
        title: "PHP działa po stronie serwera",
        text: "Przeglądarka wysyła żądanie strony. Serwer wykonuje kod PHP i odsyła wynik, np. HTML. Użytkownik zobaczy wynik, a nie źródłowy kod PHP. W tym kursie poznasz podstawy programowania — bez baz danych i frameworków.",
      },
      {
        title: "Zacznij w W3Schools Tryit — bez instalacji",
        text: "Nie musisz stawiać serwera ani instalować programów. Pod przykładami znajdziesz przyciski Kopiuj kod i Otwórz edytor W3Schools. Skopiuj przykład, otwórz edytor w nowej karcie, zastąp całą jego zawartość kodem razem ze znacznikiem <?php i kliknij Run. Wynik pojawi się obok. Następnie zmień tekst i uruchom program ponownie. Kod nie jest automatycznie przesyłany z ClassHub do W3Schools.",
      },
      {
        title: "A jeśli w szkole używacie XAMPP? (opcjonalnie)",
        text: "Lokalny serwer przyda się później do większych stron, ale nie jest potrzebny do tych ćwiczeń. Jeśli nauczyciel wymaga XAMPP: uruchom Apache, utwórz folder nauka w htdocs i zapisz tam index.php. Otwórz http://localhost/nauka/ w przeglądarce. Sam dwuklik pliku nie wykonuje PHP. Teraz możesz spokojnie pozostać przy edytorze online.",
      },
      {
        title: "Anatomia instrukcji",
        text: "Znacznik <?php rozpoczyna kod PHP. echo wypisuje podaną wartość. Tekst otaczamy cudzysłowem lub apostrofami. Średnik kończy instrukcję. W pliku zawierającym wyłącznie PHP pomijamy zamykający znacznik ?>.",
        code: '<?php\n// To komentarz — PHP go pomija.\necho "Cześć, świecie!";',
        output: "Cześć, świecie!",
        explanation:
          "Komentarz po // trwa do końca wiersza. Kod wykonuje się od góry do dołu.",
      },
      {
        title: "Nowy wiersz w kodzie to nie nowa linia na stronie",
        text: "Dwa wywołania echo nie dodają automatycznie spacji ani nowego wiersza. W HTML nową linię tworzy <br>. W konsoli możesz użyć znaku nowej linii \\n w podwójnym cudzysłowie.",
        code: '<?php\necho "Pierwsza linia<br>";\necho "Druga linia";',
        output: "Pierwsza linia\nDruga linia",
        explanation:
          "Pokazany wynik dotyczy przeglądarki. W terminalu zobaczysz dosłownie znacznik <br>.",
      },
    ],
    mistake:
      "Wklej do W3Schools cały przykład razem ze znacznikiem <?php — zastąp nim poprzednią zawartość edytora, zamiast dopisywać go do starego przykładu. Przy błędzie składni sprawdź cudzysłowy i średnik w poprzedniej linii.",
    task: {
      prompt:
        "Wyświetl w przeglądarce w dwóch liniach: „Uczę się PHP” oraz „To mój pierwszy program”. Dodaj komentarz nad pierwszą instrukcją.",
      hint: "Potrzebujesz dwóch echo i jednego <br>.",
      solution:
        '<?php\n// Mój pierwszy program\necho "Uczę się PHP<br>";\necho "To mój pierwszy program";',
      output: "Uczę się PHP\nTo mój pierwszy program",
    },
    questions: [
      {
        prompt: "Gdzie wykonuje się PHP na stronie internetowej?",
        options: ["Na serwerze", "Wyłącznie w przeglądarce", "W pliku CSS"],
        answer: 0,
        explanation: "Serwer wykonuje PHP, a do przeglądarki wysyła wynik.",
      },
      {
        prompt: "Która instrukcja jest poprawna?",
        options: ["echo Cześć;", 'echo "Cześć";', 'print = "Cześć";'],
        answer: 1,
        explanation:
          "Tekst wymaga cudzysłowów lub apostrofów; echo nie jest przypisaniem.",
      },
      {
        prompt: "Co wypisze ten kod?",
        code: 'echo "A";\necho "B";',
        options: ["A B", "A i B w osobnych liniach", "AB"],
        answer: 2,
        explanation: "echo nie dodaje odstępów ani nowych linii.",
      },
    ],
  },
  {
    id: "zmienne",
    title: "Zmienne i typy danych",
    short: "Przechowuj i zmieniaj wartości",
    minutes: 20,
    goals: [
      "Tworzysz zmienne",
      "Odróżniasz tekst, liczby i wartości logiczne",
      "Śledzisz kolejne przypisania",
    ],
    sections: [
      {
        title: "Zmienna to nazwana przegródka",
        text: "Nazwa zaczyna się od $. Znak = przypisuje wartość po prawej do zmiennej po lewej. Nie oznacza pytania o równość. Nazwa nie może zaczynać się cyfrą ani zawierać spacji. $wiek i $Wiek to różne zmienne.",
        code: '<?php\n$imie = "Ola";\n$wiek = 16;\necho $imie;',
        output: "Ola",
      },
      {
        title: "Cztery podstawowe typy",
        text: "string oznacza tekst, int liczbę całkowitą, float liczbę zmiennoprzecinkową, a bool wartość logiczną: true lub false. PHP ustala typ na podstawie przypisanej wartości. Liczby dziesiętne zapisujemy z kropką.",
        code: '<?php\n$przedmiot = "Informatyka"; // string\n$punkty = 12;               // int\n$cena = 12.50;              // float\n$czyUczen = true;           // bool',
        explanation:
          '16 jest liczbą, a "16" tekstem. false nie jest tekstem "false". Nie używaj echo do rozpoznawania typów — np. false wyświetli pusty tekst.',
      },
      {
        title: "Kolejność ma znaczenie",
        text: "Dla prostych wartości przypisanie kopiuje aktualną wartość, a nie tworzy stałego połączenia między zmiennymi. Późniejsza zmiana $a nie zmienia automatycznie $b.",
        code: "<?php\n$a = 4;\n$b = $a;\n$a = 9;\necho $b;",
        output: "4",
        explanation:
          "Po drugim przypisaniu $b ma 4. Trzecia linia przypisania zmienia tylko $a.",
      },
    ],
    mistake:
      "Nie pisz echo 'wiek', jeśli chcesz wyświetlić wartość zmiennej. Użyj echo $wiek. Najpierw przypisz wartość — odczyt niezdefiniowanej zmiennej powoduje ostrzeżenie.",
    task: {
      prompt:
        "Utwórz zmienną $punkty z wartością 5. Skopiuj ją do $poprzednie. Zmień $punkty na 10 i wyświetl $poprzednie.",
      hint: "Użyj trzech przypisań i jednego echo.",
      solution:
        "<?php\n$punkty = 5;\n$poprzednie = $punkty;\n$punkty = 10;\necho $poprzednie;",
      output: "5",
    },
    questions: [
      {
        prompt: "Która nazwa zmiennej jest poprawna?",
        options: ["$2wynik", "$liczba punktow", "$liczbaPunktow"],
        answer: 2,
        explanation:
          "Nazwa może zawierać cyfry, ale nie na początku. Nie może zawierać spacji.",
      },
      {
        prompt: "Jaki typ ma wartość false?",
        options: ["string", "bool", "int"],
        answer: 1,
        explanation: "true i false to wartości logiczne typu bool.",
      },
      {
        prompt: "Co wypisze kod?",
        code: "$a = 2;\n$b = $a;\n$a = 7;\necho $b;",
        options: ["2", "7", "9"],
        answer: 0,
        explanation: "$b zachowuje skopiowaną wartość 2.",
      },
    ],
  },
  {
    id: "tekst",
    title: "Tekst i wyświetlanie",
    short: "Kropka, cudzysłowy i czytelne komunikaty",
    minutes: 15,
    goals: [
      "Łączysz tekst ze zmiennymi",
      "Rozróżniasz apostrofy i cudzysłowy",
      "Kontrolujesz spacje w wyniku",
    ],
    sections: [
      {
        title: "Kropka łączy teksty",
        text: "Operator . służy do konkatenacji, czyli łączenia fragmentów tekstu. Spacje też są znakami — trzeba je dopisać. Plus służy do dodawania liczb, nie do łączenia tekstu.",
        code: '<?php\n$imie = "Ola";\n$wiek = 16;\necho "Mam na imię " . $imie . " i mam " . $wiek . " lat.";',
        output: "Mam na imię Ola i mam 16 lat.",
      },
      {
        title: "Dwa sposoby zapisu tekstu",
        text: "W podwójnych cudzysłowach PHP zastępuje nazwy zmiennych ich wartościami. W apostrofach zwykły zapis $imie pozostaje dosłownym tekstem. Na początku wybieraj kropkę, jeśli ułatwia Ci czytanie.",
        code: '<?php\n$imie = "Ola";\necho "Cześć, $imie!<br>";\necho \'Cześć, $imie!\';',
        output: "Cześć, Ola!\nCześć, $imie!",
      },
      {
        title: "Cudzysłów wewnątrz tekstu",
        text: "Możesz otoczyć tekst apostrofami, jeśli wewnątrz potrzebujesz podwójnych cudzysłowów. W podwójnych cudzysłowach możesz też poprzedzić wewnętrzny cudzysłów ukośnikiem wstecznym (backslash).",
        code: "<?php\necho 'Lubię język \"PHP\".';",
        output: 'Lubię język "PHP".',
      },
    ],
    mistake:
      '"Wiek: " + $wiek to nie konkatenacja. Używaj kropki, a działania w dłuższych komunikatach obejmuj nawiasami, np. echo "Suma: " . ($a + $b).',
    task: {
      prompt:
        "Zapisz nazwę produktu w $produkt i cenę w $cena. Dla wartości Zeszyt i 7 wyświetl: „Zeszyt kosztuje 7 zł.”. Użyj konkatenacji.",
      hint: "Połącz dwie zmienne i trzy fragmenty tekstu operatorem .",
      solution:
        '<?php\n$produkt = "Zeszyt";\n$cena = 7;\necho $produkt . " kosztuje " . $cena . " zł.";',
      output: "Zeszyt kosztuje 7 zł.",
    },
    questions: [
      {
        prompt: "Który operator łączy teksty?",
        options: ["+", ".", "*"],
        answer: 1,
        explanation: "Kropka to operator konkatenacji.",
      },
      {
        prompt: "Co zobaczysz?",
        code: "$x = 5;\necho 'Wynik: $x';",
        options: ["Wynik: 5", "5", "Wynik: $x"],
        answer: 2,
        explanation: "Apostrofy nie podstawiają wartości zmiennej.",
      },
      {
        prompt: "Jaki będzie wynik?",
        code: 'echo "A" . "B";',
        options: ["AB", "A B", "A.B"],
        answer: 0,
        explanation: "Kropka łączy tekst, ale nie dodaje spacji.",
      },
    ],
  },
  {
    id: "operatory",
    title: "Działania i operatory",
    short: "Obliczenia, modulo i zmiana wartości",
    minutes: 20,
    goals: [
      "Wykonujesz podstawowe obliczenia",
      "Używasz reszty z dzielenia",
      "Zwiększasz licznik i sumę",
    ],
    sections: [
      {
        title: "PHP jako kalkulator",
        text: "Operatory +, -, * i / oznaczają dodawanie, odejmowanie, mnożenie i dzielenie. Mnożenie i dzielenie mają pierwszeństwo przed dodawaniem. Nawiasy pozwalają zmienić kolejność. Nie dziel przez zero.",
        code: '<?php\n$a = 10;\n$b = 3;\necho ($a + $b) . "<br>";\necho (2 + 3 * 4) . "<br>";\necho ((2 + 3) * 4);',
        output: "13\n14\n20",
      },
      {
        title: "Modulo, czyli reszta z dzielenia",
        text: "Operator % wyznacza resztę z dzielenia liczb całkowitych. 10 dzielone przez 3 daje 3 pełne trójki i resztę 1. Jeśli $n % 2 wynosi 0, liczba całkowita $n jest parzysta.",
        code: '<?php\necho (10 % 3) . "<br>";\necho (8 % 2);',
        output: "1\n0",
      },
      {
        title: "Zmiana bieżącej wartości",
        text: "$punkty += 3 oznacza to samo co $punkty = $punkty + 3. Podobnie działają -= i *=. Samodzielna instrukcja $i++ zwiększa $i o 1, a $i-- zmniejsza o 1. To przyda się w pętlach.",
        code: "<?php\n$punkty = 5;\n$punkty += 3;\n$punkty++;\necho $punkty;",
        output: "9",
        explanation:
          "Zaczynamy od 5, dodajemy 3 (jest 8), a następnie 1 (jest 9).",
      },
    ],
    mistake:
      "$suma =+ 3 nie oznacza zwiększenia sumy o 3. To przypisanie dodatniej wartości 3. Poprawny skrót to $suma += 3.",
    task: {
      prompt:
        "Masz 3 zeszyty po 7 zł i 20 zł w portfelu. Oblicz koszt zakupów oraz brakującą kwotę. Wyświetl oba wyniki z podpisami.",
      hint: "Koszt to liczba sztuk razy cena. Brakująca kwota to koszt minus posiadane pieniądze.",
      solution:
        '<?php\n$koszt = 3 * 7;\n$brakuje = $koszt - 20;\necho "Koszt: " . $koszt . " zł<br>";\necho "Brakuje: " . $brakuje . " zł";',
      output: "Koszt: 21 zł\nBrakuje: 1 zł",
    },
    questions: [
      {
        prompt: "Ile wynosi 17 % 5?",
        options: ["3", "2", "3.4"],
        answer: 1,
        explanation: "Trzy piątki dają 15. Reszta to 17 − 15 = 2.",
      },
      {
        prompt: "Co wypisze kod?",
        code: "$x = 4;\n$x += 2;\n$x++;\necho $x;",
        options: ["6", "4", "7"],
        answer: 2,
        explanation: "4 + 2 + 1 = 7.",
      },
      {
        prompt: "Ile wynosi 2 + 3 * 4?",
        options: ["14", "20", "24"],
        answer: 0,
        explanation: "Najpierw mnożenie: 3 * 4 = 12, następnie 2 + 12 = 14.",
      },
    ],
  },
  {
    id: "warunki",
    title: "Warunki i decyzje",
    short: "if, elseif, else oraz porównania",
    minutes: 25,
    goals: [
      "Budujesz rozgałęzienia programu",
      "Odróżniasz przypisanie od porównania",
      "Łączysz warunki przez && i ||",
    ],
    sections: [
      {
        title: "Jeżeli… w przeciwnym razie…",
        text: "if wykonuje blok w klamrach, gdy warunek jest prawdziwy. else obsługuje pozostałe przypadki. Porównania to m.in. >, <, >=, <=, === (ta sama wartość i typ) oraz !== (inna wartość lub typ).",
        code: '<?php\n$wiek = 16;\nif ($wiek >= 18) {\n    echo "Pełnoletni";\n} else {\n    echo "Niepełnoletni";\n}',
        output: "Niepełnoletni",
        explanation:
          "16 >= 18 jest fałszem, więc wykonuje się tylko blok else.",
      },
      {
        title: "Więcej niż dwie możliwości",
        text: "elseif sprawdza kolejny warunek, jeśli poprzedni nie został spełniony. W łańcuchu if / elseif / else wykona się pierwszy pasujący blok. Dlatego przy progach punktowych zaczynamy od najwyższego.",
        code: '<?php\n$punkty = 75;\nif ($punkty >= 90) {\n    echo "Bardzo dobrze";\n} elseif ($punkty >= 50) {\n    echo "Zaliczone";\n} else {\n    echo "Do poprawy";\n}',
        output: "Zaliczone",
      },
      {
        title: "Porównanie to nie przypisanie",
        text: '= przypisuje wartość. == porównuje wartości z możliwą konwersją typów. === porównuje wartość i typ; na początku najbezpieczniej używać go do sprawdzania równości. Liczba 5 i tekst "5" nie są identyczne.',
        code: '<?php\n$liczba = 5;\nif ($liczba === 5) {\n    echo "To liczba pięć";\n}',
        output: "To liczba pięć",
      },
      {
        title: "Łączenie warunków",
        text: "&& oznacza „i” — oba warunki muszą być prawdziwe. || oznacza „lub” — wystarczy jeden. ! zaprzecza wartości logicznej. Stosuj nawiasy, żeby intencja była czytelna.",
        code: '<?php\n$wiek = 16;\n$maLegitymacje = true;\nif (($wiek < 18) && $maLegitymacje) {\n    echo "Bilet ulgowy";\n}',
        output: "Bilet ulgowy",
      },
    ],
    mistake:
      "Nie dopisuj średnika bezpośrednio po if (warunek). if ($x > 0); kończy instrukcję warunkową, a następny blok nie jest już od niej zależny.",
    task: {
      prompt:
        "Dla całkowitej zmiennej $liczba sprawdź, czy jest parzysta. Wyświetl „Parzysta” lub „Nieparzysta”. Przetestuj 8 i 7.",
      hint: "Sprawdź, czy $liczba % 2 jest identyczne z 0.",
      solution:
        '<?php\n$liczba = 8;\nif ($liczba % 2 === 0) {\n    echo "Parzysta";\n} else {\n    echo "Nieparzysta";\n}',
      output: "Parzysta",
    },
    questions: [
      {
        prompt: "Który operator sprawdza równość wartości i typu?",
        options: ["=", "==", "==="],
        answer: 2,
        explanation: "=== porównuje wartość i typ; = przypisuje.",
      },
      {
        prompt: "Kiedy A && B jest prawdą?",
        options: [
          "Gdy przynajmniej jeden warunek jest prawdziwy",
          "Gdy oba są prawdziwe",
          "Gdy oba są fałszywe",
        ],
        answer: 1,
        explanation: "Koniunkcja && wymaga prawdziwości obu warunków.",
      },
      {
        prompt: "Co wypisze kod?",
        code: '$x = 10;\nif ($x > 5) {\n    echo "A";\n} elseif ($x > 0) {\n    echo "B";\n} else {\n    echo "C";\n}',
        options: ["A", "AB", "B"],
        answer: 0,
        explanation: "W łańcuchu wykona się tylko pierwszy pasujący blok.",
      },
    ],
  },
  {
    id: "petla-for",
    title: "Pętla for",
    short: "Powtarzaj instrukcje z licznikiem",
    minutes: 25,
    goals: [
      "Rozumiesz trzy części for",
      "Śledzisz licznik krok po kroku",
      "Unikasz błędu o jeden obrót",
    ],
    sections: [
      {
        title: "Po co nam pętle?",
        text: "Zamiast pisać pięć podobnych instrukcji echo, zapisujemy jedną instrukcję w pętli. Każde wykonanie jej bloku to iteracja. for jest wygodne, gdy potrafisz określić zakres licznika.",
        code: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    echo $i . " ";\n}',
        output: "1 2 3 4 5 ",
        explanation:
          "Start: $i = 1. Warunek: $i <= 5. Krok po wykonaniu bloku: $i++. Spacje są częścią wyświetlanego tekstu.",
      },
      {
        title: "Kolejność wykonania",
        text: "1. Inicjalizacja — tylko raz. 2. Sprawdzenie warunku. 3. Jeśli prawda: wykonanie bloku. 4. Aktualizacja licznika. 5. Powrót do sprawdzenia warunku. Jeśli warunek jest fałszywy już na początku, blok nie wykona się ani razu.",
        code: '<?php\nfor ($i = 1; $i <= 3; $i++) {\n    echo $i . " ";\n}',
        output: "1 2 3 ",
        explanation:
          "Dla i = 1, 2 i 3 warunek jest prawdziwy. Po zwiększeniu do 4 sprawdzamy 4 <= 3: fałsz, koniec. Po pętli $i wynosi 4.",
      },
      {
        title: "Odliczanie i większy krok",
        text: "Licznik nie musi rosnąć o 1. Możesz go zmniejszać albo zwiększać o 2. Warunek musi pasować do kierunku zmian.",
        code: '<?php\nfor ($i = 6; $i >= 0; $i -= 2) {\n    echo $i . " ";\n}',
        output: "6 4 2 0 ",
      },
      {
        title: "Sumowanie w pętli",
        text: "Sumę przygotowujemy przed pętlą. W każdym obrocie dodajemy kolejną liczbę. Jeśli zerujesz sumę wewnątrz bloku, tracisz wcześniejszy wynik.",
        code: "<?php\n$suma = 0;\nfor ($i = 1; $i <= 4; $i++) {\n    $suma += $i;\n}\necho $suma;",
        output: "10",
        explanation:
          "Kolejne wartości sumy: 1, 3, 6, 10. echo jest poza pętlą, więc wyświetlamy tylko końcowy wynik.",
      },
    ],
    mistake:
      "$i < 5 i $i <= 5 to nie to samo: przy starcie od 1 pierwsza wersja da 4 iteracje, a druga 5. Nie dopisuj też średnika po nagłówku for.",
    task: {
      prompt:
        "Pętlą for wyświetl liczby parzyste od 2 do 10 włącznie, oddzielone spacjami.",
      hint: "Zacznij od 2, sprawdzaj <= 10 i zwiększaj licznik o 2.",
      solution:
        '<?php\nfor ($i = 2; $i <= 10; $i += 2) {\n    echo $i . " ";\n}',
      output: "2 4 6 8 10 ",
    },
    questions: [
      {
        prompt: "Ile razy wykona się blok?",
        code: "for ($i = 0; $i < 4; $i++) {\n    echo $i;\n}",
        options: ["3", "4", "5"],
        answer: 1,
        explanation: "Licznik przyjmie wartości 0, 1, 2, 3 — cztery iteracje.",
      },
      {
        prompt: "Kiedy wykonuje się $i++ w typowej pętli for?",
        options: [
          "Przed pierwszym sprawdzeniem warunku",
          "Tylko raz na końcu programu",
          "Po bloku, przed kolejnym sprawdzeniem warunku",
        ],
        answer: 2,
        explanation: "Kolejność to: warunek → blok → krok → warunek.",
      },
      {
        prompt: "Co wypisze kod?",
        code: "$s = 0;\nfor ($i = 1; $i <= 3; $i++) {\n    $s += $i;\n}\necho $s;",
        options: ["6", "3", "123"],
        answer: 0,
        explanation: "Sumujemy 1 + 2 + 3 = 6, a echo jest po pętli.",
      },
    ],
  },
  {
    id: "petla-while",
    title: "Pętla while",
    short: "Powtarzaj, dopóki warunek jest prawdziwy",
    minutes: 20,
    goals: [
      "Zapisujesz pętlę while",
      "Dbasz o zmianę warunku",
      "Rozpoznajesz nieskończoną pętlę",
    ],
    sections: [
      {
        title: "Najpierw warunek, potem blok",
        text: "while sprawdza warunek przed każdym wykonaniem bloku. Licznik przygotowujemy przed pętlą, a zmieniamy w jej środku. while jest przydatne, gdy ważniejszy jest warunek zakończenia niż z góry podana liczba obrotów.",
        code: '<?php\n$i = 1;\nwhile ($i <= 3) {\n    echo $i . " ";\n    $i++;\n}',
        output: "1 2 3 ",
        explanation:
          "To odpowiednik poznanej pętli for. Kiedy $i wzrośnie do 4, warunek stanie się fałszywy.",
      },
      {
        title: "Warunek nie musi dotyczyć licznika",
        text: "Możemy np. podwajać oszczędności, dopóki nie osiągną celu. Przed uruchomieniem zastanów się, czy wartości w pętli rzeczywiście przybliżają do końca.",
        code: "<?php\n$oszczednosci = 10;\nwhile ($oszczednosci < 50) {\n    $oszczednosci *= 2;\n}\necho $oszczednosci;",
        output: "80",
        explanation:
          "Kolejne kwoty to 10 → 20 → 40 → 80. Pętla kończy się po osiągnięciu co najmniej 50, a nie dokładnie 50.",
      },
      {
        title: "Pętla może nie ruszyć",
        text: "Jeśli pierwszy test warunku da false, PHP ominie cały blok. Instrukcje po pętli wykonają się normalnie.",
        code: '<?php\n$i = 5;\nwhile ($i < 3) {\n    echo "Obrót ";\n    $i++;\n}\necho "Koniec";',
        output: "Koniec",
      },
    ],
    mistake:
      "Brak $i++ w pętli while ($i <= 3) może oznaczać nieskończoną pętlę. Nie uruchamiaj jej „na próbę” — najpierw prześledź, co zmienia warunek.",
    task: {
      prompt:
        "Użyj while, żeby odliczyć od 5 do 1. Po zakończeniu wyświetl „Start!”.",
      hint: "Zacznij od $i = 5. Warunek: $i >= 1. W bloku zmniejszaj $i.",
      solution:
        '<?php\n$i = 5;\nwhile ($i >= 1) {\n    echo $i . " ";\n    $i--;\n}\necho "Start!";',
      output: "5 4 3 2 1 Start!",
    },
    questions: [
      {
        prompt: "Ile razy wykona się blok?",
        code: "$i = 5;\nwhile ($i < 3) {\n    $i++;\n}",
        options: ["1", "2", "0"],
        answer: 2,
        explanation: "Warunek 5 < 3 jest od początku fałszywy.",
      },
      {
        prompt: "Czego brakuje w tej pętli?",
        code: "$i = 1;\nwhile ($i <= 3) {\n    echo $i;\n}",
        options: ["Zmiany $i, np. $i++", "Dodatkowego echo", "Znacznika HTML"],
        answer: 0,
        explanation: "$i pozostaje równe 1, więc warunek stale jest prawdziwy.",
      },
      {
        prompt: "Jaka wartość zostanie wypisana?",
        code: "$x = 2;\nwhile ($x < 10) {\n    $x *= 2;\n}\necho $x;",
        options: ["10", "16", "8"],
        answer: 1,
        explanation: "2 → 4 → 8 → 16. Dopiero 16 nie spełnia warunku < 10.",
      },
    ],
  },
  {
    id: "do-while",
    title: "do...while, break i continue",
    short: "Minimum jeden obrót i sterowanie pętlą",
    minutes: 20,
    goals: [
      "Odróżniasz while od do...while",
      "Przerywasz pętlę przez break",
      "Pomijasz obrót przez continue",
    ],
    sections: [
      {
        title: "Najpierw blok, potem warunek",
        text: "do...while sprawdza warunek dopiero po wykonaniu bloku. Dlatego blok wykona się przynajmniej raz, nawet gdy warunek od początku jest fałszywy. Po while (warunek) wymagany jest średnik.",
        code: "<?php\n$i = 5;\ndo {\n    echo $i;\n    $i++;\n} while ($i < 3);",
        output: "5",
        explanation:
          "Najpierw wypisujemy 5 i zwiększamy $i do 6. Dopiero teraz sprawdzamy 6 < 3. To fałsz, więc kończymy.",
      },
      {
        title: "break kończy pętlę",
        text: "break natychmiast opuszcza najbliższą pętlę. Dalsze instrukcje jej bloku już się nie wykonują. Program kontynuuje pracę za pętlą.",
        code: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    if ($i === 3) {\n        break;\n    }\n    echo $i . " ";\n}',
        output: "1 2 ",
        explanation:
          "Gdy $i wynosi 3, break następuje przed echo, więc liczba 3 nie zostaje wypisana.",
      },
      {
        title: "continue pomija resztę obrotu",
        text: "continue nie kończy całej pętli. Pomija pozostałą część aktualnego obrotu. W for potem wykona się krok licznika i kolejny test warunku. W while uważaj, żeby nie ominąć zmiany licznika.",
        code: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    if ($i === 3) {\n        continue;\n    }\n    echo $i . " ";\n}',
        output: "1 2 4 5 ",
        explanation: "Pomijamy tylko echo dla 3. Pętla dochodzi do 5.",
      },
    ],
    mistake:
      "Nie myl break z continue: pierwsze kończy pętlę, drugie tylko bieżący obrót. W do...while pamiętaj o średniku na samym końcu.",
    task: {
      prompt:
        "Pętlą for przejdź od 1 do 10. Pomiń 4 przez continue, a po dojściu do 7 przerwij pętlę przed wypisaniem tej liczby.",
      hint: "Sprawdź warunki pomijania i przerywania przed echo.",
      solution:
        '<?php\nfor ($i = 1; $i <= 10; $i++) {\n    if ($i === 4) {\n        continue;\n    }\n    if ($i === 7) {\n        break;\n    }\n    echo $i . " ";\n}',
      output: "1 2 3 5 6 ",
    },
    questions: [
      {
        prompt: "Która pętla wykona blok przynajmniej raz?",
        options: ["while", "do...while", "Każda for"],
        answer: 1,
        explanation: "do...while testuje warunek po wykonaniu bloku.",
      },
      {
        prompt: "Co robi break w pojedynczej pętli?",
        options: ["Kończy całą pętlę", "Pomija tylko echo", "Zwiększa licznik"],
        answer: 0,
        explanation: "break opuszcza pętlę, nie tylko pojedynczą instrukcję.",
      },
      {
        prompt: "Jaki będzie wynik?",
        code: "for ($i = 1; $i <= 3; $i++) {\n    if ($i === 2) { continue; }\n    echo $i;\n}",
        options: ["1", "123", "13"],
        answer: 2,
        explanation:
          "Dla 2 pomijamy echo, ale wykonujemy następny obrót dla 3.",
      },
    ],
  },
  {
    id: "foreach",
    title: "Tablice i pętla foreach",
    short: "Przechodź po liście wartości",
    minutes: 20,
    goals: [
      "Tworzysz prostą tablicę",
      "Odczytujesz element po indeksie",
      "Przechodzisz po wartościach przez foreach",
    ],
    sections: [
      {
        title: "Tablica przechowuje wiele wartości",
        text: "Zamiast trzech osobnych zmiennych możemy zapisać listę w jednej tablicy. Elementy oddzielamy przecinkami i otaczamy nawiasami kwadratowymi. W tak utworzonej liście pierwszy indeks to 0, drugi 1 itd.",
        code: "<?php\n$oceny = [4, 5, 3];\necho $oceny[0];",
        output: "4",
        explanation:
          "$oceny[0] to pierwszy element. Nie odczytuj indeksu 3 — w tej tablicy go nie ma.",
      },
      {
        title: "foreach bierze kolejne wartości",
        text: "foreach ($tablica as $element) przypisuje kolejną wartość do zmiennej $element i wykonuje blok. Nie musisz ręcznie ustawiać indeksu ani zwiększać licznika. Pusta tablica oznacza zero obrotów.",
        code: '<?php\n$imiona = ["Ola", "Jan", "Ewa"];\nforeach ($imiona as $imie) {\n    echo "Cześć, " . $imie . "!<br>";\n}',
        output: "Cześć, Ola!\nCześć, Jan!\nCześć, Ewa!",
      },
      {
        title: "Sumowanie i średnia",
        text: "count($oceny) zwraca liczbę elementów. Sumę obliczamy pętlą i dzielimy przez tę liczbę. Przed dzieleniem trzeba sprawdzić, czy tablica nie jest pusta.",
        code: '<?php\n$oceny = [4, 5, 3];\n$suma = 0;\nforeach ($oceny as $ocena) {\n    $suma += $ocena;\n}\nif (count($oceny) > 0) {\n    echo $suma / count($oceny);\n} else {\n    echo "Brak ocen";\n}',
        output: "4",
        explanation:
          "Suma to 12, liczba elementów to 3, więc średnia wynosi 4.",
      },
    ],
    mistake:
      "Nie dodawaj $ocena++ tylko po to, by przejść dalej. foreach samo pobiera kolejny element. Zwykłe foreach kopiuje wartość do zmiennej — zmiana $ocena nie aktualizuje w ten sposób tablicy.",
    task: {
      prompt:
        "Dla tablicy cen [10, 25, 5] oblicz łączny koszt zakupów za pomocą foreach i wyświetl go z dopiskiem zł.",
      hint: "Przed pętlą ustaw $suma = 0, a w środku dodawaj kolejne ceny.",
      solution:
        '<?php\n$ceny = [10, 25, 5];\n$suma = 0;\nforeach ($ceny as $cena) {\n    $suma += $cena;\n}\necho $suma . " zł";',
      output: "40 zł",
    },
    questions: [
      {
        prompt: "Jaki indeks ma pierwszy element listy [4, 5, 3]?",
        options: ["1", "4", "0"],
        answer: 2,
        explanation: "Automatyczne indeksy tej tablicy zaczynają się od 0.",
      },
      {
        prompt: "Ile razy wykona się foreach dla pustej tablicy []?",
        options: ["0", "1", "Nieskończenie wiele razy"],
        answer: 0,
        explanation: "Nie ma elementów, więc nie ma iteracji.",
      },
      {
        prompt: "Co wypisze kod?",
        code: "$s = 0;\nforeach ([2, 4, 6] as $n) {\n    $s += $n;\n}\necho $s;",
        options: ["6", "12", "246"],
        answer: 1,
        explanation: "2 + 4 + 6 = 12.",
      },
    ],
  },
  {
    id: "podsumowanie",
    title: "Projekt: raport liczb",
    short: "Połącz zmienne, warunki i pętle",
    minutes: 30,
    goals: [
      "Samodzielnie planujesz rozwiązanie",
      "Łączysz warunek z pętlą",
      "Testujesz granice i sprawdzasz wynik",
    ],
    sections: [
      {
        title: "Zacznij od planu, nie od kodu",
        text: "Zbudujemy raport liczb od 1 do ustalonego limitu. Dla każdej liczby wypiszemy, czy jest parzysta. Na końcu pokażemy sumę. Plan: ustaw limit i sumę → przejdź pętlą przez liczby → sprawdź parzystość → dodaj do sumy → pokaż podsumowanie.",
      },
      {
        title: "Warunek wewnątrz pętli",
        text: "W każdym obrocie if sprawdza aktualną wartość $i. Nie decyduje o zakończeniu pętli — za to nadal odpowiada warunek w nagłówku for.",
        code: '<?php\n$limit = 3;\n$suma = 0;\nfor ($i = 1; $i <= $limit; $i++) {\n    if ($i % 2 === 0) {\n        echo $i . " — parzysta<br>";\n    } else {\n        echo $i . " — nieparzysta<br>";\n    }\n    $suma += $i;\n}\necho "Suma: " . $suma;',
        output: "1 — nieparzysta\n2 — parzysta\n3 — nieparzysta\nSuma: 6",
      },
      {
        title: "Sprawdź przypadki graniczne",
        text: "Dla limitu 1 ma być jeden obrót i suma 1. Dla limitu 0 nie będzie żadnego obrotu i suma pozostanie 0. Dla limitu 5 suma wyniesie 15. Testuj małe liczby, których wynik potrafisz policzyć ręcznie.",
      },
      {
        title: "Którą pętlę wybrać?",
        text: "for: znany zakres licznika. while: powtarzanie zależne od warunku sprawdzanego przed blokiem. do...while: blok musi wykonać się choć raz. foreach: kolejne elementy tablicy. Często da się użyć kilku różnych pętli — wybierz najczytelniejszą.",
      },
    ],
    mistake:
      "Jeśli wynik jest zły, wypisz po kolei wartości licznika i sumy. Sprawdź: wartość początkową, < lub <=, miejsce aktualizacji i położenie echo względem klamer.",
    task: {
      prompt:
        "Napisz raport dla liczb od 1 do 10: wypisz tylko liczby parzyste, policz ich sumę i liczbę wystąpień. Oczekiwane podsumowanie: suma 30, liczba parzystych 5.",
      hint: "Przygotuj $suma = 0 i $ile = 0 przed pętlą. Wewnątrz if dla liczb parzystych wypisuj, sumuj i zwiększaj licznik wystąpień.",
      solution:
        '<?php\n$suma = 0;\n$ile = 0;\nfor ($i = 1; $i <= 10; $i++) {\n    if ($i % 2 === 0) {\n        echo $i . " ";\n        $suma += $i;\n        $ile++;\n    }\n}\necho "<br>Suma: " . $suma;\necho "<br>Liczba parzystych: " . $ile;',
      output: "2 4 6 8 10 \nSuma: 30\nLiczba parzystych: 5",
    },
    questions: [
      {
        prompt: "Gdzie wyzerować sumę, żeby sumować wszystkie iteracje?",
        options: [
          "Na początku każdego obrotu",
          "Przed pętlą",
          "Po każdym dodawaniu",
        ],
        answer: 1,
        explanation:
          "Suma musi zachować wcześniejsze składniki pomiędzy obrotami.",
      },
      {
        prompt: "Jak sprawdzić parzystość liczby całkowitej $n?",
        options: ["$n / 2 === 0", "$n = 2", "$n % 2 === 0"],
        answer: 2,
        explanation: "Liczba parzysta ma resztę 0 z dzielenia przez 2.",
      },
      {
        prompt:
          "Która pętla najprościej przejdzie po wszystkich elementach tablicy?",
        options: ["foreach", "do...while bez warunku", "if"],
        answer: 0,
        explanation:
          "foreach jest przeznaczone do przechodzenia po elementach. if nie jest pętlą.",
      },
    ],
  },
];

export const PHP_MINUTES = PHP_LESSONS.reduce(
  (total, lesson) => total + lesson.minutes,
  0,
);
