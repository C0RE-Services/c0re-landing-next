"use client";

import { useRef, useState, type FormEvent } from "react";

const endpoint = "https://dezvkmaobiqqzgphpkof.supabase.co/functions/v1/request-strength-beta";

export default function BetaRequest() {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error" | "invalid">("idle");
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const data = new FormData(event.currentTarget);
    pending.current = true;
    setState("saving");
    try {
      const result = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company") }),
        credentials: "omit",
        signal: AbortSignal.timeout(12000),
      });
      setState(result.status === 204 ? "saved" : result.status === 400 ? "invalid" : "error");
    } catch {
      setState("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="mt-6">
      <div role="status">
        {state === "saved" && (
          <div className="rounded-2xl border border-success/30 bg-success/5 px-5 py-4">
            <p className="font-semibold text-success">Request received</p>
            <p className="mt-1 text-white/85">
              Thanks for signing up. We’ll email you if a spot opens up for you.
            </p>
          </div>
        )}
      </div>
      {state !== "saved" && (
        <form onSubmit={submit} method="post" aria-busy={state === "saving"}>
          <label className="block text-sm font-semibold" htmlFor="beta-email">Email address</label>
          <input hidden name="company" autoComplete="off" tabIndex={-1} aria-hidden="true" />
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-white/25 bg-canvas px-4 text-base text-white placeholder:text-muted"
              id="beta-email" type="email" name="email" required maxLength={254}
              autoComplete="email" autoCapitalize="none" spellCheck={false}
              placeholder="you@example.com" readOnly={state === "saving"}
              aria-invalid={state === "invalid"} aria-describedby="beta-note beta-error"
              onChange={() => { if (state === "invalid" || state === "error") setState("idle"); }}
            />
            <button type="submit" className="btn btn-primary cursor-pointer disabled:cursor-wait disabled:opacity-70" disabled={state === "saving"}>
              {state === "saving" ? "Sending…" : "Request beta access"}
            </button>
          </div>
          <div role="alert" id="beta-error" className="text-sm text-accent">
            {state === "invalid" && <p className="mt-3">Check your email address and try again.</p>}
            {state === "error" && <p className="mt-3">We couldn’t save your request. Try again or email <a className="underline" href="mailto:support@c0re.com">support@c0re.com</a>.</p>}
          </div>
          <p id="beta-note" className="mt-3 text-sm leading-6 text-white/70">
            We’ll only use your email for the c0re strength beta.{" "}
            <a className="underline underline-offset-4" href="/strength/privacy#testflight">Privacy policy</a>
          </p>
        </form>
      )}
    </div>
  );
}
