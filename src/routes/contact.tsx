import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Abay Motors Ethiopia" },
      { name: "description", content: "Visit our Addis Ababa showroom or get in touch with the Abay Motors team." },
    ],
  }),
});

function Contact() {
  const items = [
    { label: "Showroom", value: "Bole Road, Addis Ababa, Ethiopia" },
    { label: "Phone", value: "+251 911 234 567" },
    { label: "Email", value: "info@abaymotors.et" },
    { label: "Hours", value: "Mon – Sat · 8:30 AM – 7:00 PM" },
  ];
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="container mx-auto px-6 lg:px-10 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Get in touch</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 max-w-2xl">We'd love to help you find the perfect car.</h1>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div className="card-surface rounded-2xl p-8 space-y-5">
            {items.map((it) => (
              <div key={it.label} className="border-b border-border last:border-0 pb-5 last:pb-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{it.label}</p>
                <p className="mt-1 text-lg font-medium">{it.value}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="card-surface rounded-2xl p-8 space-y-4"
          >
            <h2 className="text-xl font-bold">Send a message</h2>
            <input placeholder="Your name" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <input placeholder="Email or phone" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <textarea rows={5} placeholder="How can we help?" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <button className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-lg hover:opacity-90 transition glow-primary">
              Send message
            </button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
