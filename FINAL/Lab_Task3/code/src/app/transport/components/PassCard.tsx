import { FEE_PER_MONTH } from "../validate";

export type Pass = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: string;
};

type Props = { pass: Pass; onReset: () => void };

export default function PassCard({ pass, onReset }: Props) {
  const total = FEE_PER_MONTH * Number(pass.months);

  return (
    <div className="rounded-2xl border-2 border-green-500 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-bold text-green-700">Transport Pass Confirmed ✔</h2>
      <dl className="space-y-2 text-sm text-gray-800">
        <div className="flex justify-between"><dt className="font-medium">Name</dt><dd>{pass.fullName}</dd></div>
        <div className="flex justify-between"><dt className="font-medium">Student ID</dt><dd>{pass.studentId}</dd></div>
        <div className="flex justify-between"><dt className="font-medium">Route</dt><dd>{pass.route}</dd></div>
        <div className="flex justify-between"><dt className="font-medium">Pickup slot</dt><dd>{pass.slot}</dd></div>
        <div className="flex justify-between"><dt className="font-medium">Months</dt><dd>{pass.months}</dd></div>
        <div className="flex justify-between border-t pt-2 text-base font-bold">
          <dt>Total fee</dt><dd>{total} Tk</dd>
        </div>
      </dl>
      <button
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}