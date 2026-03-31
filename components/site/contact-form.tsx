"use client";

import { useMemo, useState } from "react";
import { siteContent } from "@/content/site-content";
import { MagneticButton } from "./magnetic-button";
import { PremiumCapsuleButton } from "./premium-capsule-button";

type FormState = {
  name: string;
  company: string;
  problem: string;
  budget: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  problem: "",
  budget: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);

  const canSubmit = form.name.trim() !== "" && form.problem.trim() !== "";

  const message = useMemo(
    () =>
      [
        "New portfolio inquiry",
        `Name: ${form.name || "-"}`,
        `Company: ${form.company || "-"}`,
        `Problem to solve: ${form.problem || "-"}`,
        `Budget range: ${form.budget || "-"}`,
      ].join("\n"),
    [form],
  );

  const whatsappHref = `${siteContent.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || "Website visitor"}`,
  )}&body=${encodeURIComponent(message)}`;

  const updateField =
    (field: keyof FormState) =>
    (
      event:
        | React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLTextAreaElement>
        | React.ChangeEvent<HTMLSelectElement>,
    ) => {
      setForm((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  return (
    <div className="rounded-[1.8rem] border border-accent/12 bg-black/52 p-6 sm:p-7">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-strong">
          {siteContent.contact.form.title}
        </p>
        <p className="text-sm leading-7 text-muted">
          {siteContent.contact.form.description}
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        <label className="grid gap-2">
          <span className="text-xs uppercase tracking-[0.24em] text-muted">
            Name
          </span>
          <input
            value={form.name}
            onChange={updateField("name")}
            className="rounded-[1rem] border border-accent/12 bg-black/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent/36"
            placeholder="Your name"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-xs uppercase tracking-[0.24em] text-muted">
            Company
          </span>
          <input
            value={form.company}
            onChange={updateField("company")}
            className="rounded-[1rem] border border-accent/12 bg-black/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent/36"
            placeholder="Company or brand"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-xs uppercase tracking-[0.24em] text-muted">
            Problem to solve
          </span>
          <textarea
            value={form.problem}
            onChange={updateField("problem")}
            rows={4}
            className="rounded-[1rem] border border-accent/12 bg-black/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent/36"
            placeholder="What is slowing the business down right now?"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-xs uppercase tracking-[0.24em] text-muted">
            Budget range
          </span>
          <select
            value={form.budget}
            onChange={updateField("budget")}
            className="rounded-[1rem] border border-accent/12 bg-black/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent/36"
          >
            <option value="">Select budget</option>
            {siteContent.contact.form.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <MagneticButton className="w-full sm:w-auto">
          <PremiumCapsuleButton
            className={!canSubmit ? "pointer-events-none opacity-55" : ""}
            href={canSubmit ? whatsappHref : "#contact"}
            icon="arrow"
            variant="gold"
          >
            {siteContent.contact.form.whatsappCtaLabel}
          </PremiumCapsuleButton>
        </MagneticButton>
        <MagneticButton className="w-full sm:w-auto">
          <PremiumCapsuleButton href={emailHref} icon="mail" variant="white">
            {siteContent.contact.form.emailCtaLabel}
          </PremiumCapsuleButton>
        </MagneticButton>
      </div>
    </div>
  );
}
