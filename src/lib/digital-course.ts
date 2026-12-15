import type { LogicLesson } from "./logic-course";

export const DIGITAL_LESSONS: LogicLesson[] = [
  {
    "id": "uklady-kombinacyjne",
    "num": 1,
    "title": "Układy kombinacyjne",
    "short": "Od schematu bramek do funkcji, tabeli i działającego układu.",
    "minutes": 12,
    "goals": [
      "Odróżnić układ kombinacyjny od sekwencyjnego.",
      "Wyznaczyć sygnały pośrednie i wyjście układu.",
      "Sprawdzić projekt za pomocą tablicy prawdy."
    ],
    "sections": [
      {
        "heading": "Co to jest układ cyfrowy?",
        "paragraphs": [
          "Układ cyfrowy przetwarza sygnały reprezentowane jako zera i jedynki. Bramki są jego klockami: łącząc wyjście jednej z wejściem następnej, budujemy większą funkcję. Sygnał na rozgałęzieniu ma tę samą wartość w każdej gałęzi.",
          "Układ kombinacyjny nie pamięta przeszłości. Po ustaleniu wejść i upływie czasu propagacji wyjście zależy tylko od bieżących wejść. Przykłady: sumator, multiplekser, dekoder."
        ]
      },
      {
        "heading": "Jak czytać schemat?",
        "paragraphs": [
          "Najpierw podpisz wejścia i sygnały pośrednie. Licz od wejść ku wyjściom: jeśli W = A · B, a Y = W + C, najpierw wyznacz W, dopiero potem Y. Nie pomijaj kółek negacji.",
          "Dla n wejść binarnych pełna tablica ma 2ⁿ wierszy. Trzy wejścia oznaczają 8 kombinacji. Do sprawdzenia równoważności dwóch projektów porównaj wyniki we wszystkich wierszach, nie tylko w jednym przykładzie."
        ]
      },
      {
        "heading": "Układ z pamięcią to inna kategoria",
        "paragraphs": [
          "Układ sekwencyjny ma stan: przy tych samych wejściach może zwracać różne wyniki zależnie od poprzednich zdarzeń. Poznasz go przy przerzutnikach i licznikach. W rzeczywistym sprzęcie zmiana sygnału nie jest natychmiastowa — bramki mają opóźnienie."
        ]
      }
    ],
    "examples": [
      {
        "title": "Dwie bramki po kolei",
        "expression": "Y = (A · B) + C; A=1, B=0, C=1",
        "steps": [
          "W = 1 · 0 = 0",
          "Y = W + 1 = 0 + 1 = 1"
        ],
        "result": "Y = 1"
      },
      {
        "title": "Liczba wierszy",
        "expression": "n = 3",
        "steps": [
          "Każde wejście ma dwie możliwości.",
          "2 · 2 · 2 = 8"
        ],
        "result": "8 wierszy"
      }
    ],
    "exercise": {
      "prompt": "Oblicz Y = (A · B) + C dla A=1, B=1, C=0. Wpisz 0 lub 1.",
      "input": "(1·1)+0",
      "answer": "1",
      "hint": "Najpierw AND: 1·1, następnie OR z zerem."
    },
    "quiz": [
      {
        "prompt": "Od czego zależy wyjście układu kombinacyjnego?",
        "options": [
          "Od bieżących wejść",
          "Tylko od zegara",
          "Od poprzedniego wyjścia"
        ],
        "answer": 0,
        "explanation": "Układ kombinacyjny nie ma pamięci."
      },
      {
        "prompt": "Ile wierszy ma tablica dla 3 wejść?",
        "options": [
          "3",
          "6",
          "8"
        ],
        "answer": 2,
        "explanation": "2³ = 8."
      },
      {
        "prompt": "Co obliczyć najpierw w Y = (A · B) + C?",
        "options": [
          "OR z C",
          "Sygnał A · B",
          "Poprzedni stan Y"
        ],
        "answer": 1,
        "explanation": "Liczymy od wejść, zgodnie z nawiasami."
      }
    ]
  },
  {
    "id": "sumatory",
    "num": 2,
    "title": "Półsumator i sumator pełny",
    "short": "Jak z bramek XOR, AND i OR zbudować dodawanie binarne.",
    "minutes": 12,
    "goals": [
      "Obliczyć sumę i przeniesienie.",
      "Odróżnić półsumator od sumatora pełnego.",
      "Wyjaśnić łączenie sumatorów w układ wielobitowy."
    ],
    "sections": [
      {
        "heading": "Półsumator: dodawanie dwóch bitów",
        "paragraphs": [
          "Półsumator ma wejścia A i B oraz dwa wyjścia. Suma S = A ⊕ B, przeniesienie C = A · B. Dla 1 + 1 otrzymujemy C=1 i S=0, czyli liczbę 10₂.",
          "Wyjścia opisują jedną liczbę: A + B w sensie arytmetycznym = 2·C + S. Uwaga: znak + w formule bramek zwykle oznacza OR, a nie dodawanie liczb."
        ]
      },
      {
        "heading": "Sumator pełny: dochodzi Cin",
        "paragraphs": [
          "Sumator pełny dodaje A, B i przeniesienie wejściowe Cin. Najpierw W = A ⊕ B, potem S = W ⊕ Cin. Przeniesienie Cout = (A · B) + (W · Cin).",
          "Gdy co najmniej dwa z trzech wejść są jedynkami, Cout=1. Gdy liczba jedynek jest nieparzysta, S=1. W symulatorze sprawdź wszystkie osiem kombinacji."
        ]
      },
      {
        "heading": "Dodawanie wielu bitów",
        "paragraphs": [
          "Dla kilku kolumn łączymy Cout młodszej kolumny z Cin starszej. Zaczynamy od prawej, najmniej znaczącej kolumny. W pierwszej kolumnie Cin=0, jeśli nie dodajemy wcześniejszego przeniesienia.",
          "W takim łańcuchu przeniesienie musi przejść przez kolejne stopnie. To powód, dla którego dłuższe dodawanie ma większe opóźnienie."
        ]
      }
    ],
    "examples": [
      {
        "title": "Dwie jedynki",
        "expression": "A=1, B=1, Cin=0",
        "steps": [
          "W = 1 ⊕ 1 = 0",
          "S = 0 ⊕ 0 = 0",
          "Cout = (1·1) + (0·0) = 1"
        ],
        "result": "Cout S = 10₂"
      },
      {
        "title": "Trzy jedynki",
        "expression": "A=1, B=1, Cin=1",
        "steps": [
          "W = 0",
          "S = 0 ⊕ 1 = 1",
          "Cout = 1 + 0 = 1"
        ],
        "result": "Cout S = 11₂"
      }
    ],
    "exercise": {
      "prompt": "Dla A=1, B=1 i Cin=1 podaj sam bit sumy S.",
      "input": "1⊕1⊕1",
      "answer": "1",
      "hint": "XOR daje 1 dla nieparzystej liczby jedynek."
    },
    "quiz": [
      {
        "prompt": "Ile wejść ma sumator pełny?",
        "options": [
          "2",
          "3",
          "4"
        ],
        "answer": 1,
        "explanation": "A, B i Cin."
      },
      {
        "prompt": "Która bramka daje sumę półsumatora?",
        "options": [
          "AND",
          "OR",
          "XOR"
        ],
        "answer": 2,
        "explanation": "S = A ⊕ B."
      },
      {
        "prompt": "Co łączymy z Cin następnej kolumny?",
        "options": [
          "S",
          "Cout",
          "Zawsze zero"
        ],
        "answer": 1,
        "explanation": "Przeniesienie przechodzi do starszej kolumny."
      }
    ]
  },
  {
    "id": "multipleksery-i-dekodery",
    "num": 3,
    "title": "Multipleksery i dekodery",
    "short": "Wybór sygnału oraz zamiana adresu binarnego na aktywne wyjście.",
    "minutes": 12,
    "goals": [
      "Wybrać wejście multipleksera 2:1.",
      "Zapisać funkcję Y = ¬S · D0 + S · D1.",
      "Odczytać wyjścia dekodera 2:4."
    ],
    "sections": [
      {
        "heading": "Multiplekser jest przełącznikiem",
        "paragraphs": [
          "Multiplekser 2:1 ma dwa wejścia danych D0 i D1, jeden bit wyboru S i jedno wyjście Y. Przy S=0 przekazuje D0, a przy S=1 przekazuje D1.",
          "Równanie Y = ¬S · D0 + S · D1 realizuje wybór bramkami. Jedna gałąź jest włączona, druga wyzerowana. Multiplekser nie dodaje sygnałów — wybiera jeden."
        ]
      },
      {
        "heading": "Więcej wejść danych",
        "paragraphs": [
          "Multiplekser 4:1 potrzebuje dwóch bitów wyboru: 00, 01, 10, 11. Ogólnie k bitów wyboru pozwala wskazać jedno z 2ᵏ wejść. Tak wybiera się źródło danych na wspólnej linii."
        ]
      },
      {
        "heading": "Dekoder 2:4",
        "paragraphs": [
          "Dekoder o wyjściach aktywnych stanem wysokim zamienia dwubitowy adres A B na jedną jedynkę na wyjściach Y0…Y3. A to starszy bit. Dla A B = 10 aktywne jest Y2.",
          "Funkcje wyjść: Y0=¬A·¬B, Y1=¬A·B, Y2=A·¬B, Y3=A·B. W tym modelu dokładnie jedno wyjście ma wartość 1. Istnieją też układy z wyjściami aktywnymi zerem i dodatkowym wejściem zezwalającym — zawsze sprawdzaj opis układu."
        ]
      }
    ],
    "examples": [
      {
        "title": "Wybór D1",
        "expression": "D0=1, D1=0, S=1",
        "steps": [
          "¬S · D0 = 0 · 1 = 0",
          "S · D1 = 1 · 0 = 0",
          "Y = 0 + 0 = 0"
        ],
        "result": "Y = 0"
      },
      {
        "title": "Adres 10",
        "expression": "A=1, B=0",
        "steps": [
          "Adres = 2·1 + 0 = 2",
          "Y2=1, pozostałe wyjścia są zerowe"
        ],
        "result": "Y0 Y1 Y2 Y3 = 0 0 1 0"
      }
    ],
    "exercise": {
      "prompt": "Multiplekser: D0=0, D1=1, S=1. Podaj Y.",
      "input": "0·0+1·1",
      "answer": "1",
      "hint": "S=1 wybiera D1."
    },
    "quiz": [
      {
        "prompt": "Co wybiera S=0 w multiplekserze 2:1?",
        "options": [
          "D1",
          "D0",
          "Oba wejścia"
        ],
        "answer": 1,
        "explanation": "S=0 przekazuje D0."
      },
      {
        "prompt": "Ile bitów wyboru potrzeba dla 4 wejść?",
        "options": [
          "1",
          "2",
          "4"
        ],
        "answer": 1,
        "explanation": "2² = 4."
      },
      {
        "prompt": "Które wyjście dekodera 2:4 jest aktywne dla AB=11?",
        "options": [
          "Y1",
          "Y2",
          "Y3"
        ],
        "answer": 2,
        "explanation": "11₂ to adres 3."
      }
    ]
  },
  {
    "id": "przerzutniki-i-rejestry",
    "num": 4,
    "title": "Przerzutniki i rejestry",
    "short": "Zapamiętywanie bitu, zbocze zegara i wejście zezwalające.",
    "minutes": 12,
    "goals": [
      "Wyjaśnić pojęcie stanu Q.",
      "Przewidzieć stan przerzutnika D po zboczu narastającym.",
      "Odróżnić wejście D od zapamiętanego wyjścia Q."
    ],
    "sections": [
      {
        "heading": "Przerzutnik D zapamiętuje bit",
        "paragraphs": [
          "Przerzutnik D jest elementem pamięci. W tym modelu reaguje na narastające zbocze zegara (przejście 0→1): wtedy kopiuje D do Q. Między zboczami Q pozostaje bez zmian, nawet gdy D się zmienia.",
          "To nie jest bramka kombinacyjna ani zatrzask przezroczysty. Zatrzask może przepuszczać dane przez cały aktywny poziom sterowania; przerzutnik wyzwalany zboczem pobiera dane w określonej chwili."
        ]
      },
      {
        "heading": "Zezwolenie EN i reset",
        "paragraphs": [
          "Dodajmy EN: gdy EN=1, na zboczu Q przyjmuje D; gdy EN=0, Q zachowuje poprzedni stan. W symulatorze przycisk „Zbocze zegara” oznacza jedno pełne zdarzenie próbkowania.",
          "Przycisk resetowania w modelu natychmiast ustawia Q=0. W sprzęcie reset może być synchroniczny lub asynchroniczny — zależy to od konkretnego elementu. D musi być stabilne przez krótki czas przed i po zboczu (setup i hold)."
        ]
      },
      {
        "heading": "Rejestr przechowuje słowo",
        "paragraphs": [
          "Kilka przerzutników D taktowanych wspólnym zegarem tworzy rejestr. Rejestr 8-bitowy przechowuje osiem bitów równolegle. W rejestrze przesuwnym wyjście jednego stopnia zasila wejście następnego, więc każde zbocze przesuwa dane o jedną pozycję."
        ]
      }
    ],
    "examples": [
      {
        "title": "Bez zegara",
        "expression": "Q=0, D zmienia się z 0 na 1",
        "steps": [
          "Zmiana D nie jest zboczem zegara.",
          "Q zachowuje stary stan."
        ],
        "result": "Q = 0"
      },
      {
        "title": "Próbkowanie z zezwoleniem",
        "expression": "Q=0, D=1, EN=1, zbocze ↑",
        "steps": [
          "EN=1 pozwala na zapis.",
          "Na zboczu Q ← D."
        ],
        "result": "Q = 1"
      }
    ],
    "exercise": {
      "prompt": "Przed zboczem Q=1, D=0, EN=0. Jaka będzie wartość Q po zboczu?",
      "input": "1",
      "answer": "1",
      "hint": "EN=0 blokuje zapis. Q pozostaje bez zmian."
    },
    "quiz": [
      {
        "prompt": "Kiedy w tym modelu D jest kopiowane do Q?",
        "options": [
          "Przy każdej zmianie D",
          "Na zboczu narastającym z EN=1",
          "Co sekundę bez zegara"
        ],
        "answer": 1,
        "explanation": "Przerzutnik próbkuje dane na aktywnym zboczu."
      },
      {
        "prompt": "Co robi EN=0?",
        "options": [
          "Zawsze zeruje Q",
          "Odwraca Q",
          "Podtrzymuje Q"
        ],
        "answer": 2,
        "explanation": "Brak zezwolenia oznacza zachowanie stanu."
      },
      {
        "prompt": "Ile przerzutników D potrzeba do rejestru 8-bitowego?",
        "options": [
          "1",
          "4",
          "8"
        ],
        "answer": 2,
        "explanation": "Jeden przerzutnik przechowuje jeden bit."
      }
    ]
  },
  {
    "id": "liczniki",
    "num": 5,
    "title": "Liczniki i przepełnienie",
    "short": "Ręczne taktowanie 4-bitowego licznika modulo 16.",
    "minutes": 12,
    "goals": [
      "Odczytać stan licznika binarnego.",
      "Wyznaczyć następny stan i moment przepełnienia.",
      "Obliczyć liczbę stanów dla n bitów."
    ],
    "sections": [
      {
        "heading": "Licznik to automat z pamięcią",
        "paragraphs": [
          "Licznik przechowuje stan i zmienia go po każdym aktywnym zboczu zegara. Nasz 4-bitowy model zlicza w górę: 0000, 0001, 0010, …, 1111, a potem wraca do 0000.",
          "Cztery bity dają 2⁴=16 różnych stanów, ale największa wartość bez znaku wynosi 15. Liczba stanów i największa wartość to nie to samo."
        ]
      },
      {
        "heading": "Przepełnienie i modulo",
        "paragraphs": [
          "Po 1111₂ (15) następne dodanie jedynki dałoby 10000₂. Rejestr ma tylko cztery bity, więc pozostaje 0000. Mówimy o zliczaniu modulo 16.",
          "W symulatorze każdy przycisk „Impuls +1” to jedno zbocze, a „Reset licznika” wraca do 0000. Zwróć uwagę, jak 0111 zmienia się w 1000 — kilka bitów może zmienić się w jednym kroku."
        ]
      },
      {
        "heading": "Gdzie spotkasz liczniki?",
        "paragraphs": [
          "Liczniki zliczają zdarzenia, adresują komórki i dzielą częstotliwość zegara. Przy ciągłym zliczaniu najmłodszy bit zmienia stan co impuls, a pełny okres ma dwa impulsy. Każdy kolejny bit ma dwa razy dłuższy okres.",
          "W licznikach synchronicznych przerzutniki mają wspólny zegar; w asynchronicznych zmiana rozchodzi się przez kolejne stopnie. Nasz model pokazuje ustalony stan, nie chwilowe opóźnienia sprzętu."
        ]
      }
    ],
    "examples": [
      {
        "title": "Przeniesienie do starszego bitu",
        "expression": "0111₂ + 1",
        "steps": [
          "0111₂ = 7",
          "7 + 1 = 8",
          "8 zapisujemy jako 1000₂"
        ],
        "result": "1000₂"
      },
      {
        "title": "Powrót do zera",
        "expression": "1111₂ + 1",
        "steps": [
          "1111₂ = 15",
          "(15 + 1) modulo 16 = 0"
        ],
        "result": "0000₂"
      }
    ],
    "exercise": {
      "prompt": "Licznik 4-bitowy jest w stanie 1111. Podaj dziesiętnie stan po następnym impulsie.",
      "input": "0",
      "answer": "0",
      "hint": "Po 15 licznik modulo 16 wraca do zera."
    },
    "quiz": [
      {
        "prompt": "Ile stanów ma licznik 4-bitowy?",
        "options": [
          "4",
          "15",
          "16"
        ],
        "answer": 2,
        "explanation": "2⁴ = 16 stanów od 0 do 15."
      },
      {
        "prompt": "Jaki jest stan po 0111?",
        "options": [
          "1000",
          "0110",
          "1111"
        ],
        "answer": 0,
        "explanation": "7 + 1 = 8, czyli 1000₂."
      },
      {
        "prompt": "Jak nazywa się ten licznik?",
        "options": [
          "Modulo 4",
          "Modulo 15",
          "Modulo 16"
        ],
        "answer": 2,
        "explanation": "Cykl obejmuje 16 stanów."
      }
    ]
  }
];

export const DIGITAL_PROGRESS_KEY = "classhub-pi-digital-v1";
export const DIGITAL_MINUTES = DIGITAL_LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0);
export const DIGITAL_QUESTION_COUNT = DIGITAL_LESSONS.reduce((sum, lesson) => sum + lesson.quiz.length, 0);
