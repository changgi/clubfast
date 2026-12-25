"use client";

import { useState } from "react";
import { copyFor } from "@/lib/i18n";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Lang } from "@/lib/types";

export function LoginForm({ lang, errorCode }: { lang: Lang; errorCode?: string }) {
  const c = copyFor(lang);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [error, setError] = useState(errorCode ? c.login.errors[errorCode] ?? c.login.errorGeneric : "");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    setState("busy");
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(c.login.notConfigured);
      setState("error");
      return;
    }
    try {
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/me`,
          shouldCreateUser: true,
        },
      });
      if (signInError) {
        setError(c.login.errorGeneric);
        setState("error");
        return;
      }
      setState("sent");
    } catch {
      setError(c.login.errorGeneric);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className="rounded-[8px] bg-pine-wash px-4 py-3.5 text-[14px] leading-[1.6] text-pine-deep">
        {c.login.sent}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <div>
        <label htmlFor="login-email" className="field-label">
          {c.login.email}
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={c.login.emailPlaceholder}
          className="field"
        />
      </div>
      <button type="submit" className="btn-primary w-full" disabled={state === "busy"}>
        {state === "busy" ? c.form.working : c.login.button}
      </button>
      {state === "error" && error ? (
        <p role="alert" className="text-[13px] leading-[1.6] text-ember">
          {error}
        </p>
      ) : null}
    </form>
  );
}
