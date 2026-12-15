"use client";

import { DIGITAL_LESSONS, DIGITAL_PROGRESS_KEY } from "@/lib/digital-course";
import type { LogicLesson } from "@/lib/logic-course";
import { useLessonProgress } from "@/lib/progress";
import { LogicLessonView } from "./InformaticsLesson";
import { CircuitSimulator } from "./LogicTools";
import { CounterLab, MemoryLab, RoutingLab } from "./DigitalTools";

export function DigitalLessonPage({ lesson }: { lesson: LogicLesson }) {
  const progress = useLessonProgress(DIGITAL_PROGRESS_KEY, DIGITAL_LESSONS.map(item => item.id));
  const tools = lesson.id === "przerzutniki-i-rejestry" ? <MemoryLab />
    : lesson.id === "liczniki" ? <CounterLab />
    : lesson.id === "multipleksery-i-dekodery" ? <RoutingLab />
    : <CircuitSimulator circuitId={lesson.id === "sumatory" ? "sumator" : "alarm"} />;
  return <LogicLessonView lesson={lesson} meta={{
    chapterHref: "/podstawy-informatyki/uklady-cyfrowe", chapterTitle: "Układy cyfrowe",
    accent: "var(--subject-code)", themeClass: " is-logic", lessons: DIGITAL_LESSONS,
    completed: progress.completed, complete: progress.complete, storageError: progress.storageError, tools,
  }} />;
}
