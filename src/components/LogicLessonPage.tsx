"use client";

import { LOGIC_LESSONS, LOGIC_PROGRESS_KEY, type LogicLesson } from "@/lib/logic-course";
import { useLessonProgress } from "@/lib/progress";
import { CircuitSimulator, ExpressionCalculator, GateTable } from "./LogicTools";
import { GateDetective, GreenhouseDesigner, NandBuilder, SequenceExercise, TautologyPractice, ValueCalculator } from "./LogicBasicsTools";
import { LogicLessonView } from "./InformaticsLesson";

function LessonTools({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case "wyrazenia-i-tautologie":
      return (
        <div className="pi-tools-grid">
          <ValueCalculator />
          <TautologyPractice />
        </div>
      );
    case "prawa-logiki":
      return (
        <div className="pi-tools-grid">
          <ExpressionCalculator />
          <TautologyPractice />
        </div>
      );
    case "bramki-podstawowe":
      return (
        <div className="pi-tools-grid">
          <GateTable title="Tablice prawdy trzech bramek" />
          <SequenceExercise />
          <GateDetective />
          <ValueCalculator />
        </div>
      );
    case "bramki-pochodne":
      return (
        <div className="pi-tools-grid">
          <NandBuilder />
          <GateTable title="Bramki NAND, NOR, XOR i XNOR" />
          <GateDetective />
        </div>
      );
    case "tablice-prawdy":
      return (
        <div className="pi-tools-grid">
          <ExpressionCalculator />
          <GateTable title="Wszystkie bramki w jednym miejscu" />
        </div>
      );
    case "od-bramek-do-ukladow":
      return (
        <div className="pi-tools-grid">
          <CircuitSimulator circuitId="sumator" />
          <GreenhouseDesigner />
        </div>
      );
    default:
      return (
        <div className="pi-tools-grid">
          <ValueCalculator />
          <GateTable title="Wszystkie bramki w jednym miejscu" />
        </div>
      );
  }
}

export function LogicLessonPage({ lesson }: { lesson: LogicLesson }) {
  const progress = useLessonProgress(
    LOGIC_PROGRESS_KEY,
    LOGIC_LESSONS.map((item) => item.id),
  );
  return (
    <LogicLessonView
      lesson={lesson}
      meta={{
        chapterHref: "/podstawy-informatyki/bramki-logiczne",
        chapterTitle: "Bramki logiczne",
        accent: "var(--subject-logic)",
        themeClass: " is-logic",
        lessons: LOGIC_LESSONS,
        completed: progress.completed,
        complete: progress.complete,
        storageError: progress.storageError,
        tools: <LessonTools lessonId={lesson.id} />,
      }}
    />
  );
}
