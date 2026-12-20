

const StudentNav = () => {
  return (
    <nav aria-label="คะแนนนักศึกษา" className="mb-4 flex flex-wrap items-center justify-center gap-2 md:flex-nowrap">
      
      <span className="text-lg font-semibold text-gray-900 dark:text-white">
        NPRU Student Grade
      </span>
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={() => console.log("Logging out...")}>
        ออกจากระบบ
      </button>
    </nav>
  );
}

export default StudentNav;
