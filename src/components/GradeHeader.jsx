import TermSelect from "./TermSelect";

export default function GradeHeader({ term, setTerm }) {
  return (
    <section className=" rounded-xl border border-gray-700 bg-blue-100 p-5 m-2 ">
      <p className="text-xs text-gray-500">
        มหาวิทยาลัยราชภัฏนครปฐม
      </p>

      <div className="mt-2 grid gap-4 md:grid-cols-[1fr_180px] md:items-end">
        <h1 className="text-2xl font-bold text-gray-900">
          ตรวจสอบคะแนนและเกรด
        </h1>

        <TermSelect term={term} setTerm={setTerm} />
      </div>
    </section>
  );
}