import type { Base } from "./number-systems";

export type NumberExample = {
  binary: string;
  decimal: number;
  octal: string;
  hex: string;
};

export type NumberLesson = {
  id: string;
  num: number;
  title: string;
  short: string;
  minutes: number;
  goals: string[];
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  examples: NumberExample[];
  exercise: {
    prompt: string;
    from: Base;
    to: Base;
    /** The number as given in the task, written in the source base. */
    input: string;
    /** The expected answer, written in the target base. */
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

export const NUMBER_LESSONS: NumberLesson[] = [
  {
    id: "pozycyjne",
    num: 1,
    title: "Systemy pozycyjne",
    short: "Czym jest podstawa systemu, wagi pozycji i zestaw cyfr.",
    minutes: 12,
    goals: [
      "Wyjaśnić, co oznacza podstawa systemu.",
      "Odczytać wartość cyfry na podstawie jej pozycji.",
      "Rozpoznać cztery systemy używane w informatyce i ich notacje.",
    ],
    sections: [
      {
        heading: "Liczba to cyfry i pozycje",
        paragraphs: [
          "W systemie pozycyjnym wartość liczby zależy nie tylko od tego, jakie cyfry występują, ale także od tego, na której pozycji stoją. Wartość pozycji rośnie wraz z każdym krokiem w lewo, a jej mnożnikiem jest podstawa systemu.",
          "Liczbę 352₁₀ czytamy jako 3·10² + 5·10¹ + 2·10⁰. W systemie dwójkowym te same idee działają identycznie, tylko podstawa ma wartość 2: 1011₂ = 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 8 + 0 + 2 + 1 = 11₁₀.",
        ],
      },
      {
        heading: "Zestaw cyfr i zasada „mniejszej niż podstawa”",
        paragraphs: [
          "W systemie o podstawie b dostępne są tylko cyfry o wartościach od 0 do b − 1. W systemie dwójkowym są więc dwie cyfry (0 i 1), w ósemkowym osiem (0–7), w dziesiątkowym dziesięć (0–9), a w szesnastkowym szesnaście: cyfry 0–9 oraz litery A–F, które oznaczają wartości 10–15.",
          "To, że na przykład 2 nie jest cyfrą dwójkową, a A nie jest cyfrą dziesiątkową, najczęściej od razu zdradza system, w którym zapisano liczbę. Na zapisach szkolnych podstawa jest indeksem dolnym, a w programowaniu używa się przedrostków: 0b dla dwójkowego, 0o dla ósemkowego i 0x dla szesnastkowego.",
        ],
        list: [
          "b = 2 → cyfry 0, 1, przedrostek 0b",
          "b = 8 → cyfry 0–7, przedrostek 0o",
          "b = 10 → cyfry 0–9, bez przedrostka",
          "b = 16 → cyfry 0–9 i A–F, przedrostek 0x",
        ],
      },
      {
        heading: "Po co informatyce inne systemy?",
        paragraphs: [
          "Komputer przechowuje dane jako bity, czyli zera i jedynki. Zapis dwójkowy jest wierny sprzętowi, ale niewygodny dla człowieka — 255₁₀ to aż osiem bitów. Dlatego adresy pamięci i kolory zapisuje się szesnastkowo, a uprawnienia w Linuxie ósemkowo.",
          "System dziesiątkowy pozostaje naszym naturalnym językiem i najczęściej pojawia się jako punkt pośredni podczas przeliczeń: zamieniamy liczbę na dziesiątkową, a potem na docelową podstawę.",
        ],
      },
    ],
    examples: [
      { binary: "1011", decimal: 11, octal: "13", hex: "B" },
      { binary: "11001", decimal: 25, octal: "31", hex: "19" },
      { binary: "11111111", decimal: 255, octal: "377", hex: "FF" },
      { binary: "100000", decimal: 32, octal: "40", hex: "20" },
    ],
    exercise: {
      prompt: "Liczba 110101₂ jest zapisana w systemie dwójkowym. Podaj jej wartość w systemie dziesiątkowym.",
      from: 2,
      to: 10,
      input: "110101",
      answer: "53",
      hint: "Rozpisz wagi od lewej: 32, 16, 8, 4, 2, 1. Dodaj tylko te, przy których stoi jedynka.",
    },
    quiz: [
      {
        prompt: "Jaka jest podstawa systemu, w którym zapisujemy liczbę 27₁₀?",
        options: ["2", "8", "10", "16"],
        answer: 2,
        explanation: "Indeks dolny ₁₀ oznacza system dziesiątkowy, czyli podstawę 10.",
      },
      {
        prompt: "Które cyfry mogą wystąpić w zapisie szesnastkowym?",
        options: ["tylko 0–9", "0–7", "0–9 oraz A–F", "0 i 1"],
        answer: 2,
        explanation: "System szesnastkowy ma 16 cyfr: 0–9 oraz litery A–F o wartościach 10–15.",
      },
      {
        prompt: "Ile wynosi 101₂?",
        options: ["3", "5", "6", "10"],
        answer: 1,
        explanation: "101₂ = 1·2² + 0·2¹ + 1·2⁰ = 4 + 0 + 1 = 5.",
      },
      {
        prompt: "Co oznacza przedrostek 0x przed liczbą?",
        options: ["zapis dwójkowy", "zapis ósemkowy", "zapis szesnastkowy", "liczbę ujemną"],
        answer: 2,
        explanation: "0x to notacja zapisu szesnastkowego, np. 0xFF = 255.",
      },
    ],
  },
  {
    id: "binarny-na-dziesietny",
    num: 2,
    title: "Dwójkowy → dziesiątkowy",
    short: "Zamiana z systemu binarnego na dziesiątkowy przez wagi pozycji.",
    minutes: 12,
    goals: [
      "Rozpisać liczbę dwójkową jako sumę potęg dwójki.",
      "Obliczać wartość dowolnej liczby binarnej bez kalkulatora.",
      "Sprawdzić wynik metodą szybkiego odczytu wag.",
    ],
    sections: [
      {
        heading: "Wagi dwójkowe",
        paragraphs: [
          "Każda cyfra dwójkowa ma wagę równą potędze dwójki. Najbardziej na prawo jest 2⁰ = 1, dalej 2, 4, 8, 16, 32, 64, 128 i tak dalej. Wartość liczby to suma wag tych pozycji, na których stoi 1.",
          "Zapiszmy to schematem: 1 0 1 1 0 1₂ → 32 + 0 + 8 + 4 + 0 + 1 = 45₁₀. Zera są równie ważne jak jedynki — to one „wyłączają” daną wagę z sumy.",
        ],
      },
      {
        heading: "Sposób obliczania",
        paragraphs: [
          "Metoda jest zawsze taka sama: ponumeruj pozycje od prawej, zaczynając od 0, policz 2 do potęgi numeru pozycji, a potem dodaj tylko wartości na pozycjach z jedynką. Uwaga na potęgę zerową: 2⁰ = 1, a nie 0.",
          "Drugi sposób to tzw. metoda podwajania, znana z rozwijania liczby od lewej: startujesz od 0, dla każdego bitu mnożysz aktualny wynik przez 2 i dodajesz bit. Dla 101101₂: 0 → 1 → 2 → 5 → 11 → 22 → 45. Daje ten sam wynik i sprawdza się w pamięci.",
        ],
      },
      {
        heading: "Typowe błędy",
        paragraphs: [
          "Najczęstszy błąd to pominięcie 2⁰ albo policzenie pozycji od 1 zamiast od 0. Drugi to dodawanie również zer (nie wpływa na wynik, ale wydłuża obliczenia i sprzyja pomyłkom). Trzeci — mylenie kolejności bitów, czyli tzw. odbitość: 110₂ to 6, a 011₂ to 3.",
        ],
      },
    ],
    examples: [
      { binary: "101101", decimal: 45, octal: "55", hex: "2D" },
      { binary: "1111", decimal: 15, octal: "17", hex: "F" },
      { binary: "100010001", decimal: 273, octal: "421", hex: "111" },
      { binary: "110110", decimal: 54, octal: "66", hex: "36" },
    ],
    exercise: {
      prompt: "Zamień 101101₂ na system dziesiątkowy.",
      from: 2,
      to: 10,
      input: "101101",
      answer: "45",
      hint: "Wagi od prawej: 1, 2, 4, 8, 16, 32. Jedynki stoją na wagach 32, 8, 4 i 1, zatem 32 + 8 + 4 + 1 = 45.",
    },
    quiz: [
      {
        prompt: "Ile wynosi 1111₂?",
        options: ["7", "12", "15", "16"],
        answer: 2,
        explanation: "8 + 4 + 2 + 1 = 15.",
      },
      {
        prompt: "Ile wynosi 101010₂?",
        options: ["20", "42", "50", "52"],
        answer: 1,
        explanation: "32 + 8 + 2 = 42.",
      },
      {
        prompt: "Który bit ma wagę 2⁰?",
        options: ["pierwszy od lewej", "ostatni po prawej", "środkowy", "każdy bit"],
        answer: 1,
        explanation: "Najmniej znaczący bit (LSB) znajduje się po prawej stronie i ma wagę 1.",
      },
      {
        prompt: "Jaka będzie potęga 2⁵?",
        options: ["10", "16", "32", "64"],
        answer: 2,
        explanation: "2⁵ = 2·2·2·2·2 = 32. Warto rozpoznawać potęgi dwójki na pamięć.",
      },
      {
        prompt: "Rozpisz 1001₂.",
        options: ["2³ + 2¹", "2³ + 2⁰", "2⁴ + 2¹", "2² + 2⁰"],
        answer: 1,
        explanation: "Jedynki stoją na pozycjach 3 i 0, więc 1001₂ = 2³ + 2⁰ = 8 + 1 = 9.",
      },
    ],
  },
  {
    id: "dziesietny-na-binarny",
    num: 3,
    title: "Dziesiątkowy → dwójkowy",
    short: "Zamiana przez dzielenie z resztą i odczyt od dołu.",
    minutes: 14,
    goals: [
      "Zamienić liczbę dziesiątkową na dwójkową metodą dzieleń przez 2.",
      "Zapisać kolejne reszty we właściwej kolejności.",
      "Sprawdzić wynik szybkim rachunkiem pamięciowym.",
    ],
    sections: [
      {
        heading: "Dzielenie z resztą",
        paragraphs: [
          "Liczbę dziesiątkową zamieniamy na dwójkową, dzieląc ją całkowicie przez 2 i zapisując resztę (0 lub 1). Iloraz dzielimy ponownie, aż dojdziemy do 0. Cyfry dwójkowe to reszty czytane od ostatniej do pierwszej — od dołu do góry.",
          "Przykład dla 13₁₀: 13 ÷ 2 = 6 r 1; 6 ÷ 2 = 3 r 0; 3 ÷ 2 = 1 r 1; 1 ÷ 2 = 0 r 1. Reszty z dołu do góry dają 1101₂. Weryfikacja: 8 + 4 + 0 + 1 = 13.",
        ],
      },
      {
        heading: "Dlaczego to działa?",
        paragraphs: [
          "Najpierw wykonaliśmy dzielenie przez 2 i dostaliśmy resztę — to najbardziej znacząca? Nie. Reszta pierwszego dzielenia to najmniej znaczący bit, bo mówi, co zostaje po odłożeniu par. Iloraz oznacza, ile pełnych par liczba zawiera i dalej rozkładamy właśnie pary. Dlatego kolejność odczytu jest odwrotna do kolejności reszt.",
        ],
      },
      {
        heading: "Jak wygląda osadzenie w bajcie?",
        paragraphs: [
          "Komputer pracuje na porcjach 8 bitów, dlatego wynik uzupełniamy zerami z lewej do 8 bitów. 13₁₀ = 00001101₂. Te zera nie zmieniają wartości, ale pokazują rozmiar rejestru. Wartość 255 to 11111111₂, a 256 już nie mieści się w jednym bajcie.",
        ],
      },
    ],
    examples: [
      { binary: "1010", decimal: 10, octal: "12", hex: "A" },
      { binary: "10011", decimal: 19, octal: "23", hex: "13" },
      { binary: "1100100", decimal: 100, octal: "144", hex: "64" },
      { binary: "111110100", decimal: 500, octal: "764", hex: "1F4" },
    ],
    exercise: {
      prompt: "Zamień 44₁₀ na system dwójkowy. Wpisz tylko bity.",
      from: 10,
      to: 2,
      input: "44",
      answer: "101100",
      hint: "Dziel kolejno: 44÷2 = 22 r 0, 22÷2 = 11 r 0, 11÷2 = 5 r 1, 5÷2 = 2 r 1, 2÷2 = 1 r 0, 1÷2 = 0 r 1. Czytaj reszty od dołu.",
    },
    quiz: [
      {
        prompt: "Jaka jest reszta z dzielenia 27 ÷ 2?",
        options: ["0", "1", "2", "13"],
        answer: 1,
        explanation: "27 = 13·2 + 1, więc reszta wynosi 1. To najmniej znaczący bit.",
      },
      {
        prompt: "W jakiej kolejności czytamy reszty przy zamianie z dziesiątkowego na dwójkowy?",
        options: ["od dołu do góry", "od góry do dołu", "alfabetycznie", "w dowolnej kolejności"],
        answer: 0,
        explanation: "Ostatnia reszta to najbardziej znaczący bit, dlatego czytamy od dołu.",
      },
      {
        prompt: "Ile wynosi 44₁₀ w systemie dwójkowym?",
        options: ["101010₂", "101100₂", "110100₂", "101000₂"],
        answer: 1,
        explanation: "32 + 8 + 4 = 44, więc jedynki stoją na wagach 32, 8 i 4: 101100₂.",
      },
      {
        prompt: "Ile dzielenia wykona się, aby zapisać 1₁₀ w systemie dwójkowym?",
        options: ["0", "1", "2", "8"],
        answer: 1,
        explanation: "1 ÷ 2 = 0 r 1. Jedno dzielenie daje wynik 1₂.",
      },
      {
        prompt: "Który zapis to 13₁₀ w bajcie?",
        options: ["1101", "00001101", "11010000", "11111101"],
        answer: 1,
        explanation: "13₁₀ = 1101₂; uzupełnienie do 8 bitów daje 00001101.",
      },
    ],
  },
  {
    id: "osemkowy-i-szesnastkowy",
    num: 4,
    title: "Ósemkowy i szesnastkowy",
    short: "Grupy bitów, literały 0o/0x i zamiana z dziesiątkowym.",
    minutes: 14,
    goals: [
      "Zamienić liczbę ósemkową i szesnastkową na dziesiątkową.",
      "Zapisać liczbę dziesiątkową w systemie ósemkowym i szesnastkowym.",
      "Posługiwać się literałami 0o i 0x w kodzie.",
    ],
    sections: [
      {
        heading: "Ósemkowy: baza 8",
        paragraphs: [
          "W systemie ósemkowym mamy cyfry 0–7, a wagi pozycji to kolejne potęgi ósemki: 1, 8, 64, 512… Na przykład 745₈ = 7·64 + 4·8 + 5·1 = 448 + 32 + 5 = 485₁₀.",
          "Zamiana w drugą stronę to dzielenie przez 8 i czytanie reszt od dołu. Liczba 100₁₀: 100 ÷ 8 = 12 r 4, 12 ÷ 8 = 1 r 4, 1 ÷ 8 = 0 r 1, czyli 144₈.",
        ],
      },
      {
        heading: "Szesnastkowy: baza 16",
        paragraphs: [
          "System szesnastkowy ma szesnaście cyfr: 0–9 oraz A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Wagi pozycji to 1, 16, 256, 4096… Na przykład 2AF₁₆ = 2·256 + 10·16 + 15·1 = 512 + 160 + 15 = 687₁₀.",
          "Szesnastkowy zapis jest popularny w programowaniu: kolor #FF8800 składa się z trzech bajtów FF, 88 i 00, a adresy pamięci oraz kody błędów często podaje się w tej notacji. Literał 0x2AF w JavaScript oznacza dokładnie 687.",
        ],
      },
      {
        heading: "Dlaczego ósemkowy i szesnastkowy pasują do bitów?",
        paragraphs: [
          "Ósemka to 2³, a szesnastka to 2⁴. Dlatego jedna cyfra ósemkowa to dokładnie 3 bity, a jedna cyfra szesnastkowa to dokładnie 4 bity. Ta własność sprawia, że zapis szesnastkowy i ósemkowy są po prostu skrótem zapisu dwójkowego — i o tym jest kolejna lekcja.",
        ],
      },
    ],
    examples: [
      { binary: "11111111", decimal: 255, octal: "377", hex: "FF" },
      { binary: "10101010", decimal: 170, octal: "252", hex: "AA" },
      { binary: "100111000", decimal: 312, octal: "470", hex: "138" },
      { binary: "1111111111111111", decimal: 65535, octal: "177777", hex: "FFFF" },
    ],
    exercise: {
      prompt: "Zamień 2AF₁₆ na system dziesiątkowy.",
      from: 16,
      to: 10,
      input: "2AF",
      answer: "687",
      hint: "A = 10, F = 15. Policz 2·256 + 10·16 + 15.",
    },
    quiz: [
      {
        prompt: "Ile wynosi cyfra F w systemie szesnastkowym?",
        options: ["14", "15", "16", "10"],
        answer: 1,
        explanation: "Cyfry szesnastkowe oznaczają: A = 10, B = 11, …, F = 15.",
      },
      {
        prompt: "Ile wynosi 745₈?",
        options: ["485", "502", "629", "845"],
        answer: 0,
        explanation: "7·64 + 4·8 + 5 = 448 + 32 + 5 = 485.",
      },
      {
        prompt: "Ile wynosi 2AF₁₆?",
        options: ["687", "527", "735", "697"],
        answer: 0,
        explanation: "2·256 + 10·16 + 15 = 512 + 160 + 15 = 687.",
      },
      {
        prompt: "Co oznacza przedrostek 0o przed liczbą?",
        options: ["system dwójkowy", "system ósemkowy", "system szesnastkowy", "liczbę zmiennoprzecinkową"],
        answer: 1,
        explanation: "0o to literał systemu ósemkowego (np. 0o17 = 15₁₀).",
      },
      {
        prompt: "Ile wynosi literał 0xFF?",
        options: ["15", "255", "256", "1000"],
        answer: 1,
        explanation: "FF₁₆ = 15·16 + 15 = 255. Tyle samo, co 11111111₂.",
      },
    ],
  },
  {
    id: "grupy-bitow",
    num: 5,
    title: "Grupy bitów: 2 ↔ 8 ↔ 16",
    short: "Szybka zamiana bez systemu dziesiątkowego — przez podział na trójki i czwórki.",
    minutes: 15,
    goals: [
      "Zamienić dwójkowy na ósemkowy przez grupowanie po 3 bity.",
      "Zamienić dwójkowy na szesnastkowy przez grupowanie po 4 bity.",
      "Przejść bezpośrednio między ósemkowym, a szesnastkowym przez dwójkowy.",
    ],
    sections: [
      {
        heading: "Dlaczego grupowanie działa?",
        paragraphs: [
          "Ósemka jest potęgą dwójki, a szesnastka także. Jeśli podzielimy zapis dwójkowy na grupy po 3 bity (od prawej), każda grupa odpowiada jednej cyfrze ósemkowej — od 000₈ do 111₂ = 7. Grupy po 4 bity dają cyfry szesnastkowe od 0 do F.",
          "To najszybsza metoda zamiany między systemami: nie trzeba przechodzić przez system dziesiątkowy ani liczyć dużych sum.",
        ],
        list: [
          "1001₂ → grupy po 4: 1001 → 9 → 9₁₆",
          "1001₂ → grupy po 3: 001 | 001 (dopełnienie do pełnych grup) → 1 | 1 → 11₈",
          "101101₂ → 0010 | 1101 → 2D₁₆",
          "101101₂ → 101 | 101 → 55₈",
        ],
      },
      {
        heading: "Dopełnianie od lewej",
        paragraphs: [
          "Grupy liczymy zawsze od prawej strony, a jeśli w ostatniej (najbardziej lewej) grupie brakuje bitów, dopełniamy ją zerami z lewej. Na przykład 1011₂ w grupach po 4 bity to 1011 (pełna), ale w grupach po 3 trzeba dopisać zero: 001 | 011 → 13₈. Zera z lewej nie zmieniają wartości liczby.",
        ],
      },
      {
        heading: "Przejścia bezpośrednie",
        paragraphs: [
          "Aby zamienić liczbę ósemkową na szesnastkową, rozwiń każdą cyfrę na 3 bity, a następnie pogrupuj wynik po 4 bity od prawej. Odwrotnie — z szesnastkowego na ósemkowy — rozwijaj każdą cyfrę na 4 bity i grupuj po 3 bity. Tablica poniżej pozwala zrobić to błyskawicznie w głowie.",
        ],
      },
    ],
    examples: [
      { binary: "11110000", decimal: 240, octal: "360", hex: "F0" },
      { binary: "101010101010", decimal: 2730, octal: "5252", hex: "AAA" },
      { binary: "110011", decimal: 51, octal: "63", hex: "33" },
      { binary: "1111000011110000", decimal: 61680, octal: "170360", hex: "F0F0" },
    ],
    exercise: {
      prompt: "Zamień 11001₂ na system szesnastkowy (wpisz cyfrę lub cyfry).",
      from: 2,
      to: 16,
      input: "11001",
      answer: "19",
      hint: "Od prawej: 1001 (9) oraz 1 (dopełnij do 0001). Razem: 19₁₆.",
    },
    quiz: [
      {
        prompt: "Ile bitów odpowiada jednej cyfrze szesnastkowej?",
        options: ["2", "3", "4", "8"],
        answer: 2,
        explanation: "16 = 2⁴, więc jedna cyfra szesnastkowa to 4 bity — połówka bajtu, czyli nibble.",
      },
      {
        prompt: "Ile bitów odpowiada jednej cyfrze ósemkowej?",
        options: ["2", "3", "4", "5"],
        answer: 1,
        explanation: "8 = 2³, więc jedna cyfra ósemkowa to 3 bity.",
      },
      {
        prompt: "Jak zapisać 101101₂ w szesnastkowym?",
        options: ["2D", "2C", "5D", "B1"],
        answer: 0,
        explanation: "101101 → 0010 | 1101 → 2 | D → 2D₁₆.",
      },
      {
        prompt: "Jak zapisać 101101₂ w ósemkowym?",
        options: ["55", "45", "65", "2D"],
        answer: 0,
        explanation: "101 | 101 → 5 | 5 → 55₈.",
      },
      {
        prompt: "Jak zapisać 1111₂ w szesnastkowym?",
        options: ["E", "F", "15", "1F"],
        answer: 1,
        explanation: "1111₂ = 15₁₀ = F₁₆.",
      },
    ],
  },
  {
    id: "potegi-i-prefiksy",
    num: 6,
    title: "Potęgi dwójki i prefiksy",
    short: "Od bitu do TiB: KB czy KiB, MiB i GiB oraz liczby w kodzie.",
    minutes: 14,
    goals: [
      "Rozpoznać potęgi dwójki od 2⁰ do 2¹⁰ i odpowiadające im wartości.",
      "Rozróżnić prefiksy dziesiętne (kB, MB, GB) od dwójkowych (KiB, MiB, GiB).",
      "Wyjaśnić, skąd bierze się różnica między 1 KB a 1 KiB.",
    ],
    sections: [
      {
        heading: "Potęgi dwójki",
        paragraphs: [
          "Jedna pozycja dwójkowa to bit. 8 bitów tworzy bajt. Kolejne potęgi dwójki pojawiają się wszędzie w informatyce: 2⁸ = 256 kombinacji w jednym bajcie, 2¹⁰ = 1024, 2¹⁶ = 65536, 2³² ≈ 4,29 miliarda. Warto znać je na pamięć — pozwalają oswoić rozmiary plików i adresy.",
        ],
        list: [
          "2⁰ = 1 · 2¹ = 2 · 2² = 4 · 2³ = 8 · 2⁴ = 16 · 2⁵ = 32",
          "2⁶ = 64 · 2⁷ = 128 · 2⁸ = 256 · 2⁹ = 512 · 2¹⁰ = 1024",
          "2¹⁶ = 65 536 · 2²⁰ = 1 048 576 · 2³⁰ = 1 073 741 824",
        ],
      },
      {
        heading: "Kilobajt czy kibibajt?",
        paragraphs: [
          "W systemie dziesiątkowym przedrostek kilo oznacza 1000. W informatyce przez lata używano go jednak na oznaczenie 1024, co prowadziło do nieporozumień: dysk sprzedawany jako „1 TB” ma faktycznie 10¹² bajtów, a nie 2⁴⁰.",
          "Międzynarodowa norma wprowadziła osobne przedrostki dwójkowe: KiB (kibibajt) = 1024 B, MiB = 1024 KiB, GiB = 1024 MiB. Zapis KB bywa używany niejednoznacznie — raz na 1000 B, raz na 1024 B — dlatego w precyzyjnych tekstach rozróżnia się KB i KiB, MB i MiB, GB i GiB.",
        ],
        list: [
          "1 KiB = 1024 B = 2¹⁰ B",
          "1 MiB = 1024 KiB = 2²⁰ B = 1 048 576 B",
          "1 GiB = 1024 MiB = 2³⁰ B",
          "1 kB = 1000 B, 1 MB (dziesiętnie) = 1 000 000 B",
        ],
      },
      {
        heading: "Jak komputery zapisują liczby",
        paragraphs: [
          "Najczęściej stosuje się zapis bez znaku (unsigned) i ze znakiem (signed). W zapisie bez znaku wszystkie bity służą wartości: 8 bitów to zakres 0–255. W zapisie ze znakiem w kodzie uzupełnień do dwóch najbardziej znaczący bit opisuje znak: 8 bitów daje zakres −128 do 127.",
          "Kod uzupełnień do dwóch jest ważny, bo pozwala dodawać liczby ze znakiem tym samym układem co liczby bez znaku. Odejmowanie to dodanie liczby przeciwnej, a liczbę ujemną zapisujemy jako dopełnienie do 2ⁿ. Na przykład −1 w 8 bitach to 11111111₂ (255 w zapisie unsigned). Ta różnica wyjaśnia, dlaczego wiek można zapisać w bajcie, a salda kont mogą być ujemne.",
        ],
      },
    ],
    examples: [
      { binary: "1000", decimal: 8, octal: "10", hex: "8" },
      { binary: "10000000", decimal: 128, octal: "200", hex: "80" },
      { binary: "100000000", decimal: 256, octal: "400", hex: "100" },
      { binary: "10000000000", decimal: 1024, octal: "2000", hex: "400" },
    ],
    exercise: {
      prompt: "Zamień 4096₁₀ na system szesnastkowy.",
      from: 10,
      to: 16,
      input: "4096",
      answer: "1000",
      hint: "4096 = 16³, więc najbardziej znacząca cyfra to 1, a za nią trzy zera: 1000₁₆.",
    },
    quiz: [
      {
        prompt: "Ile wynosi 2¹⁰?",
        options: ["1000", "1024", "2048", "2"],
        answer: 1,
        explanation: "2¹⁰ = 1024, tyle bajtów ma 1 KiB.",
      },
      {
        prompt: "Ile bajtów ma 1 MiB?",
        options: ["1000", "1024", "1 048 576", "1 000 000"],
        answer: 2,
        explanation: "MiB = 1024 KiB, a 1024·1024 = 1 048 576 bajtów.",
      },
      {
        prompt: "Ile różnych wartości można zapisać na 8 bitach w zapisie bez znaku?",
        options: ["128", "255", "256", "1024"],
        answer: 2,
        explanation: "2⁸ = 256 kombinacji, od 0 do 255.",
      },
      {
        prompt: "Jaki zakres ma 8-bitowa liczba w kodzie uzupełnień do dwóch?",
        options: ["0–255", "−127 do 127", "−128 do 127", "−255 do 255"],
        answer: 2,
        explanation: "Najbardziej znaczący bit oznacza znak: zakres −128…127 zmieści się w 256 kombinacjach.",
      },
      {
        prompt: "Czym różni się KB od KiB?",
        options: ["niczym", "KB to 1000 B, KiB to 1024 B", "KB to 1024 B, KiB to 1000 B", "KB dotyczy tylko dysków"],
        answer: 1,
        explanation: "Prefiks kilo = 1000, kibi = 1024. W notacji dwójkowej używa się KiB, MiB, GiB.",
      },
    ],
  },
];

export const NUMBER_MINUTES = NUMBER_LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0);
export const NUMBER_QUESTION_COUNT = NUMBER_LESSONS.reduce((sum, lesson) => sum + lesson.quiz.length, 0);
export const NUMBER_PROGRESS_KEY = "classhub-pi-number-systems-v1";

export type NumberChapter = {
  id: string;
  href: string;
  label: string;
  title: string;
  description: string;
};

export const NUMBER_CHAPTERS: NumberChapter[] = [
  {
    id: "systemy-liczbowe",
    href: "/podstawy-informatyki/systemy-liczbowe",
    label: "Rozdział 1",
    title: "Systemy liczbowe",
    description:
      "Cztery systemy, zamiana w obie strony, grupy bitów i prefiksy wielkości danych.",
  },
  {
    id: "bramki-logiczne",
    href: "/podstawy-informatyki/bramki-logiczne",
    label: "Rozdział 2",
    title: "Bramki logiczne",
    description:
      "Wyrażenia logiczne i tautologie, bramki AND–XNOR, tablice prawdy, rysowanie schematów oraz budowa i zastępowanie bramek w układach.",
  },
  {
    id: "uklady-cyfrowe",
    href: "/podstawy-informatyki/uklady-cyfrowe",
    label: "Rozdział 3",
    title: "Układy cyfrowe",
    description: "Układy kombinacyjne i sekwencyjne: sumatory, multipleksery, dekodery, przerzutniki, rejestry i liczniki.",
  },
];
