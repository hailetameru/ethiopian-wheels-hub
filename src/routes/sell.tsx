import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/sell")({
  component: Sell,
  head: () => ({
    meta: [
      { title: "Sell Your Car — Abay Motors Ethiopia" },
      { name: "description", content: "Get a fair ETB offer for your car. Free valuation and fast paperwork in Addis Ababa." },
    ],
  }),
});

function Sell() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="container mx-auto px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Sell with confidence</p>
            <h1 className="text-4xl md:text-5xl font-bold mt-2">Get a fair offer for your car — in 24 hours.</h1>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Tell us about your vehicle and our team will review market data and inspect the car at our Bole Road showroom. No obligation, no hidden fees.
            </p>
            <ul className="mt-8 space-y-4">
              {["Free valuation by certified mechanics","Same-day cash or bank transfer in ETB","We handle libre transfer & paperwork"].map((t) => (
                <li key={t} className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-accent/20 text-accent grid place-items-center text-xs font-bold mt-0.5">✓</span>
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="card-surface rounded-2xl p-8 space-y-4"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-accent/20 text-accent grid place-items-center mx-auto text-2xl">✓</div>
                <h2 className="mt-4 text-2xl font-bold">Thank you!</h2>
                <p className="mt-2 text-sm text-muted-foreground">We'll call you within 24 hours with an estimate.</p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold">Tell us about your car</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Brand" placeholder="Toyota" />
                  <Field label="Model" placeholder="Corolla" />
                  <Field label="Year" placeholder="2019" type="number" />
                  <Field label="Mileage (km)" placeholder="62000" type="number" />
                </div>
                <Field label="Your name" placeholder="Abebe Bekele" />
                <Field label="Phone" placeholder="+251 9..." type="tel" />
                <Field label="Notes" placeholder="Condition, accident history…" textarea />
                <button className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-lg hover:opacity-90 transition glow-primary">
                  Request valuation
                </button>
              </>
            )}
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({ label, textarea, ...rest }: { label: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">{label}</span>
      {textarea ? (
        <textarea rows={3} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary" placeholder={rest.placeholder} />
      ) : (
        <input {...rest} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary" />
      )}
    </label>
  );
}
