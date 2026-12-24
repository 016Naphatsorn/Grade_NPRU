export default function TermSelect({ term, setTerm }) {
  const terms = ["1/2569", "2/2568", "1/2568", "2/2567"];

  return (
    <div className="m-2 ">
      <label className="mb-2 block text-xs font-medium text-gray-600">
        ภาคเรียน
      </label>

      <select
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
      >
        {terms.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}