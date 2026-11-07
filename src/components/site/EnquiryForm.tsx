import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "number" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export function EnquiryForm({ fields, submitLabel, success }: { fields: Field[]; submitLabel: string; success: string }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success(success);
    e.currentTarget.reset();
  };
  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border bg-card p-6 md:grid-cols-2 md:p-8">
      {fields.map((f) => (
        <div key={f.name} className={f.type === "textarea" ? "md:col-span-2" : ""}>
          <Label htmlFor={f.name}>{f.label}{f.required && " *"}</Label>
          <div className="mt-2">
            {f.type === "textarea" ? (
              <Textarea id={f.name} name={f.name} required={f.required} placeholder={f.placeholder} rows={4} />
            ) : f.type === "select" ? (
              <select id={f.name} name={f.name} required={f.required} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Select…</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <Input id={f.name} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} />
            )}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-4 md:col-span-2">
        <Button type="submit" size="lg">{submitLabel}</Button>
        {sent && <p className="text-sm text-success">Received — a team member will be in touch personally.</p>}
      </div>
    </form>
  );
}
