import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CarCard } from "@/components/CarCard";
import { useSuspenseQuery } from "@tanstack/react-query";
import { carsOptions } from "@/lib/shop-queries";
import { LoadError, Missing } from "@/components/ShopUI";
import heroImg from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  loader: ({context}) => context.queryClient.ensureQueryData(carsOptions()),
  errorComponent: LoadError,
  notFoundComponent: Missing,
  component: Index,
  head: () => ({
    meta: [
      { title: "Abay Motors — Premium Cars in Addis Ababa, Ethiopia" },
      { name: "description", content: "Discover quality new and pre-owned cars in Ethiopia. SUVs, sedans and 4x4s with transparent ETB pricing from Abay Motors, Addis Ababa." },
      { property: "og:title", content: "Abay Motors — Premium Cars in Ethiopia" },
      { property: "og:description", content: "Quality vehicles for Ethiopian roads. Browse SUVs, sedans, and 4x4s." },
    ],
  }),
});

function Index() {
  const {data} = useSuspenseQuery(carsOptions());
  const featured = data.cars.slice(0, 3);
  const stats = [
    { v: "500+", l: "Cars sold" },
    { v: "50+", l: "Brands" },
    { v: "12 yr", l: "In Ethiopia" },
    { v: "98%", l: "Happy buyers" },
  ];
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img src={heroImg} alt="" fetchPriority="high" width={1600} height={900} className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          </div>
          <div className="container mx-auto px-6 lg:px-10 pt-20 pb-32 lg:pt-28 lg:pb-40">
            <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-card/60 backdrop-blur">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Now serving all of Ethiopia 🇪🇹
            </span>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl">
              Drive your <span className="text-gradient-gold">dream car</span> across Addis & beyond.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Hand-picked SUVs, sedans, and 4x4s built for Ethiopian roads.
              Transparent pricing in ETB, verified ownership, easy financing.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link to="/inventory" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3.5 rounded-lg hover:opacity-90 transition glow-primary">
                Browse Inventory →
              </Link>
              <Link to="/sell" className="inline-flex items-center gap-2 bg-card border border-border font-semibold px-6 py-3.5 rounded-lg hover:bg-secondary transition">
                Sell your car
              </Link>
            </div>
            <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
              {stats.map((s) => (
                <div key={s.l}>
                  <dt className="text-3xl font-bold font-mono text-gradient-gold">{s.v}</dt>
                  <dd className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FEATURED */}
        <section className="container mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">This week</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured vehicles</h2>
            </div>
            <Link to="/inventory" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
              See all inventory →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        </section>

        {/* WHY US */}
        <section className="container mx-auto px-6 lg:px-10 py-20">
          <div className="card-surface rounded-3xl p-10 md:p-16 grid md:grid-cols-3 gap-10">
            {[
              { t: "Verified ownership", d: "Every car comes with clean libre, full inspection report and accident history." },
              { t: "Fair ETB pricing", d: "Market-checked prices. No hidden fees, no last-minute surprises." },
              { t: "After-sale support", d: "1-year service plan, genuine spare parts and trusted local mechanics." },
            ].map((f, i) => (
              <div key={f.t}>
                <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary grid place-items-center font-mono font-bold">0{i+1}</div>
                <h3 className="mt-5 text-xl font-bold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 lg:px-10 py-20">
          <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 bg-gradient-to-br from-primary to-primary/60 text-primary-foreground">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to find your next car?</h2>
              <p className="mt-3 opacity-90">Visit our showroom on Bole Road or browse online — we'll handle the paperwork.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/inventory" className="bg-background text-foreground font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition">
                  Explore cars
                </Link>
                <Link to="/contact" className="border border-primary-foreground/40 font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/10 transition">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
