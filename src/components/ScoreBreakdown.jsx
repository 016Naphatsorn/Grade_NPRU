import ScoreRow from "./ScoreRow";

export default function ScoreBreakdown({ details }) {
  return (
    <div className="mt-3 space-y-3 border-t pt-3">
      {details.map((item, index) => (
        <ScoreRow key={index} {...item} />
      ))}
    </div>
  );
}