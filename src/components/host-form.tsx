"use client";

import { useState } from "react";
import { copyFor } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function HostForm({ lang }: { lang: Lang }) {
  const c = copyFor(lang);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [bio, setBio] = useState("");
  const [link, setLink] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/host", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, bio, link }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: { message?: string } } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error?.message || c.form.submitError);
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setError(c.form.networkError);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-[8px] bg-pine-wash px-4 py-3.5 text-[14px] leading-[1.6] text-pine-deep">
        {c.host.done}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="host-name" className="field-label">
            {c.form.name}
          </label>
          <input
            id="host-name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.form.namePlaceholder}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="host-email" className="field-label">
            {c.form.email}
          </label>
          <input
            id="host-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={c.form.emailPlaceholder}
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="host-topic" className="field-label">
          {c.host.topic}
        </label>
        <input
          id="host-topic"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={c.host.topicPlaceholder}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="host-bio" className="field-label">
          {c.host.bio}
        </label>
        <textarea
          id="host-bio"
          required
          rows={4}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder={c.host.bioPlaceholder}
          className="field resize-y"
        />
      </div>
      <div>
        <label htmlFor="host-link" className="field-label">
          {c.form.link}
        </label>
        <input
          id="host-link"
          type="url"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder={c.form.linkPlaceholder}
          className="field"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={state === "busy"}>
        {state === "busy" ? c.form.working : c.host.submit}
      </button>
      {state === "error" && error ? (
        <p role="alert" className="text-[13px] leading-[1.6] text-ember">
          {error}
        </p>
      ) : null}
    </form>
  );
}
