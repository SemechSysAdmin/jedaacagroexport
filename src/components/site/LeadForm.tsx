import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export interface LeadField {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  full?: boolean;
}

interface LeadFormProps {
  fields: LeadField[];
  submitLabel?: string;
  successMessage?: string;
}

export function LeadForm({
  fields,
  submitLabel = "Submit",
  successMessage = "Thank you! Our team will reach out to you shortly.",
}: LeadFormProps) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSubmitting(false);
      toast.success(successMessage);
      form.reset();
    }, 700);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `lead-${field.name}`;
        return (
          <div
            key={field.name}
            className={field.full || field.type === "textarea" ? "sm:col-span-2" : ""}
          >
            <Label htmlFor={id} className="mb-1.5 block text-sm font-medium">
              {field.label}
              {field.required && <span className="text-destructive"> *</span>}
            </Label>
            {field.type === "textarea" ? (
              <Textarea
                id={id}
                name={field.name}
                placeholder={field.placeholder}
                required={field.required}
                rows={4}
              />
            ) : field.type === "select" ? (
              <select
                id={id}
                name={field.name}
                required={field.required}
                defaultValue=""
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="" disabled>
                  {field.placeholder ?? "Select an option"}
                </option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                id={id}
                name={field.name}
                type={field.type ?? "text"}
                placeholder={field.placeholder}
                required={field.required}
              />
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <Button
          type="submit"
          variant="cta"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Submitting…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
