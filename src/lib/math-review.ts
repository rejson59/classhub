export type MathExample = { title: string; expression: string; steps: string[]; result: string; note?: string };
export type MathQuestion = { prompt: string; options: string[]; answer: number; explanation: string };

export const MATH_EXAMPLES: MathExample[] = [
  {
    title: "Nierówność i zmiana znaku",
    expression: "3(x − 2) > 6x + 8",
    steps: ["3x − 6 > 6x + 8", "−3x > 14", "Dzielimy przez −3, więc odwracamy znak."],
    result: "x < −14/3, czyli x ∈ (−∞, −14/3)",
    note: "Największa liczba całkowita spełniająca nierówność to −5, nie −4.",
  },
  {
    title: "Nierówność z ułamkami",
    expression: "(3 + x)/2 − 1 ≤ 2 − (x − 1)/4",
    steps: ["Mnożymy obie strony przez 4: 2(3 + x) − 4 ≤ 8 − (x − 1)", "2 + 2x ≤ 9 − x", "3x ≤ 7"],
    result: "x ≤ 7/3, czyli x ∈ (−∞, 7/3]",
    note: "Przy nieskończoności zawsze stawiamy nawias otwarty.",
  },
  {
    title: "Wzór skróconego mnożenia",
    expression: "(2x − 3)² > 4x² − 3",
    steps: ["4x² − 12x + 9 > 4x² − 3", "−12x > −12", "Dzielimy przez −12 i odwracamy znak."],
    result: "x < 1, czyli x ∈ (−∞, 1)",
  },
  {
    title: "Wartość bezwzględna",
    expression: "3|2x − 1| > 18",
    steps: ["Dzielimy przez 3: |2x − 1| > 6", "Dwa przypadki: 2x − 1 > 6 LUB 2x − 1 < −6", "x > 7/2 LUB x < −5/2"],
    result: "x ∈ (−∞, −5/2) ∪ (7/2, ∞)",
  },
  {
    title: "Równanie z ułamkami",
    expression: "(3x − 1)/2 = (x − 1)/3",
    steps: ["Mnożymy obie strony przez 6: 3(3x − 1) = 2(x − 1)", "9x − 3 = 2x − 2", "7x = 1"],
    result: "x = 1/7",
  },
  {
    title: "Równanie z kwadratem",
    expression: "(3x − 5)² = 4x − 1 + 9x²",
    steps: ["9x² − 30x + 25 = 4x − 1 + 9x²", "−34x = −26", "x = 26/34 = 13/17"],
    result: "x = 13/17",
  },
  {
    title: "Ułamki i kolejność działań",
    expression: "2⅓ − (2/3) : 4",
    steps: ["2⅓ = 7/3", "Najpierw dzielenie: (2/3) : 4 = (2/3) · (1/4) = 1/6", "7/3 − 1/6 = 14/6 − 1/6"],
    result: "13/6 = 2⅙",
  },
  {
    title: "Potęgi i nawiasy",
    expression: "−4 − 2(3 − 5) − 2³",
    steps: ["3 − 5 = −2, a 2³ = 8", "−4 − 2 · (−2) − 8 = −4 + 4 − 8"],
    result: "−8",
  },
  {
    title: "Jeszcze jedna nierówność",
    expression: "4 − 2(x − 3) < 3x − 5",
    steps: ["4 − 2x + 6 < 3x − 5", "−5x < −15", "Dzielimy przez −5 i odwracamy znak."],
    result: "x > 3, czyli x ∈ (3, ∞)",
  },
  {
    title: "Równanie z drugiego arkusza",
    expression: "(2x − 3)² = 4x(x − 2)",
    steps: ["4x² − 12x + 9 = 4x² − 8x", "−4x = −9"],
    result: "x = 9/4",
  },
];

export const MATH_QUESTIONS: MathQuestion[] = [
  { prompt: "Rozwiąż: −5x < −15", options: ["x < 3", "x > 3", "x ≥ 3"], answer: 1, explanation: "Dzielimy przez liczbę ujemną, dlatego znak < zmienia się na >." },
  { prompt: "Ile wynosi 2⅓ − (2/3) : 4?", options: ["13/6", "5/12", "5/3"], answer: 0, explanation: "Najpierw dzielenie: 2/3 : 4 = 1/6; następnie 14/6 − 1/6 = 13/6." },
  { prompt: "Rozwiń (2x − 3)².", options: ["4x² − 9", "4x² − 12x + 9", "4x² − 6x + 9"], answer: 1, explanation: "(a − b)² = a² − 2ab + b², więc środkowy wyraz to −12x." },
  { prompt: "Rozwiąż: (3x − 1)/2 = (x − 1)/3", options: ["x = 1/7", "x = −1/7", "x = 1"], answer: 0, explanation: "Po pomnożeniu przez 6 mamy 9x − 3 = 2x − 2, czyli 7x = 1." },
  { prompt: "Rozwiąż: 3|2x − 1| > 18", options: ["−5/2 < x < 7/2", "x < −5/2 lub x > 7/2", "x < −7/2 lub x > 5/2"], answer: 1, explanation: "|2x − 1| > 6 oznacza 2x − 1 < −6 lub 2x − 1 > 6." },
  { prompt: "A = (−∞, 2], B = (0, 8). Ile wynosi A ∩ B?", options: ["(−∞, 8)", "(0, 2]", "[0, 2]"], answer: 1, explanation: "Wspólne liczby są większe od 0 i nie większe niż 2. Zero nie należy do B." },
  { prompt: "Dla A = (−∞, 2], B = (0, 8) oblicz A ∖ B.", options: ["(−∞, 0]", "(−∞, 0)", "(2, 8)"], answer: 0, explanation: "Z A usuwamy liczby większe od 0. Zero zostaje, bo nie należy do B." },
  { prompt: "Rozwiąż: (2x − 3)² = 4x(x − 2)", options: ["x = 3", "x = 9/4", "x = −9/4"], answer: 1, explanation: "Po rozwinięciu i skróceniu 4x² otrzymujemy −4x = −9, więc x = 9/4." },
];
