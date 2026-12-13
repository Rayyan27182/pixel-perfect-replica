import { Check, X } from "lucide-react";
import { passwordStrength } from "@/lib/password-strength";

const colours = ["bg-destructive", "bg-destructive/70", "bg-primary/50", "bg-primary/75", "bg-success"];

export function PasswordMeter({ value }: { value: string }) {
  if (!value) return null;
  const strength = passwordStrength(value);
  return (
    <div className="mt-3 rounded-lg border bg-secondary/30 p-3" aria-live="polite">
      <div className="flex gap-1" aria-label={`Password strength: ${strength.label}`}>
        {[0, 1, 2, 3, 4].map((index) => (
          <div
            key={index}
            className={`h-1.5 flex-1 rounded-full ${index <= strength.score ? colours[strength.score] : "bg-secondary"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Strength: <b className="text-foreground">{strength.label}</b>
      </p>
      <ul className="mt-2 space-y-1 text-xs">
        {strength.unmet.length === 0 ? (
          <li className="flex items-center gap-1.5 text-success"><Check className="h-3.5 w-3.5" /> All password requirements met.</li>
        ) : (
          strength.unmet.map((requirement) => (
            <li key={requirement.id} className="flex items-center gap-1.5 text-muted-foreground">
              <X className="h-3.5 w-3.5 text-destructive" /> {requirement.label}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
