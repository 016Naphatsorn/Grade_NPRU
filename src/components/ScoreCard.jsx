export default function ScoreCard({ score, grade }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-3xl font-bold">{score}</span>
        <span className="ml-1 text-sm text-gray-500">/ 100</span>
      </div>

      <span className="rounded-md border bg-gray-100 px-3 py-1 text-sm font-bold">
        เกรด {grade}
      </span>
    </div>
  );
}