"use client";

import { LOGIC_LESSONS, LOGIC_PROGRESS_KEY, type LogicLesson } from "@/lib/logic-course";
import { useLessonProgress } from "@/lib/progress";
import { ExpressionCalculator, GateTable } from "./LogicTools";
import { LogicLessonView } from "./InformaticsLesson";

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
        tools: (
          <div className="pi-tools-grid">
            <GateTable />
            <ExpressionCalculator />
          </div>
        ),
      }}
    />
  );
}
