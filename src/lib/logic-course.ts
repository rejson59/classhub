import type { CircuitDefinition, GateKind } from "./logic";

export type LogicExample = {
  title: string;
  expression: string;
  steps: string[];
  result: string;
  note?: string;
};

export type LogicLesson = {
  id: string;
  num: number;
  title: string;
  short: string;
  minutes: number;
  goals: string[];
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  /** Interactive gate table shown for this lesson, when it introduces gates. */
  gates?: GateKind[];
  /** Interactive circuit shown for this lesson, when it is about building circuits. */
  circuit?: CircuitDefinition["id"];
  examples: LogicExample[];
  exercise: {
    prompt: string;
    input: string;
    answer: string;
    hint: string;
  };
  quiz: {
    prompt: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
};

export const LOGIC_LESSONS: LogicLesson[] = [
  {
    id: "bity-i-zdania",
    num: 1,
    title: "Bity, prawda i fałsz",
    short: "Wartości logiczne, koniunkcja, alternatywa i negacja w codziennym języku.",
    minutes: 11,
    goals: [
      "Wyjaśnić, że w logice cyfrowej są tylko dwie wartości: 0 (fałsz) i 1 (prawda).",
      "Odróżnić koniunkcję od alternatywy w zdaniu „i” / „lub”.",
      "Negować pojedyncze zmienne i całe wyrażenia.",
    ],
    sections: [
      {
        heading: "Dwie wartości",
        paragraphs: [
          "W elektronice cyfrowej wszystko sprowadza się do napięcia: wysokie lub niskie. Umawiamy się, że stan wysokie to logiczna jedynka (prawda), a niskie — zero (fałsz). Każde zdanie w logice także może być prawdziwe albo fałszywe — nie ma stanu pośredniego.",
          "Zmienną logiczną oznaczamy literami A, B, C… Każda może przyjąć wartość 0 lub 1. Wyrażenie logiczne łączy zmienne operatorami i samo też daje wynik 0 lub 1.",
        ],
      },
      {
        heading: "I, lub, nie",
        paragraphs: [
          "Koniunkcja (AND, „i”) jest prawdziwa tylko wtedy, gdy oba zdania są prawdziwe. „Świeci słońce i nie pada” — wystarczy jeden fałsz, aby całe zdanie było fałszywe. Alternatywa (OR, „lub”) jest prawdziwa, gdy przynajmniej jedno zdanie jest prawdziwe.",
          "Negacja (NOT, „nie”) odwraca wartość zdania. Szczególną uwagę trzeba zachować przy negowaniu złożonych zdań — o tym, że ¬(A ∧ B) to nie to samo co (¬A) ∧ B, przekonasz się w lekcji o prawach de Morgana.",
        ],
      },
      {
        heading: "Gdzie to widać w codzienności?",
        paragraphs: [
          "Włącznik światła na schodach działa jak XOR: jedno z dwóch miejsc jest włączone, ale nigdy oba naraz — wtedy światło gaśnie. Alarm samochodu uruchamia się przy AND: drzwi otwarte i zapłon wyłączony. Bramki logiczne to po prostu utrwalone zasady zdań warunkowych w formie układów elektrycznych.",
          "Rozszerzając to na kilka sygnałów: pralka startuje, gdy drzwiczki są zamknięte i wciśnięto Start (AND); światło na klatce zapala czujnik z parteru lub z piętra (OR); lampka z czujnikiem zmierzchu świeci, gdy nie jest jasno (NOT). Te same schematy powtarzają się w wszystkich urządzeniach — od czajnika po serwerownię.",
        ],
      },
    ],
    examples: [
      {
        title: "Alarm — koniunkcja",
        expression: "Y = D · Z (drzwi otwarte i zapłon wyłączony)",
        steps: ["D = 1 (drzwi otwarte), Z = 0 (zapłon wyłączony)", "Y = 1 · 1 = 1 — alarm się włącza"],
        result: "Y = 1, alarm aktywny",
      },
      {
        title: "Poświetlenie — alternatywa",
        expression: "Y = P + M (pilot lub przycisk manualny)",
        steps: ["P = 0, M = 1", "Y = 0 + 1 = 1 — lampka się zapala"],
        result: "Y = 1, lampka świeci",
        note: "W logice „lub” nie wyklucza drugiej opcji. OR daje 1 także przy dwóch jedynkach.",
      },
    ],
    exercise: {
      prompt: "Oblicz 1 · (0 + 1). Wpisz 0 lub 1.",
      input: "1 · (0 + 1)",
      answer: "1",
      hint: "Najpierw nawias: 0 + 1 = 1. Potem 1 · 1 = 1.",
    },
    quiz: [
      {
        prompt: "Ile wartości może przyjmować zmienna logiczna?",
        options: ["dwie: 0 i 1", "trzy: 0, 1 i 2", "dziesięć: 0–9", "nieskończenie wiele"],
        answer: 0,
        explanation: "W logice dwuwartościowej są tylko fałsz (0) i prawda (1).",
      },
      {
        prompt: "Kiedy koniunkcja A · B jest prawdziwa?",
        options: ["gdy A = 0", "gdy co najmniej jedno jest 1", "gdy oba są 1", "gdy oba są 0"],
        answer: 2,
        explanation: "Iloczyn logiczny daje 1 tylko dla 1 · 1.",
      },
      {
        prompt: "Ile wynosi 0 + 1?",
        options: ["0", "1", "2", "nie da się obliczyć"],
        answer: 1,
        explanation: "Suma logiczna daje 1, gdy przynajmniej jedno wejście jest 1. To nie jest zwykłe dodawanie: 1 + 1 = 1.",
      },
      {
        prompt: "Co daje negacja 1?",
        options: ["0", "1", "2", "−1"],
        answer: 0,
        explanation: "NOT zamienia 1 na 0, a 0 na 1.",
      },
    ],
  },
  {
    id: "wyrazenia-i-tautologie",
    num: 2,
    title: "Wyrażenia logiczne i tautologie",
    short: "Wartości 0/1, kolejność działań i sprawdzanie, czy zdanie jest zawsze prawdziwe.",
    minutes: 14,
    goals: [
      "Obliczyć wartość wyrażenia logicznego złożonego z 0 i 1.",
      "Stosować kolejność działań: nawiasy, NOT, AND, OR.",
      "Rozpoznać tautologię, sprzeczność i zdanie zależne od zmiennych.",
    ],
    sections: [
      {
        heading: "Wyrażenie logiczne ma wartość",
        paragraphs: [
          "Wyrażenie logiczne budujemy ze zmiennych, stałych 0 i 1, nawiasów oraz operatorów. Każde takie wyrażenie ma wartość: prawda (1) albo fałsz (0). Wartość obliczamy tak samo jak w arytmetyce — krok po kroku, od najbardziej zagnieżdżonego nawiasu.",
          "Na przykład dla A = 1 i B = 0 wyrażenie (A + B) · ¬B ma wartość (1 + 0) · ¬0 = 1 · 1 = 1. Kolejność działań w logice: najpierw nawiasy, potem negacja NOT, następnie AND (koniunkcja), a na końcu OR (alternatywa).",
        ],
        list: [
          "NOT wiąże najsilniej — dotyczy tylko tego, co stoi bezpośrednio za nim.",
          "AND przed OR: A + B · C czytamy jak A + (B · C).",
          "Nawiasy zmieniają wszystko: (A + B) · C to co innego niż A + B · C.",
        ],
      },
      {
        heading: "Tautologie, sprzeczności i zdania zależne",
        paragraphs: [
          "Niektóre wyrażenia są prawdziwe niezależnie od wartości zmiennych — nazywamy je tautologiami. Przykładem jest A + ¬A: cokolwiek podstawimy, wynik to 1. Inne są zawsze fałszywe, jak A · ¬A — to sprzeczności. Trzeci typ to zdania zależne: ich wartość zmienia się razem ze zmiennymi.",
          "Najpewniejszy sposób rozstrzygnięcia to tablica prawdy. Jeśli kolumna wyniku zawiera same jedynki — tautologia; same zera — sprzeczność; mieszankę — zdanie zależne. W narzędziach poniżej maska 0xFFFF oznacza tautologię, a 0x0000 sprzeczność.",
        ],
      },
      {
        heading: "Po co to wszystko?",
        paragraphs: [
          "Warunki w programie to wyrażenia logiczne. Jeśli warunek jest tautologią, to niezależnie od danych program wykona dany blok zawsze — a to zwykle błąd lub niepotrzebny kod. Sprzeczny warunek nigdy się nie wykona. Analiza tautologii pozwala też dowodzić, że dwa schematy bramek robią to samo.",
          "Klasycznymi tautologiami są prawa de Morgana, prawo wyłączonego środka (A + ¬A) oraz zakaz sprzeczności ¬(A · ¬A). W kolejnych lekcjach wykorzystasz je do upraszczania układów.",
        ],
      },
    ],
    examples: [
      {
        title: "Obliczenie z wartościami",
        expression: "Y = (A + B) · ¬B dla A = 1, B = 0",
        steps: ["Podstawiamy: (1 + 0) · ¬0", "Nawias: 1 + 0 = 1", "Negacja: ¬0 = 1", "Y = 1 · 1 = 1"],
        result: "Y = 1",
      },
      {
        title: "Kolejność działań",
        expression: "Y = A + B · ¬C dla A = 0, B = 1, C = 1",
        steps: ["Najpierw NOT: ¬C = 0", "Potem AND: B · 0 = 0", "Na końcu OR: A + 0 = 0 + 0 = 0"],
        result: "Y = 0",
        note: "Bez nawiasów AND i NOT mają pierwszeństwo — dopiero potem wykonujemy OR.",
      },
      {
        title: "Tautologia czy nie?",
        expression: "Y = A + ¬A · B",
        steps: ["Dla A = 1 wyrażenie daje 1 (OR z jedynką).", "Dla A = 0 zostaje ¬A · B = 1 · B = B.", "Dla A = 0, B = 0 wynik to 0 — zdanie zależy od zmiennych."],
        result: "To nie tautologia — to zdanie zależne",
      },
    ],
    exercise: {
      prompt: "Oblicz wartość wyrażenia (1 + 0) · ¬1. Wpisz 0 lub 1.",
      input: "(1 + 0) · ¬1",
      answer: "0",
      hint: "Najpierw nawias: 1 + 0 = 1. Potem negacja: ¬1 = 0. Na końcu iloczyn: 1 · 0 = 0.",
    },
    quiz: [
      {
        prompt: "Który operator wiąże najsilniej w wyrażeniu bez nawiasów?",
        options: ["OR", "AND", "NOT", "wszystkie tak samo"],
        answer: 2,
        explanation: "Negacja NOT wiąże najsilniej, potem AND, a na końcu OR.",
      },
      {
        prompt: "Czym jest tautologia?",
        options: ["wyrażeniem zawsze prawdziwym", "wyrażeniem zawsze fałszywym", "wyrażeniem zależnym od zmiennych", "bramką uniwersalną"],
        answer: 0,
        explanation: "Tautologia daje 1 dla każdego podstawienia zmiennych.",
      },
      {
        prompt: "Ile wynosi (1 + 0) · ¬1?",
        options: ["0", "1", "2", "nie da się obliczyć"],
        answer: 0,
        explanation: "1 + 0 = 1, ¬1 = 0, a 1 · 0 = 0.",
      },
      {
        prompt: "Jak nazywa się wyrażenie A · ¬A?",
        options: ["tautologia", "sprzeczność", "zdanie zależne", "alternatywa"],
        answer: 1,
        explanation: "A i ¬A nie mogą być jednocześnie prawdziwe — iloczyn zawsze daje 0, więc to sprzeczność.",
      },
      {
        prompt: "W jakiej kolejności wykonujemy działania w logice?",
        options: ["OR, AND, NOT", "nawiasy, NOT, AND, OR", "AND, OR, NOT", "od lewej do prawej bez reguł"],
        answer: 1,
        explanation: "Najpierw nawiasy, potem negacja, następnie AND, a na końcu OR.",
      },
    ],
  },
  {
    id: "bramki-podstawowe",
    num: 3,
    title: "Bramki AND, OR i NOT",
    short: "Symbole, tablice prawdy i zasada działania trzech podstawowych bramek.",
    minutes: 13,
    goals: [
      "Narysować symbol każdej z bramek podstawowych.",
      "Zbudować tablicę prawdy bramki dwuwejściowej.",
      "Obliczyć wyjście bramki na podstawie stanów wejść.",
    ],
    sections: [
      {
        heading: "Bramka to fizyczny operator",
        paragraphs: [
          "Bramka logiczna to układ elektroniczny, który realizuje jeden operator logiczny. AND ma dwa wejścia i wyjście, OR także dwa wejścia i wyjście, a NOT jedno wejście i jedno wyjście. Na schematach bramki rysuje się symbolami: prostokąt z zaokrąglonym lewym bokiem i etykietą & dla AND, prostokąt z ≥ 1 dla OR oraz prostokąt z 1 i kółkiem na wyjściu dla NOT.",
          "Koło na wyjściu oznacza negację. Dlatego bramka NAND to symbol AND z kółkiem, a NOR to OR z kółkiem. W tablicach prawdy staramy się wypisać wszystkie możliwe kombinacje wejść — dla dwóch wejść są cztery wiersze.",
        ],
      },
      {
        heading: "Tablice prawdy",
        paragraphs: [
          "Tablica prawdy bramki AND: 0·0 = 0, 0·1 = 0, 1·0 = 0, 1·1 = 1. OR: 0+0 = 0, 0+1 = 1, 1+0 = 1, 1+1 = 1. NOT: ¬0 = 1, ¬1 = 0. Wiersze zapisujemy w ustalonej kolejności, zwykle od 00 do 11.",
          "Zasada: dla n wejść tablica ma 2ⁿ wierszy. Dla dwóch wejść to 4, dla trzech 8, dla czterech 16. Ta zależność pozwala sprawdzić, czy tablica jest kompletna.",
        ],
      },
      {
        heading: "Rozpoznawanie bramek",
        paragraphs: [
          "Jeśli na wyjściu pojawia się 0 tylko w jednym wierszu, a w pozostałych 1 — to bramka NAND (dla wejść 1,1). Jeśli 1 tylko w jednym wierszu — AND. Jeśli 1 w trzech z czterech wierszy — NOR, a 0 w trzech — OR. To szybki sposób rozpoznawania bramek po tablicy, bez zaglądania do notatek.",
          "Zapamiętaj też wyobrażenie z przyciskami: AND to dwa przyciski połączone szeregowo — prąd musi przejść przez oba, więc stan wysoki wymaga dwóch jedynek. OR to przyciski równoległe — wystarczy nacisnąć jeden. Dzięki temu rozróżnienie AND i OR przestaje być abstrakcyjne.",
        ],
      },
    ],
    gates: ["AND", "OR", "NOT"],
    examples: [
      {
        title: "Bramka AND",
        expression: "Y = A · B",
        steps: ["Tablica: 00 → 0, 01 → 0, 10 → 0, 11 → 1"],
        result: "Y = 1 tylko dla A = 1 i B = 1",
      },
      {
        title: "Bramka OR",
        expression: "Y = A + B",
        steps: ["Tablica: 00 → 0, 01 → 1, 10 → 1, 11 → 1"],
        result: "Y = 1, gdy co najmniej jedno wejście jest 1",
      },
      {
        title: "Bramka NOT",
        expression: "Y = ¬A",
        steps: ["Tablica: 0 → 1, 1 → 0"],
        result: "Y jest zawsze przeciwieństwem A",
      },
    ],
    exercise: {
      prompt: "Bramka AND otrzymuje A = 1 i B = 0. Jaki sygnał pojawi się na wyjściu? Wpisz 0 lub 1.",
      input: "AND(1, 0)",
      answer: "0",
      hint: "AND daje 1 tylko, gdy oba wejścia są jedynkami. Tutaj jedno jest zerem, więc wynik to 0.",
    },
    quiz: [
      {
        prompt: "Ile wierszy ma tablica prawdy bramki dwuwejściowej?",
        options: ["2", "3", "4", "8"],
        answer: 2,
        explanation: "Dla n wejść jest 2ⁿ wierszy, czyli 2² = 4.",
      },
      {
        prompt: "Dla których wejść bramka OR daje 0?",
        options: ["tylko 0,0", "tylko 1,1", "zawsze", "dla 0,1 i 1,0"],
        answer: 0,
        explanation: "OR daje 0 tylko wtedy, gdy oba wejścia są 0.",
      },
      {
        prompt: "Jaki symbol na wyjściu bramki oznacza negację?",
        options: ["trójkąt", "kółko", "kwadrat", "strzałka"],
        answer: 1,
        explanation: "Kółko na wyjściu (tzw. bąbelek) oznacza negację wyniku.",
      },
      {
        prompt: "Jak zachowuje się wyjście bramki NOT?",
        options: ["jest zawsze 0", "jest zawsze 1", "jest przeciwne do wejścia", "jest równe wejściu"],
        answer: 2,
        explanation: "NOT to negacja: 0 zamienia na 1, a 1 na 0.",
      },
    ],
  },
  {
    "id": "od-wzoru-do-schematu",
    "num": 4,
    "title": "Od wzoru do schematu bramek",
    "short": "Jak zrealizować funkcję logiczną: czytanie wzoru, dobór bramek i rysowanie połączeń.",
    "minutes": 22,
    "goals": [
      "Wyjaśnić, co znaczy „zrealizuj funkcję na bramkach”.",
      "Zamienić iloczyn, sumę i negację na AND, OR i NOT.",
      "Narysować wejścia, bramki, sygnały pośrednie oraz wyjście Y.",
      "Odróżnić negację jednej zmiennej od negacji całego nawiasu."
    ],
    "sections": [
      {
        "heading": "O co chodzi w tym poleceniu?",
        "paragraphs": [
          "„Zrealizuj funkcję na bramkach logicznych” znaczy: zbuduj schemat, który dla dowolnych wartości wejść daje wynik opisany wzorem. Nie chodzi o obliczenie jednej liczby ani o przerysowanie liter. Każde działanie we wzorze zamieniasz na bramkę, a zależności między działaniami — na przewody.",
          "We wzorze Y = A · B + C litery A, B, C to wejścia (każde może mieć 0 lub 1), a Y to wyjście. Na kartce wejścia umieszczamy zwykle po lewej, bramki w środku, wyjście po prawej. Nie podstawiaj od razu zer i jedynek: najpierw narysuj układ działający dla wszystkich kombinacji."
        ]
      },
      {
        "heading": "Słownik: wzór → bramka",
        "paragraphs": [
          "A · B, A ∧ B, A AND B albo krótko AB oznaczają AND — bramkę „i”. A + B, A ∨ B i A OR B oznaczają OR — bramkę „lub”. W tych wzorach + jest sumą logiczną, nie zwykłym dodawaniem: 1 + 1 = 1.",
          "¬A, NOT A, A z kreską nad literą albo A' oznaczają NOT — odwrócenie sygnału. Zasięg kreski ma znaczenie: kreska nad całym A·B to ¬(A·B), a kreska tylko nad A daje ¬A·B. Jeśli piszesz mi przykład bez specjalnych znaków, używaj NOT(...) i nawiasów.",
          "Na rysunkach w tej lekcji AND ma płaski lewy bok i zaokrąglony prawy, OR ma zakrzywiony lewy bok i spiczasty prawy, a NOT to trójkąt z małym kółkiem przy wyjściu. AND i OR w tych przykładach mają po dwa wejścia; NOT ma tylko jedno. Napisy w symbolach są dodatkową pomocą do nauki."
        ]
      },
      {
        "heading": "Przepis na każdy schemat",
        "paragraphs": [
          "1. Przepisz wzór i wypisz wejścia. 2. Ustal, co obejmuje każda negacja. 3. Rozbij wzór na proste działania: wnętrza nawiasów realizuj przed użyciem ich wyników; poza nawiasami NOT wiąże silniej niż AND, a AND silniej niż OR.",
          "4. Każdemu wynikowi pośredniemu nadaj nazwę W1, W2… i narysuj dla niego bramkę. Nazwy W są tylko etykietami przewodów, nie nowymi zmiennymi wejściowymi. 5. Wyjście jednej bramki podłącz do wejścia tej, która korzysta z jej wyniku. 6. Ostatni przewód podpisz Y.",
          "Pomocna metoda od końca: zapytaj „jakie działanie łączy dwie największe części wzoru?”. Dla Y = A·B + C jest to OR, więc OR stoi tuż przed Y. Dla Y = ¬A·(B+C) ostatni jest AND. To ostatnie wykonywane działanie, a nie ostatni znak zapisany na kartce."
        ]
      },
      {
        "heading": "Nie wszystko rysujemy w jednym szeregu",
        "paragraphs": [
          "W Y = ¬A · (B + C) są dwie niezależne gałęzie. Jedna odwraca A przez NOT, druga łączy B i C przez OR. Dopiero wyniki tych gałęzi trafiają do AND. Nie wolno podłączyć A, B i C kolejno przez NOT, OR i AND jednym przewodem.",
          "Nawias sam nie jest bramką — tylko wskazuje grupę działań. Jeden sygnał można rozgałęzić do kilku wejść; połączone rozgałęzienie oznaczaj kropką. Samo skrzyżowanie przewodów bez kropki nie oznacza połączenia. Nigdy nie zwieraj dwóch wyjść bramek bezpośrednio ze sobą: dwa wyniki łączymy przez wejścia kolejnej bramki."
        ]
      },
      {
        "heading": "Najczęstsza pułapka: gdzie postawić NOT?",
        "paragraphs": [
          "Y = ¬A · B: najpierw NOT na A, potem AND z B. Y = ¬(A · B): najpierw AND z A i B, a dopiero potem NOT. To inne funkcje i inne schematy. Dla A=0, B=0 pierwszy układ daje 0, drugi daje 1.",
          "AND zakończony negacją można zastąpić jedną bramką NAND, a OR zakończony negacją — NOR. Ale jeśli polecenie wymaga wyłącznie AND, OR i NOT, rysuj osobne bramki. Na początek nie upraszczaj wzoru: zrealizuj go wprost, żeby móc sprawdzić każdy przewód."
        ]
      },
      {
        "heading": "Jak sprawdzić rysunek i jak przesłać swój przykład?",
        "paragraphs": [
          "Przeczytaj schemat od wejść do wyjścia i zapisz wzory kolejnych W. Po podstawieniu ich do Y powinien wyjść zadany wzór. Następnie sprawdź kilka kombinacji wejść, a dla pełnej pewności całą tablicę prawdy: dla 2 wejść są 4 wiersze, dla 3 — 8, dla 4 — 16. Jedno poprawne podstawienie nie dowodzi poprawności układu.",
          "Przykład możesz wpisać zwykłymi słowami: Y = (A AND B) OR C; Y = NOT(A AND B); Y = (NOT A) AND (B OR C). Jeśli na kartce jest długa kreska nad kilkoma literami, obejmij je nawiasem po NOT. Możesz też wysłać zdjęcie — wtedy nie musisz przepisywać symboli."
        ]
      }
    ],
    "examples": [
      {
        "title": "Przykład 1: iloczyn i suma",
        "expression": "Y = A · B + C",
        "steps": [
          "W1 = A · B → AND z wejściami A i B.",
          "Y = W1 + C → OR z wejściami W1 i C.",
          "Wyjście AND łączysz z OR. C idzie bezpośrednio do drugiego wejścia OR."
        ],
        "result": "2 bramki: AND → OR",
        "note": "OR jest ostatnia, bo suma łączy cały iloczyn z C."
      },
      {
        "title": "Przykład 2: dwie niezależne gałęzie",
        "expression": "Y = ¬A · (B + C)",
        "steps": [
          "W1 = ¬A → NOT na A.",
          "W2 = B + C → OR na B i C.",
          "Y = W1 · W2 → AND łączący oba wyniki."
        ],
        "result": "3 bramki: NOT i OR → AND",
        "note": "Poniżej możesz odsłonić każdą bramkę i jej przewody na prawdziwym schemacie."
      },
      {
        "title": "Przykład 3: negacja całego wyniku",
        "expression": "Y = ¬(A · B)",
        "steps": [
          "W1 = A · B → AND na A i B.",
          "Y = ¬W1 → NOT za AND.",
          "Jeśli wolno użyć NAND, zastępujesz tę parę jedną bramką NAND."
        ],
        "result": "AND → NOT (lub jeden NAND)"
      }
    ],
    "exercise": {
      "prompt": "Ilu osobnych bramek AND, OR i NOT potrzeba do bezpośredniego narysowania Y = ¬A · (B + C), bez upraszczania wzoru? Wpisz liczbę.",
      "input": "3",
      "answer": "3",
      "hint": "Jedna bramka odwraca A, druga łączy B z C, trzecia łączy oba wyniki."
    },
    "quiz": [
      {
        "prompt": "Co znaczy „zrealizuj funkcję na bramkach”?",
        "options": [
          "Policz tylko dla A=1 i B=0",
          "Narysuj układ dający wynik wzoru dla wszystkich wejść",
          "Przepisz wzór bez nawiasów"
        ],
        "answer": 1,
        "explanation": "Schemat ma realizować funkcję dla dowolnych kombinacji wejść, a nie tylko jednego podstawienia."
      },
      {
        "prompt": "Jaka bramka jest ostatnia w Y = A · B + C?",
        "options": [
          "AND",
          "OR",
          "NOT"
        ],
        "answer": 1,
        "explanation": "Najpierw AND oblicza A·B, a OR łączy jego wynik z C."
      },
      {
        "prompt": "Gdzie wstawić NOT w Y = ¬(A + B)?",
        "options": [
          "Tylko na wejściu A",
          "Tylko na wejściu B",
          "Za bramką OR"
        ],
        "answer": 2,
        "explanation": "Negacja obejmuje cały nawias: najpierw OR, potem NOT."
      },
      {
        "prompt": "Do czego podłączamy końcowe AND w Y = ¬A · (B + C)?",
        "options": [
          "Do wyjścia NOT(A) i wyjścia OR(B,C)",
          "Bezpośrednio do A i B",
          "Do trzech wyjść zwartych razem"
        ],
        "answer": 0,
        "explanation": "AND łączy dwie gałęzie: zanegowane A i sumę logiczną B+C."
      },
      {
        "prompt": "Czym jest W1 na schemacie?",
        "options": [
          "Zawsze dodatkową bramką",
          "Wynikiem pośrednim, czyli nazwą sygnału",
          "Dodatkowym wejściem niezależnym od A, B, C"
        ],
        "answer": 1,
        "explanation": "W1 to etykieta przewodu wychodzącego z wcześniejszej bramki."
      },
      {
        "prompt": "Czy ¬A · B i ¬(A · B) to ten sam układ?",
        "options": [
          "Tak, nawias nie zmienia negacji",
          "Nie: NOT jest w innym miejscu i wynik może być inny",
          "Tak, bo oba zawierają NOT i AND"
        ],
        "answer": 1,
        "explanation": "Dla A=0, B=0 pierwszy daje 0, a drugi 1. Zasięg negacji jest kluczowy."
      }
    ]
  },
  {
    id: "bramki-pochodne",
    num: 5,
    title: "NAND, NOR, XOR, XNOR",
    short: "Bramki pochodne, ich tablice prawdy i zastosowania w elektronice.",
    minutes: 14,
    goals: [
      "Podać tablice prawdy bramek NAND, NOR, XOR i XNOR.",
      "Obliczyć negację wyniku bramki podstawowej.",
      "Wyjaśnić, dlaczego NAND nazywa się bramką uniwersalną.",
    ],
    sections: [
      {
        heading: "Negacja wyniku",
        paragraphs: [
          "Dodanie kółka do wyjścia zmienia bramkę w jej negację. AND z kółkiem to NAND: wynik jest odwrotnością iloczynu. OR z kółkiem to NOR: wynik jest odwrotnością sumy. Tablice tych bramek są więc tablicami AND i OR z odwróconymi zerami i jedynkami.",
          "NAND daje 0 tylko dla dwóch jedynek, a jedynkę w pozostałych trzech wierszach. NOR daje 1 tylko dla dwóch zer. To bardzo wygodne: jedna bramka, a już realizuje złożoną funkcję.",
        ],
      },
      {
        heading: "Różnica i równoważność",
        paragraphs: [
          "XOR (alternatywa wykluczająca) daje 1 wtedy, gdy wejścia są różne — dokładnie w dwóch wierszach: 01 i 10. Wiersze 00 i 11 dają 0. XNOR jest negacją XOR: daje 1, gdy wejścia są takie same. Stąd inna nazwa XNOR — równoważność.",
          "XOR jest szczególnie ważny, bo realizuje dodawanie bez przeniesienia. W sumatorze jeden XOR liczy bit sumy, a AND — przeniesienie. Para XOR + AND to serce sumatora binarnego.",
        ],
      },
      {
        heading: "Bramki uniwersalne i zastępowanie",
        paragraphs: [
          "Z bramek NAND można zbudować AND, OR i NOT. NOT to NAND z połączonymi wejściami: NAND(A, A) = ¬A. AND to dwie bramki NAND: pierwsza liczy ¬(A·B), a druga (z połączonymi wejściami) neguje wynik z powrotem. OR wymaga trzech bramek NAND: negujemy A, negujemy B, a potem łączymy negacje — ¬(¬A·¬B) = A + B z prawa de Morgana.",
          "Dlatego NAND (i analogicznie NOR) nazywa się bramką uniwersalną — wystarczy jeden typ bramki, aby zbudować cały procesor. W praktyce układy scalone często zawierają tylko NAND, bo produkcja jednego typu jest tańsza. Schematy z NAND są mniej czytelne, więc na zajęciach używa się też bramek podstawowych, ale w narzędziach poniżej zobaczysz oba zapisy.",
        ],
      },
    ],
    gates: ["NAND", "NOR", "XOR", "XNOR"],
    examples: [
      {
        title: "NAND z AND",
        expression: "Y = ¬(A · B)",
        steps: ["AND: 11 → 1", "Negacja: 1 → 0"],
        result: "Y = 0 tylko dla A = 1 i B = 1",
      },
      {
        title: "XOR",
        expression: "Y = A ⊕ B",
        steps: ["01 → 1", "10 → 1", "00 → 0 oraz 11 → 0"],
        result: "Y = 1 dla różnych wejść",
      },
      {
        title: "XNOR",
        expression: "Y = ¬(A ⊕ B)",
        steps: ["XNOR to XOR z negacją", "00 → 1, 11 → 1, 01 → 0, 10 → 0"],
        result: "Y = 1 dla takich samych wejść",
      },
    ],
    exercise: {
      prompt: "Oblicz NAND(1, 1). Wpisz 0 lub 1.",
      input: "NAND(1, 1)",
      answer: "0",
      hint: "NAND to zanegowany iloczyn: 1 · 1 = 1, a negacja daje 0.",
    },
    quiz: [
      {
        prompt: "Kiedy NAND daje 0?",
        options: ["dla 0,0", "dla 0,1", "dla 1,1", "zawsze"],
        answer: 2,
        explanation: "NAND jest negacją AND. AND daje 1 tylko dla 1,1, więc NAND daje wtedy 0.",
      },
      {
        prompt: "Kiedy XOR daje 1?",
        options: ["gdy wejścia są różne", "gdy wejścia są takie same", "zawsze", "nigdy"],
        answer: 0,
        explanation: "XOR to alternatywa wykluczająca — jedynka dla 01 i 10.",
      },
      {
        prompt: "Czym jest XNOR?",
        options: ["negacją OR", "negacją XOR", "tym samym co NAND", "bramką o trzech wejściach"],
        answer: 1,
        explanation: "XNOR = NOT XOR, czyli równoważność: 1 dla takich samych wejść.",
      },
      {
        prompt: "Które bramki nazywamy uniwersalnymi?",
        options: ["AND i OR", "NOT i XOR", "NAND i NOR", "tylko XOR"],
        answer: 2,
        explanation: "Z samych NAND lub z samych NOR można zbudować każdą inną bramkę.",
      },
      {
        prompt: "Ile jedynek ma tablica prawdy bramki XOR?",
        options: ["1", "2", "3", "4"],
        answer: 1,
        explanation: "XOR daje 1 tylko dla 01 i 10 — dwa wiersze.",
      },
    ],
  },
  {
    id: "tablice-prawdy",
    num: 6,
    title: "Tablice prawdy i wyrażenia",
    short: "Od wyrażenia do kompletnej tablicy prawdy i z powrotem — metodą kolumn pośrednich.",
    minutes: 15,
    goals: [
      "Zbudować tablicę prawdy dla wyrażenia z kilkoma operatorami.",
      "Obliczać wartości kolumn pośrednich w ustalonej kolejności.",
      "Odczytać postać alternatywno-koniunkcyjną z tablicy prawdy.",
    ],
    sections: [
      {
        heading: "Jak zbudować tablicę krok po kroku",
        paragraphs: [
          "Dla wyrażenia Y = (A + B) · ¬C postępujemy etapami. Najpierw wypisujemy wszystkie 8 kombinacji A, B, C. Potem dodajemy kolumnę A + B, następnie kolumnę ¬C i na końcu mnożymy je logicznie. Każda kolumna zależy tylko od kolumn poprzednich — to klucz do braku błędów.",
          "Kolejność działań: najpierw nawiasy, potem negacje, następnie AND, a na końcu OR. Jeśli wyrażenie nie ma nawiasów, NOT wiąże najsilniej, potem AND, a OR jest najsłabszy. Tak samo jak w matematyce: mnożenie przed dodawaniem.",
        ],
      },
      {
        heading: "Tabela jak na kartce",
        paragraphs: [
          "Najprostsze ćwiczenie polega na uzupełnieniu tabeli dla NOT A, A AND B oraz A OR B przy tych samych wejściach. Jeśli A = 0 i B = 0, to ¬A = 1, A·B = 0 i A + B = 0. Uzupełnianie kolejnych wierszy pozwala sprawdzić, czy wszystkie reguły są opanowane razem, a nie pojedynczo.",
        ],
      },
      {
        heading: "Z tablicy do wyrażenia",
        paragraphs: [
          "Z tablicy prawdy można zbudować wyrażenie: wybierz wiersze, w których wynik to 1, a dla każdego takiego wiersza utwórz iloczyn zmiennych (zmienna bez negacji, gdy ma wartość 1, a z negacją, gdy 0). Połącz te iloczyny sumą — to postać alternatywno-koniunkcyjna (DNF).",
          "Zbyt rozbudowane wyrażenie można uprościć prawami algebry Boole’a. Najczęściej łączymy sąsiednie wiersze różniące się jedną zmienną: x·y + x·¬y = x. Właśnie tak robi to metoda Karnaugha, o której usłyszysz na kolejnych lekcjach.",
        ],
      },
      {
        heading: "Ewaluacja i notacja szkolna",
        paragraphs: [
          "Wyrażenie z konkretnymi wartościami ewaluujemy krok po kroku: (1 + 0) · ¬1 → 1 · 0 → 0. W notacji szkolnej spotkasz symbole ∧ (oraz), ∨ (lub) i ~ (nie). W tym kursie zapisujemy je jako ·, + i ¬, bo takie oznaczenia ułatwiają rachunki i są zgodne z algebrą Boole’a. Na schematach bramek nie ma to znaczenia — liczy się funkcja.",
        ],
      },
    ],
    examples: [
      {
        title: "Tablica dla wyrażenia",
        expression: "Y = (A + B) · ¬C",
        steps: ["Kolumny: A, B, C, A+B, ¬C, Y", "Y = 1 dla 000, 010, 100, 110 (C = 0 i (A lub B))", "Y = 0 dla 001, 011, 101, 111"],
        result: "Y = (A + B)·¬C — cztery jedynki w tablicy",
      },
      {
        title: "Uproszczenie",
        expression: "Y = A·B + A·¬B",
        steps: ["Wyłączamy A przed nawias: A·(B + ¬B)", "B + ¬B = 1", "A · 1 = A"],
        result: "Y = A",
      },
    ],
    exercise: {
      prompt: "Ile jedynek ma wynik wyrażenia Y = A · ¬B w 4-wierszowej tablicy? Wpisz liczbę.",
      input: "A · ¬B",
      answer: "1",
      hint: "Wiersze: 00 → 0, 01 → 0, 10 → 1, 11 → 0. Jedynkę daje tylko kombinacja A = 1, B = 0.",
    },
    quiz: [
      {
        prompt: "Ile wierszy ma tablica prawdy dla 3 zmiennych?",
        options: ["3", "6", "8", "16"],
        answer: 2,
        explanation: "2³ = 8 możliwych kombinacji wartości.",
      },
      {
        prompt: "Który operator wiąże najsilniej?",
        options: ["OR", "AND", "NOT", "wszystkie tak samo"],
        answer: 2,
        explanation: "Negacja wiąże najsilniej, potem AND, a najsłabszy jest OR.",
      },
      {
        prompt: "Jaka jest wartość (1 + 0) · ¬1?",
        options: ["0", "1", "2", "nie da się obliczyć"],
        answer: 0,
        explanation: "1 + 0 = 1, ¬1 = 0, więc 1 · 0 = 0.",
      },
      {
        prompt: "Który zapis oznacza w tym kursie sumę logiczną?",
        options: ["·", "¬", "+", "⊕"],
        answer: 2,
        explanation: "Znak + oznacza OR, kropka — AND, ¬ — negację.",
      },
    ],
  },
  {
    id: "prawa-logiki",
    num: 7,
    title: "Prawa logiki i upraszczanie",
    short: "Prawa de Morgana, rozdzielność i praktyczne skracanie wyrażeń.",
    minutes: 15,
    goals: [
      "Stosować prawa de Morgana do negowania iloczynu i sumy.",
      "Upraszczać wyrażenia za pomocą praw algebry Boole’a.",
      "Sprawdzić równoważność dwóch wyrażeń tablicą prawdy.",
    ],
    sections: [
      {
        heading: "Prawa de Morgana",
        paragraphs: [
          "Najczęstszy błąd początkujących to negowanie części wyrażenia w złym miejscu. Prawo de Morgana mówi: ¬(A · B) = ¬A + ¬B oraz ¬(A + B) = ¬A · ¬B. Negacja iloczynu to suma negacji, a negacja sumy to iloczyn negacji.",
          "Sprawdźmy pierwsze prawo w tablicy: dla A = 0, B = 0 lewa strona to ¬(0) = 1, a prawa 1 + 1 = 1. Dla A = 1, B = 1 mamy ¬(1) = 0 i 0 + 0 = 0. Dla 1,0: ¬(0) = 1 i 0 + 1 = 1. Zgadza się we wszystkich wierszach.",
        ],
      },
      {
        heading: "Inne prawa",
        paragraphs: [
          "Prawo rozdzielności: A·(B + C) = A·B + A·C oraz A + B·C = (A + B)·(A + C). Prawa pochłaniania: A + A·B = A oraz A·(A + B) = A. Prawa idempotencji: A + A = A, A · A = A. Zero i jedynka: A + 0 = A, A · 1 = A, A · 0 = 0, A + 1 = 1.",
          "Negacja podwójna ¬¬A = A pozwala usuwać podwójne kółka na schematach. Warto pamiętać, że A + ¬A = 1 i A · ¬A = 0 — to najważniejsze tożsamości przy skracaniu.",
        ],
      },
      {
        heading: "Równoważność, tautologia i sprzeczność",
        paragraphs: [
          "Uproszczenie jest poprawne, gdy oba wyrażenia dają identyczne kolumny wyników we wszystkich wierszach. Wtedy ich negacja połączona XOR-em jest sprzecznością, a równoważność — tautologią. Właśnie w ten sposób dowodzimy praw logicznych: nie na przykładach, a na pełnej tablicy.",
          "W narzędziu „Oblicz wyrażenie” poniżej wpisz dwa wyrażenia i porównaj maski hex (np. 0xFFFF i 0x0000). Możesz też sprawdzić tautologie — wyrażenie, którego kolumna wyników to same jedynki, jest prawdziwe zawsze, niezależnie od danych wejściowych.",
        ],
      },
    ],
    examples: [
      {
        title: "De Morgan",
        expression: "¬(A · B) = ¬A + ¬B",
        steps: ["A=1, B=0: lewa ¬(0) = 1", "prawa ¬1 + ¬0 = 0 + 1 = 1", "Zgodność we wszystkich czterech wierszach"],
        result: "Prawo obowiązuje",
      },
      {
        title: "Pochłanianie",
        expression: "A + A · B",
        steps: ["Wyłączamy A: A · (1 + B)", "1 + B = 1", "A · 1 = A"],
        result: "Y = A",
      },
      {
        title: "Podwójna negacja",
        expression: "¬(¬(A + B))",
        steps: ["¬¬ usuwa się parami", "Zostaje A + B"],
        result: "Y = A + B",
      },
    ],
    exercise: {
      prompt: "Uproszczone A · (A + B) jest równe pewnej jednej zmiennej. Wpisz ją (a lub b).",
      input: "A · (A + B)",
      answer: "A",
      hint: "Rozdzielność: A·A + A·B = A + A·B. Pochłanianie daje A.",
    },
    quiz: [
      {
        prompt: "Czym jest ¬(A + B) według de Morgana?",
        options: ["¬A + ¬B", "¬A · ¬B", "A · B", "A + B"],
        answer: 1,
        explanation: "Negacja sumy to iloczyn negacji.",
      },
      {
        prompt: "Ile wynosi A + A·B?",
        options: ["A", "B", "A·B", "A + B"],
        answer: 0,
        explanation: "Prawo pochłaniania: A + A·B = A.",
      },
      {
        prompt: "Które wyrażenie jest równe ¬(A · B)?",
        options: ["¬A · ¬B", "¬A + ¬B", "A + B", "¬A · B"],
        answer: 1,
        explanation: "Negacja iloczynu to suma negacji.",
      },
      {
        prompt: "Jak sprawdzić równoważność dwóch wyrażeń?",
        options: ["porównać ich długość", "policzyć liczbę nawiasów", "porównać tablice prawdy", "sprawdzić, czy mają te same litery"],
        answer: 2,
        explanation: "Równe funkcje mają identyczne wyniki we wszystkich wierszach tablicy prawdy.",
      },
      {
        prompt: "Ile wynosi A + ¬A?",
        options: ["0", "1", "A", "¬A"],
        answer: 1,
        explanation: "Dokładnie jedna z wartości A i ¬A jest prawdziwa, więc suma logiczna to zawsze 1.",
      },
    ],
  },
  {
    id: "od-bramek-do-ukladow",
    num: 8,
    title: "Od bramek do układów",
    short: "Łączenie bramek, obwody kombinacyjne i pełny sumator jako przykład.",
    minutes: 15,
    goals: [
      "Zbudować prosty układ z kilku bramek na podstawie wyrażenia.",
      "Obliczyć wyjścia układu dla dowolnej kombinacji wejść.",
      "Opisać rolę sumatora pełnego w procesorze.",
    ],
    sections: [
      {
        heading: "Schemat to graf zależności",
        paragraphs: [
          "Gdy łączymy bramki, wyjście jednej staje się wejściem kolejnej. Najlepiej budować układ od środka: najpierw obliczamy wartości pośrednie, a dopiero potem wynik końcowy. Na schemacie strzałki pokazują przepływ sygnału — zawsze od wejść do wyjść, nigdy w drugą stronę.",
          "Liczba wejść nie musi być równa dwa: bramka NOT ma jedno, a AND i OR mogą mieć więcej wejść. W zadaniach szkolnych zwykle wystarczają bramki dwuwejściowe, a każdą szerszą bramkę można zbudować z mniejszych, łącząc je kaskadowo.",
        ],
      },
      {
        heading: "Sumator pełny",
        paragraphs: [
          "Sumator pełny dodaje trzy bity: A, B i przeniesienie Cin. Sumę liczy XOR: S = A ⊕ B ⊕ Cin. Przeniesienie Cout powstaje, gdy co najmniej dwa z trzech wejść są jedynkami: Cout = A·B + (A ⊕ B)·Cin. To klasyczny przykład układu kombinacyjnego, bez pamięci i bez zegara.",
          "W procesorze łańcuch sumatorów dodaje liczby 8-, 16- lub 32-bitowe: przeniesienie z jednego bitu staje się wejściem następnego. Mnożenie, odejmowanie i porównywanie liczb także sprowadza się do sumatorów i bramek logicznych.",
        ],
      },
      {
        heading: "Praktyka",
        paragraphs: [
          "Analizując gotowy schemat, zawsze licz bramki od wejść do wyjścia i notuj wartości pośrednie. W układzie złożonym z trzech bramek wystarczy ustalić wyjście pierwszej, potem drugiej i trzeciej — dokładnie tak, jak pokazano to na filmie. Nie zgaduj wyniku całości, bo jeden błąd w środku psuje cały wynik.",
          "W prawdziwym układzie trzeba jeszcze uwzględnić czas propagacji: sygnał przechodzi przez bramki z opóźnieniem. Im więcej bramek po drodze, tym później ustala się wyjście, a więc tym wolniejszy jest procesor. Dlatego projektanci starają się skracać ścieżki, zastępować bramki i używać wyrażeń uproszczonych.",
        ],
      },
    ],
    circuit: "sumator",
    examples: [
      {
        title: "Sygnały pośrednie",
        expression: "Cout = A·B + (A ⊕ B)·Cin",
        steps: ["A = 1, B = 1, Cin = 0", "A⊕B = 0, więc W3 = 0", "A·B = 1, więc Cout = 1"],
        result: "S = 0, Cout = 1 — 1 + 1 = 10₂",
      },
      {
        title: "Uzupełnienie bitu",
        expression: "Dwa XOR-y z rzędu",
        steps: ["A ⊕ B ⊕ 0 = A ⊕ B", "Gdy Cin = 0, sumator dodaje dwa bity bez przeniesienia wejściowego"],
        result: "Sumator działa jak półsumator",
      },
    ],
    exercise: {
      prompt: "W sumatorze pełnym A = 1, B = 0, Cin = 1. Ile wynosi suma S? Wpisz 0 lub 1.",
      input: "S dla A=1, B=0, Cin=1",
      answer: "0",
      hint: "1 ⊕ 0 = 1, potem 1 ⊕ 1 = 0. Przeniesienie wyjdzie 1, bo dwa wejścia są jedynkami.",
    },
    quiz: [
      {
        prompt: "Co powstaje na wyjściu sumatora pełnego przy A=1, B=1, Cin=0?",
        options: ["S=0, Cout=0", "S=0, Cout=1", "S=1, Cout=0", "S=1, Cout=1"],
        answer: 1,
        explanation: "1 + 1 = 10₂, czyli suma 0 i przeniesienie 1.",
      },
      {
        prompt: "Ile wyjść ma bramka NOT?",
        options: ["jedno", "dwa", "trzy", "cztery"],
        answer: 0,
        explanation: "NOT ma jedno wejście i jedno wyjście.",
      },
      {
        prompt: "Który układ jest kombinacyjny?",
        options: ["licznik z pamięcią", "sumator", "rejestr przesuwny", "układ z zegarem"],
        answer: 1,
        explanation: "Sumator nie pamięta stanu — wynik zależy tylko od bieżących wejść.",
      },
      {
        prompt: "Dlaczego czas propagacji ma znaczenie?",
        options: ["bo zmienia napięcie", "bo wyjście ustala się z opóźnieniem i ogranicza szybkość układu", "bo zwiększa liczbę wejść", "nie ma znaczenia"],
        answer: 1,
        explanation: "Każda bramka opóźnia sygnał; dłuższe ścieżki to wolniejszy procesor.",
      },
    ],
  },
];

export const LOGIC_MINUTES = LOGIC_LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0);
export const LOGIC_QUESTION_COUNT = LOGIC_LESSONS.reduce((sum, lesson) => sum + lesson.quiz.length, 0);
export const LOGIC_PROGRESS_KEY = "classhub-pi-logic-gates-v1";
