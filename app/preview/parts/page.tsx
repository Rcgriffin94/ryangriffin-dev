import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { SelectField, TextField } from "@/components/field";
import { Message } from "@/components/message";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "Basic parts" };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
      <h2 className="font-heading text-xl/[1.3] font-semibold">{title}</h2>
      {children}
    </section>
  );
}

const grid =
  "grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] items-start gap-x-6 gap-y-8";

const options = (
  <>
    <option>Choose one</option>
    <option>First option</option>
    <option>Second option</option>
  </>
);

/** Every shared part in one place. Only works on your computer. */
export default function PartsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <PageShell>
      <h1 className="mt-2 mb-12 font-heading text-4xl/[1.15] font-semibold">
        Basic parts
      </h1>
      <div className="flex flex-col gap-16">
        <Section title="Buttons">
          <div className="flex flex-col gap-6">
            {(["main", "second"] as const).map((variant) => (
              <div key={variant} className="flex flex-wrap gap-4">
                <Button variant={variant}>Save</Button>
                <Button variant={variant} loading>
                  Saving
                </Button>
                <Button variant={variant} disabled>
                  Turned off
                </Button>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Text fields">
          <div className={grid}>
            <TextField label="With a hint" hint="A short hint goes below." />
            <TextField label="Filled in" defaultValue="Something typed" />
            <TextField label="With an error" error="Please fill this in." />
            <TextField
              label="Turned off"
              defaultValue="Can’t be changed"
              disabled
            />
          </div>
        </Section>
        <Section title="Dropdowns">
          <div className={grid}>
            <SelectField label="Default">{options}</SelectField>
            <SelectField label="With an error" error="Please choose one.">
              {options}
            </SelectField>
            <SelectField label="Turned off" disabled>
              {options}
            </SelectField>
          </div>
        </Section>
        <Section title="Messages">
          <div className={grid}>
            <Message kind="loading" title="Loading">
              This should only take a moment.
            </Message>
            <Message kind="success" title="All done">
              Your changes are saved.
            </Message>
            <Message kind="error" title="That didn’t work">
              Check your internet connection, then try again.
            </Message>
          </div>
        </Section>
      </div>
    </PageShell>
  );
}
