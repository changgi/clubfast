"use client";

import { useState } from "react";
import { copyFor } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function PreorderForm({
  slug,
  lang,
  initialCount,
  target,
}: {
  slug: string;
  lang: Lang;
  initialCount: number;
  target: number;
}) {
  const c = copyFor(lang);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [count, setCount] = useState(initialCount);
  const [confirmed, setConfirmed] = useState(initialCount >= target);
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, email }),
      });
      const data = (await res.json().catch(() => null)) as
        | { count?: number; confirmed?: boolean; error?: { message?: string } }
        | null;
      if (!res.ok || typeof data?.count !== "number") {
        setError(data?.error?.message || c.form.submitError);
        setState("error");
        return;
      }
      setCount(data.count);
      setConfirmed(Boolean(data.confirmed));
      setState("done");
    } catch {
      setError(c.form.networkError);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-[8px] bg-pine-wash px-3.5 py-3 text-[13px] leading-[1.6] text-pine-deep">
        {confirmed ? c.form.preorderConfirmed : c.form.preorderDone(count)}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2" noValidate={false}>
      <label htmlFor={`preorder-${slug}`} className="sr-only">
        {c.form.email}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={`preorder-${slug}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={c.form.emailPlaceholder}
          className="field flex-1"
        />
        <button type="submit" className="btn-primary shrink-0" disabled={state === "busy"}>
          {state === "busy" ? c.form.working : c.form.preorderButton}
        </button>
      </div>
      {state === "error" ? (
        <p role="alert" className="text-[13px] text-ember">
          {error}
        </p>
      ) : null}
    </form>
  );
}
