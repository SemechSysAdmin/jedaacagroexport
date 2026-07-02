import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/about")({
  component: About,
});

const team = [
  { name: "Dr. Ngozi Eze", role: "Founder & CEO", initials: "NE" },
  { name: "Yakubu Mohammed", role: "Head of Agronomy", initials: "YM" },
  { name: "Bisi Ogunleye", role: "Head of Solar & Energy", initials: "BO" },
  { name: "Chidi Okeke", role: "Chief Technology Officer", initials: "CO" },
];

const resources = [
  { title: "5 climate-smart practices for the 2026 wet season", tag: "Climate-Smart Farming" },
  {
    title: "Is solar irrigation worth it? A cost breakdown in Naira",
    tag: "Solar for Agriculture",
  },
  { title: "This week's market prices: maize, rice & tomato", tag: "Market Prices" },
];

function About() {
  return (
    <>
      <Helmet>
        <title>About Us Jedaac</title>
        <meta
          name="description"
          content="Jedaac's mission is to empower Nigerian smallholder farmers and agri-MSMEs with climate-smart, solar-powered, digital agriculture."
        />
        <meta property="og:title" content="About Us Jedaac" />
        <meta
          property="og:description"
          content="Our mission, vision, and the team building a greener, more digital Nigerian agriculture."
        />
      </Helmet>
      <PageHeader
        eyebrow="About us"
        title="Growing a greener, more prosperous Nigeria"
        description="Jedaac is a digital ecosystem connecting farmers and agri-businesses to advisory, sustainable markets, and clean energy."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To increase yields, reduce costs and emissions, and improve market access for Nigerian smallholder farmers and MSMEs.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "A Nigeria where every farmer thrives sustainably — resilient to climate change and connected to fair, digital markets.",
            },
            {
              icon: Heart,
              title: "Why Jedaac",
              text: "We combine local agronomy, clean energy, and technology to turn subsistence farming into sustainable agribusiness.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-7 shadow-soft">
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{c.title}</h2>
              <p className="mt-2 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">The team</h2>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            Agronomists, engineers, and technologists committed to Nigerian agriculture.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
              >
                <span className="mx-auto grid size-20 place-items-center rounded-full gradient-hero text-2xl font-bold text-primary-foreground">
                  {m.initials}
                </span>
                <h3 className="mt-4 font-bold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources teaser */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex items-center gap-3">
          <BookOpen className="size-7 text-primary" aria-hidden="true" />
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            From the Jedaac blog
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {resources.map((r) => (
            <article
              key={r.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                {r.tag}
              </span>
              <h3 className="mt-3 text-lg font-bold">{r.title}</h3>
              <p className="mt-3 text-sm font-medium text-primary">Read more →</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Full resource library coming soon.</p>
      </section>

      <CtaBand />
    </>
  );
}
