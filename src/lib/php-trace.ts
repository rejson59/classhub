export type TraceRow = {
  value: number;
  condition: boolean;
  output: string;
  note: string;
};
export function buildTrace(
  kind: string,
  start: number,
  end: number,
): TraceRow[] {
  const rows: TraceRow[] = [];
  let output = "";
  if (kind === "do") {
    let value = start;
    do {
      output += `${value} `;
      rows.push({
        value,
        condition: value + 1 <= end,
        output,
        note: `Wypisz ${value}, zwiększ i do ${value + 1}, sprawdź ${value + 1} <= ${end}.`,
      });
      value++;
    } while (value <= end);
  } else {
    for (let value = start; value <= end + 1 || rows.length === 0; value++) {
      const condition = value <= end;
      if (condition) output += `${value} `;
      rows.push({
        value,
        condition,
        output,
        note: condition
          ? `Warunek prawdziwy. Wypisz ${value}, potem zwiększ i do ${value + 1}.`
          : "Warunek fałszywy. Nie wykonuj bloku — koniec pętli.",
      });
      if (!condition) break;
    }
  }
  return rows;
}
