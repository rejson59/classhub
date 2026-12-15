export type Bit = 0 | 1;

/** A 2:1 multiplexer selects D0 for S=0 and D1 for S=1. */
export function mux(d0: Bit, d1: Bit, select: Bit): Bit {
  return select === 0 ? d0 : d1;
}

/** Active-high 2:4 decoder, ordered Y0…Y3. A is the most significant bit. */
export function decode(a: Bit, b: Bit): Bit[] {
  return [0, 1, 2, 3].map((index) => index === 2 * a + b ? 1 : 0);
}

/** D flip-flop sampled on a rising clock edge; enable=0 holds the old state. */
export function clockD(q: Bit, d: Bit, enable: Bit): Bit {
  return enable ? d : q;
}

export function nextCounter(value: number): number {
  return (value + 1) % 16;
}
