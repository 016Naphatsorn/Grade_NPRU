export default function GradeSummary({ gpa, subjects, credits }) {
  const items = [
    { label: "GPA", value: gpa },
    { label: "วิชา", value: subjects },
    { label: "หน่วยกิต", value: credits },
  ];

  return (
    <div className="grid grid-cols-3 divide-x rounded-lg bg-gray-50 py-4">
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <p className="text-xs text-gray-500">{item.label}</p>
          <p className="text-2xl font-bold text-gray-900">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}