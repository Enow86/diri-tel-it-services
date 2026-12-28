"use client";

import Link from "next/link";
import Script from "next/script";
import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry } from "@/app/actions";
import { dictionaries, type Locale } from "@/content/ui";
import { divisions } from "@/content/services";
import { initialState, limits } from "@/lib/enquiry";

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function EnquiryForm({ locale, kind, service = "" }: { locale: Locale; kind: "contact" | "quote"; service?: string }) {
  const t = dictionaries[locale];
  const f = t.form;
  const [state, action, pending] = useActionState(sendEnquiry, initialState);
  const result = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "idle") return;
    result.current?.focus();
    // A Turnstile token works once, so ask for a new one after each attempt.
    (window as unknown as { turnstile?: { reset(): void } }).turnstile?.reset();
  }, [state]);

  const field = (name: keyof typeof f & string, opts: { type?: string; required?: boolean; auto?: string } = {}) => {
    const error = state.errors[name];
    return (
      <label className="field">
        <span>{f[name] as string}{!opts.required && <em> ({f.optional})</em>}</span>
        <input name={name} type={opts.type ?? "text"} required={opts.required} autoComplete={opts.auto} maxLength={limits[name]}
          defaultValue={state.values[name]} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} />
        {error && <span id={`${name}-error`} className="error">{f.errors[error]}</span>}
      </label>
    );
  };

  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="kind" value={kind} />
      {state.status !== "idle" && (
        <p ref={result} tabIndex={-1} role={state.status === "success" ? "status" : "alert"}
          className={`border-2 p-4 font-semibold ${state.status === "success" ? "border-green-700 text-green-800" : "border-red-700 text-red-800"}`}>
          {f[state.status]}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", { required: true, auto: "name" })}
        {field("company", { auto: "organization" })}
        {field("email", { type: "email", required: true, auto: "email" })}
        {field("phone", { type: "tel", auto: "tel" })}
      </div>
      {kind === "quote" && (
        <>
          <label className="field">
            <span>{f.service}</span>
            <select name="service" defaultValue={state.values.service || service} key={state.values.service || service}>
              <option value="">{f.other}</option>
              {divisions.map((d) => (
                <optgroup key={d.slug} label={d[locale].title}>
                  {d.items.map((i) => <option key={i[0]} value={i[1]}>{locale === "fr" ? i[3] : i[1]}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="grid gap-5 sm:grid-cols-2">{field("location")}{field("timeline")}</div>
        </>
      )}
      <label className="field">
        <span>{kind === "quote" ? f.details : f.message}</span>
        <textarea name="message" rows={6} required minLength={10} maxLength={limits.message} defaultValue={state.values.message}
          aria-invalid={!!state.errors.message} aria-describedby={state.errors.message ? "message-error" : undefined} />
        {state.errors.message && <span id="message-error" className="error">{f.errors[state.errors.message]}</span>}
      </label>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" value="yes" required defaultChecked={state.values.consent === "yes"} className="mt-1 size-5 shrink-0" />
        <span>{f.consent} <Link className="link" href={`/${locale}/privacy`}>{t.common.privacy.toLowerCase()}</Link>.</span>
      </label>
      {state.errors.consent && <span className="error">{f.errors.consent}</span>}
      {turnstileKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" />
          <div className="cf-turnstile" data-sitekey={turnstileKey} data-language={locale} />
        </>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary justify-self-start disabled:opacity-60">
        {pending ? f.sending : kind === "quote" ? f.sendQuote : f.send}
      </button>
    </form>
  );
}
