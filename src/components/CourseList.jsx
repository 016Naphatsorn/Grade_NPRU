
import CourseCard from "./CourseCard";

const courses = [
  {
    code: "SE101",
    name: "การพัฒนาเว็บบนมือถือ",
    credits: 3,
    score: 84,
    grade: "A",
    details: [
      { label: "คะแนนเก็บ", score: 35, max: 40 },
      { label: "สอบกลางภาค", score: 22, max: 25 },
      { label: "สอบปลายภาค", score: 27, max: 35 },
    ],
  },
  {
    code: "SE102",
    name: "การออกแบบฐานข้อมูล",
    credits: 3,
    score: 76,
    grade: "B+",
    details: [
      { label: "คะแนนเก็บ", score: 30, max: 40 },
      { label: "สอบกลางภาค", score: 20, max: 25 },
      { label: "สอบปลายภาค", score: 26, max: 35 },
    ],
  },
  {
    code: "SE103",
    name: "การออกแบบส่วนติดต่อผู้ใช้",
    credits: 2,
    score: 68,
    grade: "C+",
    details: [
      { label: "คะแนนเก็บ", score: 28, max: 40 },
      { label: "สอบกลางภาค", score: 18, max: 25 },
      { label: "สอบปลายภาค", score: 22, max: 35 },
    ],
  },
];

export default function CourseList() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between m-2">
        <h2 className="text-lg font-bold">
          รายวิชาที่ลงทะเบียน
        </h2>

        <span className="text-sm text-gray-500">
          {courses.length} รายวิชา
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ">
        {courses.map((course) => (
          <CourseCard key={course.code} course={course} />
        ))}
      </div>
    </section>
  );
}
