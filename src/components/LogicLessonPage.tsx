"use client";

import { LOGIC_LESSONS, LOGIC_PROGRESS_KEY, type LogicLesson } from "@/lib/logic-course";
import { useLessonProgress } from "@/lib/progress";
import { ExpressionCalculator, GateTable } from "./LogicTools";
import { GateDetective, GreenhouseDesigner, NandBuilder, SequenceExercise, TautologyPractice, ValueCalculator } from "./LogicBasicsTools";
import { GateDrawingWalkthrough, GateDrawingPractice } from "./GateDrawingLesson";
import { LogicLessonView } from "./InformaticsLesson";

function LessonTools({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case "od-wzoru-do-schematu":
      return <div className="pi-tools-grid"><GateDrawingWalkthrough /><GateDrawingPractice /></div>;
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
      // The three basic gates already have their tables in "Bramki z tej lekcji".
      return (
        <div className="pi-tools-grid">
          <SequenceExercise />
          <GateDetective />
          <ValueCalculator />
        </div>
      );
    case "bramki-pochodne":
      // NAND, NOR, XOR and XNOR tables are already rendered above for this lesson.
      return (
        <div className="pi-tools-grid">
          <NandBuilder />
          <GateDetective />
          <SequenceExercise />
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
      // The adder is already rendered from lesson.circuit above, so only add the mini-project.
      return (
        <div className="pi-tools-grid">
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
