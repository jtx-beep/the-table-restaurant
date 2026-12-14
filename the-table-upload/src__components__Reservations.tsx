"use client";

import { CalendarCheck, MessageCircle, PencilLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { Heading } from "./ui";

type Values = { name: string; phone: string; email: string; guests: string; date: string; time: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", guests: "2", date: "", time: "", message: "" };
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function readableDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export function Reservations() {
  const { reservations, contact } = siteConfig;
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Values | null>(null);
  const [today, setToday] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => setToday(toISODate(new Date())), []);
  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Enter your name.";
    if (v.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number we can call or text.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
    if (!v.date) e.date = "Choose a date.";
    else if (today && v.date < today) e.date = "Choose today or a later date.";
    else {
      const [y, m, d] = v.date.split("-").map(Number);
      const day = new Date(y, m - 1, d).getDay();
      if (reservations.closedWeekdays.includes(day)) e.date = `We’re closed on ${weekdays[day]}s. Choose another day.`;
    }
    if (!v.time) e.time = "Choose a time.";
    return e;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSent(values);
  };

  // Back to the form with the details still filled in.
  const reset = () => setSent(null);

  const field = (key: keyof Values) => ({
    id: `res-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `res-${key}-error` : undefined,
  });

  const errorText = (key: keyof Values) =>
    errors[key] && (
      <p id={`res-${key}-error`} className="mt-1.5 text-sm text-[#b3261e]">
        {errors[key]}
      </p>
    );

  const label = "mb-1.5 block text-sm font-medium";

  const whatsappText = sent
    ? `Hello ${siteConfig.restaurant.name}, I'd like to request a table.\nName: ${sent.name}\nGuests: ${sent.guests}\nDate: ${readableDate(sent.date)}\nTime: ${sent.time}\nPhone: ${sent.phone}${sent.message ? `\nNote: ${sent.message}` : ""}`
    : "";

  return (
    <section id="reservations" className="section-space border-t border-ink/10">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Heading lines={reservations.heading} />
          <p data-reveal className="mt-6 max-w-sm text-lg text-ink/80">
            {reservations.intro}
          </p>
          <div data-reveal className="mt-8 max-w-sm space-y-2 text-ink/70">
            <p>
              More than {reservations.maxGuests} guests? Call us on{" "}
              <a href={`tel:${contact.phoneLink}`} className="font-medium text-clay underline-offset-4 hover:underline">
                {contact.phoneDisplay}
              </a>{" "}
              and we’ll set up the long table.
            </p>
          </div>
        </div>

        <div data-reveal className="rounded-[1.75rem] bg-bone p-6 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.35)] sm:p-10">
          {sent ? (
            <div ref={done} tabIndex={-1} className="pop-in outline-none" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-clay/10 text-clay">
                <CalendarCheck className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-3xl">{reservations.confirmation.heading}</h3>
              <p className="mt-3 text-ink/75">{reservations.confirmation.text}</p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-ink/10 p-5 text-sm sm:grid-cols-4">
                {[
                  ["Name", sent.name],
                  ["Guests", sent.guests],
                  ["Date", readableDate(sent.date)],
                  ["Time", sent.time],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-ink/55">{k}</dt>
                    <dd className="mt-0.5 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(whatsappText)} target="_blank" rel="noreferrer" className="btn btn-clay">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Send request on WhatsApp
                </a>
                <button type="button" onClick={reset} className="btn btn-outline">
                  <PencilLine className="size-4" aria-hidden="true" />
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form ref={form} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="res-name" className={label}>
                  Name
                </label>
                <input {...field("name")} className="field" autoComplete="name" placeholder="Your full name" />
                {errorText("name")}
              </div>
              <div>
                <label htmlFor="res-phone" className={label}>
                  Phone
                </label>
                <input {...field("phone")} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+234 …" />
                {errorText("phone")}
              </div>
              <div>
                <label htmlFor="res-email" className={label}>
                  Email
                </label>
                <input {...field("email")} className="field" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" />
                {errorText("email")}
              </div>
              <div>
                <label htmlFor="res-date" className={label}>
                  Date
                </label>
                <input {...field("date")} className="field" type="date" min={today || undefined} />
                {errorText("date")}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-time" className={label}>
                    Time
                  </label>
                  <select {...field("time")} className="field">
                    <option value="">Choose</option>
                    {reservations.timeSlots.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  {errorText("time")}
                </div>
                <div>
                  <label htmlFor="res-guests" className={label}>
                    Guests
                  </label>
                  <select {...field("guests")} className="field">
                    {Array.from({ length: reservations.maxGuests }, (_, i) => (
                      <option key={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="res-message" className={label}>
                  Message <span className="font-normal text-ink/55">(optional)</span>
                </label>
                <textarea {...field("message")} className="field min-h-28 resize-y" rows={3} placeholder="Birthday, allergies, a high chair…" />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/60">Next, you’ll send this to us on WhatsApp.</p>
                <button type="submit" className="btn btn-clay">
                  Request a table
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
