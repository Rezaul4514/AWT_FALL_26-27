type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const percent = Math.min((booked / seats) * 100, 100);
  const fillColor = booked >= seats ? "bg-red-500" : "bg-blue-500";

  return (
    <div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div className={`h-full rounded-full ${fillColor}`} style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {booked} / {seats} seats booked
      </p>
    </div>
  );
}
