"use client";

import { useState } from "react";
import { isAllowedCheckoutUrl } from "@/lib/checkout-url";
import { copyFor } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function EventTicketForm({ slug, lang, priceLabel }: { slug: string; lang: Lang; priceLabel: string }) {
  const c = copyFor(lang);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "pending" | "paying" | "error">("idle");
  const [error, setError] = useState("");

  async function onReserve(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/event-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, email }),
      });
      const data = (await res.json().catch(() => null)) as { id?: string; error?: { message?: string } } | null;
      if (!res.ok || !data?.id) {
        setError(data?.error?.message || c.form.submitError);
        setState("error");
        return;
      }
      setOrderId(data.id);
      setState("pending");
    } catch {
      setError(c.form.networkError);
      setState("error");
    }
  }

  async function onPay() {
    if (!orderId || state === "paying") return;
    setState("paying");
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "oneday", orderId }),
      });
      const data = (await res.json().catch(() => null)) as { url?: string; error?: { message?: string } } | null;
      if (res.ok && data?.url) {
        if (!isAllowedCheckoutUrl(data.url)) {
          setError(c.form.payNotConfigured);
          setState("error");
          return;
        }
        window.location.href = data.url;  // nextsast:ignore KR-GOV-KISA-5-02-OPEN-REDIRECT — isAllowedCheckoutUrl 로 https·polar.sh 호스트를 확인한 주소만 이동
        return;
      }
      setError(data?.error?.message || c.form.payNotConfigured);
      setState("error");
    } catch {
      setError(c.form.networkError);
      setState("error");
    }
  }

  if (orderId) {
    return (
      <div className="flex flex-col gap-3">
        <p role="status" className="rounded-[8px] bg-pine-wash px-3.5 py-3 text-[13px] leading-[1.6] text-pine-deep">
          {c.form.ticketDone}
        </p>
        <button type="button" onClick={onPay} className="btn-primary w-full" disabled={state === "paying"}>
          {state === "paying" ? c.form.working : c.form.payButton}
        </button>
        <p className="text-[12px] leading-[1.6] text-ink-mute">{c.form.payNote(priceLabel)}</p>
        {state === "error" && error ? (
          <p role="alert" className="text-[13px] leading-[1.6] text-ember">
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onReserve} className="flex flex-col gap-3">
      <div>
        <label htmlFor={`ticket-name-${slug}`} className="field-label">
          {c.form.name}
        </label>
        <input
          id={`ticket-name-${slug}`}
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={c.form.namePlaceholder}
          className="field"
        />
      </div>
      <div>
        <label htmlFor={`ticket-email-${slug}`} className="field-label">
          {c.form.email}
        </label>
        <input
          id={`ticket-email-${slug}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={c.form.emailPlaceholder}
          className="field"
        />
      </div>
      <button type="submit" className="btn-primary w-full" disabled={state === "busy"}>
        {state === "busy" ? c.form.working : c.form.ticketButton}
      </button>
      {state === "error" && error ? (
        <p role="alert" className="text-[13px] leading-[1.6] text-ember">
          {error}
        </p>
      ) : null}
    </form>
  );
}
