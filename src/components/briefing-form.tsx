import { useState } from "react";
import { roles } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { FALLBACK_FAILURE_MESSAGE, briefingMailto } from "@/lib/briefing-fallback";

const TRACKS = [
  {
    id: "banks",
    label: "Banks & Central Banks",
    sub: "Control plane walkthrough, sidecar coexistence and licensing brief",
    defaultRole: "Chief Information Officer",
    placeholder: "Core modernisation, multi entity books, correspondent product, sidecar deployment",
  },
  {
    id: "regulators",
    label: "Regulators & Supervisors",
    sub: "Examiner view, real time BLAKE3 replay and auditability briefing",
    defaultRole: "Central bank / supervisory",
    placeholder: "Supervisory sandbox review, deterministic ledger replay, audit trail examination",
  },
  {
    id: "ciso",
    label: "CISO & Risk",
    sub: "Quantum resistant BLAKE3 architecture, zero RSA stack and advisory AI bounds",
    defaultRole: "Chief Information Security Officer",
    placeholder: "BLAKE3 hash chain verification, zero RSA posture, advisory AI security boundary",
  },
  {
    id: "investors",
    label: "Institutional & Seed Investors",
    sub: "Seed briefing, architectural review and commercial operating model",
    defaultRole: "Institutional / Seed investor",
    placeholder: "Seed round briefing, 2027 production roadmap, institutional licensing economics",
  },
] as const;

type Fields = {
  name: string;
  institution: string;
  role: string;
  email: string;
  corridor: string;
  brief: string;
};

const initial: Fields = {
  name: "",
  institution: "",
  role: roles[0],
  email: "",
  corridor: "",
  brief: "",
};

export function BriefingForm() {
  const [trackId, setTrackId] = useState<(typeof TRACKS)[number]["id"]>("banks");
  const [fields, setFields] = useState<Fields>(initial);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const activeTrack = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];

  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const selectTrack = (id: (typeof TRACKS)[number]["id"]) => {
    setTrackId(id);
    const found = TRACKS.find((t) => t.id === id);
    if (found) {
      update("role", found.defaultRole);
    }
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    if (honeypot.trim()) {
      setSent(true);
      return;
    }

    if (!fields.name.trim() || !fields.institution.trim() || !fields.email.trim()) {
      setError("Please fill in your name, institution, and work email.");
      return;
    }

    setSending(true);
    const taggedBrief = `[Track: ${activeTrack.label}] ${fields.brief.trim() || activeTrack.sub}`;

    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, brief: taggedBrief }),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => null)) as { reference?: string } | null;
        if (data?.reference && /^CC-(?:[0-9]{8}-[A-Z0-9]{4}|[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8})$/.test(data.reference)) {
          setReference(data.reference);
        }
        setSent(true);
        return;
      }
      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error || "Please check your details and try again.");
        return;
      }
      setError(FALLBACK_FAILURE_MESSAGE);
    } catch {
      setError(FALLBACK_FAILURE_MESSAGE);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-line bg-paper-2 p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
          Request received · {activeTrack.label}
        </p>
        <h3 className="mt-3 font-display text-2xl font-normal">
          Delivered to a principal.
        </h3>
        <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-muted">
          Thank you, {fields.name}. A principal will reply directly to {fields.email} with
          proposed times for your private walkthrough.
        </p>
        {reference ? (
          <p className="mt-3 font-mono text-sm text-ink">Reference: {reference}</p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative" noValidate>
      {/* Self-selecting audience track pills */}
      <div className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
          Select briefing track
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {TRACKS.map((track) => {
            const on = track.id === trackId;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(track.id)}
                aria-pressed={on}
                className={cn(
                  "border p-4 text-left transition-colors",
                  on
                    ? "border-night bg-night text-night-fg"
                    : "border-line bg-paper text-ink hover:border-ink-soft hover:bg-paper-2/60",
                )}
              >
                <p className="font-display text-lg leading-snug">{track.label}</p>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed",
                    on ? "text-night-muted" : "text-muted",
                  )}
                >
                  {track.sub}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <Input
            id="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </Field>
        <Field label="Institution or fund" htmlFor="institution">
          <Input
            id="institution"
            autoComplete="organization"
            value={fields.institution}
            onChange={(e) => update("institution", e.target.value)}
            required
          />
        </Field>
        <Field label="Role" htmlFor="role">
          <select
            id="role"
            value={fields.role}
            onChange={(e) => update("role", e.target.value)}
            className="flex h-11 w-full border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Work email" htmlFor="email">
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Markets or jurisdictions of interest" htmlFor="corridor">
            <Input
              id="corridor"
              placeholder="UK, SEPA, USD correspondent, Singapore FAST"
              value={fields.corridor}
              onChange={(e) => update("corridor", e.target.value)}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="What you wish to examine" htmlFor="brief">
            <Textarea
              id="brief"
              placeholder={activeTrack.placeholder}
              value={fields.brief}
              onChange={(e) => update("brief", e.target.value)}
            />
          </Field>
        </div>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-signal" role="alert" aria-live="assertive">
          {error}{" "}
          {error === FALLBACK_FAILURE_MESSAGE ? (
            <a
              className="underline underline-offset-4"
              href={briefingMailto({
                name: fields.name,
                institution: fields.institution,
                role: fields.role,
                email: fields.email,
                corridor: fields.corridor,
                brief: fields.brief,
              })}
            >
              Email mfolson@cushpayments.com
            </a>
          ) : null}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Not a waitlist. A principal replies directly.
        </p>
        <Button type="submit" size="lg" disabled={sending} aria-busy={sending}>
          {sending ? "Sending" : "Book a principal briefing"}
        </Button>
      </div>

      {/* Honeypot for bots. Hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor} className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {label}
      </Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
