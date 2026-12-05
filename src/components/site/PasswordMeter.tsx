import { passwordStrength } from "@/lib/password-strength";

const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-green-500"];

export function PasswordMeter({ value }: { value: string }) {
  if (!value) return null;
  const s = passwordStrength(value);
  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= s.score ? colors[s.score] : "bg-secondary"}`} />
        ))}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Strength: <b>{s.label}</b>{!s.ok && " — use 8+ characters with upper and lower case, a number or a symbol."}
      </p>
    </div>
  );
}
