import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sun,
  BrainCircuit,
  ShoppingBasket,
  ShieldCheck,
  Smartphone,
  Satellite,
  CreditCard,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCounter } from "@/components/site/StatCounter";
import { CtaBand } from "@/components/site/CtaBand";
import heroImg from "@/assets/hero-farm-solar.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/")({
  component: Index,
});

const valueProps = [
  {
    icon: BrainCircuit,
    title: "Climate-Smart Advisory",
    text: "AI and satellite-powered guidance on weather, pests, soil health, and best planting practices in your language.",
  },
  {
    icon: Sun,
    title: "Solar-Powered Solutions",
    text: "Affordable solar irrigation, drying, and cold storage via flexible pay-as-you-go financing.",
  },
  {
    icon: ShoppingBasket,
    title: "Digital Marketplace",
    text: "Sell directly to verified buyers and cut out middlemen with transparent, fair market prices.",
  },
  {
    icon: ShieldCheck,
    title: "Traceable & Premium Markets",
    text: "Blockchain traceability unlocks organic, low-carbon, and export-grade premium buyers.",
  },
];

const steps = [
  {
    icon: Smartphone,
    title: "Register & Map Your Farm",
    text: "Sign up and map your land with the app and satellite data.",
  },
  {
    icon: Satellite,
    title: "Get AI Climate-Smart Advice",
    text: "Receive tailored guidance for your crops and region.",
  },
  {
    icon: Sun,
    title: "Access Solar Equipment",
    text: "Power irrigation and processing with PAYG solar.",
  },
  {
    icon: ShoppingBasket,
    title: "Sell on the Marketplace",
    text: "List traceable produce and reach premium buyers.",
  },
];

const partners = ["DBN", "EIB Green", "SolarMax NG", "AgriCoop Union", "GreenGrid", "FarmCredit"];

function Index() {
  return (
    <>
      <Helmet>
        <title>Jedaac Empower Your Farm. Grow Sustainably. Connect Digitally.</title>
        <meta
          name="description"
          content="Jedaac helps Nigerian farmers and agri-MSMEs boost yields, access solar energy, and sell traceable produce through one powerful digital platform."
        />
        <meta property="og:title" content="Jedaac Empower Your Farm. Grow Sustainably." />
        <meta
          property="og:description"
          content="Climate-smart advisory, solar-powered equipment, and a traceable marketplace for Nigerian agriculture."
        />
      </Helmet>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImg}
          alt="A Nigerian farmer using a smartphone in a green maize field with solar panels behind him"
          width={1920}
          height={1080}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-forest-deep/95 via-forest-deep/80 to-forest-deep/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
          <div className="max-w-2xl animate-fade-up text-primary-foreground">
            <span className="inline-block rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              Green & Digital Agriculture for Nigeria
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              Empower Your Farm. Grow Sustainably. Connect Digitally.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
              Jedaac helps Nigerian farmers and agri-MSMEs boost yields, access solar energy, and
              sell traceable produce through one powerful digital platform.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/get-started">
                  Get Started as a Farmer <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/get-started">Explore for Businesses / Partners</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            One platform for resilient, profitable farming
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything a smallholder farmer or agri-MSME needs to grow more, spend less, and sell
            better.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((vp) => (
            <div
              key={vp.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-accent/50"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-muted text-primary transition-colors group-hover:gradient-accent group-hover:text-primary-foreground">
                <vp.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{vp.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{vp.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                How Jedaac works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Four simple steps from registration to selling premium, traceable produce.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/how-it-works">See the full journey</Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl bg-card p-6 shadow-soft">
                <span className="text-sm font-bold text-accent">0{i + 1}</span>
                <span className="mt-3 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Working alongside partners & financiers
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p) => (
            <span key={p} className="text-xl font-bold text-muted-foreground/60">
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* Impact stats */}
      <section className="gradient-hero">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center text-primary-foreground">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Measurable impact
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Real results for farmers, communities, and the climate.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-10 rounded-3xl bg-card p-10 shadow-card lg:grid-cols-4">
            <StatCounter value={12500} suffix="+" label="Farmers Supported" />
            <StatCounter value={38} suffix="%" label="Average Yield Increase" />
            <StatCounter value={9200} suffix="t" label="CO₂ Emissions Avoided" />
            <StatCounter value={45} suffix="%" label="Average Income Increase" />
          </div>
        </div>
      </section>

      {/* Income teaser */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            <TrendingUp className="size-4" /> Better outcomes
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Higher income, lower risk, easier market access
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Jedaac connects smallholder farmers to fair prices, climate resilience tools, and
            affordable clean energy turning subsistence farming into sustainable agribusiness.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Direct market access keep more of your profit",
              "Weather-indexed advisory to protect every harvest",
              "PAYG solar that pays for itself over the season",
              "Alternative credit scoring unlocks green & digital loans",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CreditCard className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <Button asChild variant="cta" size="lg" className="mt-8">
            <Link to="/for-farmers">For Farmers</Link>
          </Button>
        </div>
        <div className="rounded-3xl gradient-accent p-1 shadow-card">
          <div className="rounded-[1.4rem] bg-card p-8">
            <p className="text-lg font-semibold">From the field</p>
            <blockquote className="mt-4 text-xl font-medium leading-relaxed">
              “With Jedaac's solar pump and market advice, my tomato income in Kano nearly doubled
              in one season. I no longer fear a bad rainy season.”
            </blockquote>
            <div className="mt-6">
              <p className="font-bold">Ibrahim Sani</p>
              <p className="text-sm text-muted-foreground">Tomato Farmer, Kano State</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
