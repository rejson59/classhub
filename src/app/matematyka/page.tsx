import type { Metadata } from "next";
import MathReview from "@/components/MathReview";

export const metadata: Metadata = {
  title: "Matematyka — szybka powtórka · ClassHub",
  description: "Wzory, rozwiązania krok po kroku i quiz z równań, nierówności oraz przedziałów.",
};

export default function MathematicsPage() {
  return <MathReview />;
}
