"use client";

import {
  NUMBER_LESSONS,
  NUMBER_PROGRESS_KEY,
  type NumberLesson,
} from "@/lib/number-systems-course";
import { useLessonProgress } from "@/lib/progress";
import { BaseConverter, PlaceValueTable } from "./BasesTool";
import { NumberLessonView } from "./InformaticsLesson";

export function NumberSystemsLessonPage({ lesson }: { lesson: NumberLesson }) {
  const progress = useLessonProgress(
    NUMBER_PROGRESS_KEY,
    NUMBER_LESSONS.map((item) => item.id),
  );
  return (
    <NumberLessonView
      lesson={lesson}
      meta={{
        chapterHref: "/podstawy-informatyki/systemy-liczbowe",
        chapterTitle: "Systemy liczbowe",
        accent: "var(--subject-informatics)",
        themeClass: "",
        lessons: NUMBER_LESSONS,
        completed: progress.completed,
        complete: progress.complete,
        storageError: progress.storageError,
        tools: (
          <div className="pi-tools-grid">
            <BaseConverter />
            <PlaceValueTable />
          </div>
        ),
      }}
    />
  );
}
