import { passwordStrength } from "../validate";

const barColor: Record<number, string> = {
  1: "bg-red-500",
  2: "bg-yellow-400",
  3: "bg-green-500",
};
const barWidth: Record<number, string> = {
  1: "w-1/3",
  2: "w-2/3",
  3: "w-full",
};
const labelText: Record<number, string> = {
  1: "Weak",
  2: "Medium",
  3: "Strong",
};

export default function StrengthMeter({ password }: { password: string }) {
  const level = passwordStrength(password);
  if (level === 0) return null;

  return (
    <div>
      <div className="h-2 w-full rounded bg-gray-200">
        <div className={"h-2 rounded transition-all " + barColor[level] + " " + barWidth[level]} />
      </div>
      <p className="mt-1 text-xs text-gray-600">{labelText[level]}</p>
    </div>
  );
}