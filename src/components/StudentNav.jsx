export default function StudentNav() {
  return (
    <nav className="flex flex-col gap-2 rounded-lg border bg-white p-2 sm:flex-row m-2">
      <button className="bg-  flex-1 rounded-md bg-gray-800 px-4 py-3 text-sm font-semibold text-white">
        📊 คะแนนและเกรด
      </button>

      <button className="flex-1 rounded-md px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
        👤 ประวัตินักศึกษา
      </button>
    </nav>
  );
}