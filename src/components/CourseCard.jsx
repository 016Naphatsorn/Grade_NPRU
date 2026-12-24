import { useState } from "react";
import ScoreCard from "./ScoreCard";
import ScoreBreakdown from "./ScoreBreakdown";

export default function CourseCard({ course }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="rounded-xl border border-gray-700 bg-blue-100 p-4 shadow-sm">
      <p className="text-xs font-semibold text-gray-500">
        {course.code} | {course.credits} หน่วยกิต
      </p>

      <h3 className="my-2 text-sm font-bold text-gray-900">
        {course.name}
      </h3>

      <ScoreCard
        score={course.score}
        grade={course.grade}
      />

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mt-4 flex w-full items-center justify-between border-t pt-3 text-sm font-medium hover:text-blue-700"
      >
        คะแนนแยกส่วน
        <span>{showDetails ? "▲" : "▼"}</span>
      </button>

      {showDetails && (
        <ScoreBreakdown details={course.details} />
      )}
    </article>
  );
}