import { createFileRoute } from "@tanstack/react-router";
import { Satellite, Sun, ShieldCheck, BarChart3, GraduationCap, Landmark } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import solarImg from "@/assets/solar-irrigation.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/features")({
  component: Features,
});

const features = [
  {
    icon: Satellite,
    title: "AI & Satellite Advisory",
    text: "Hyper-local forecasts for weather, pest and disease outbreaks, soil moisture, and best-practice guidance delivered in plain language and local dialects.",
    points: [
      "7-day weather & rainfall alerts",
      "Pest & disease early warnings",
      "Soil health & fertiliser advice",
    ],
  },
  {
    icon: Sun,
    title: "Solar Integration",
    text: "Clean-energy equipment for irrigation, drying, and cold storage, financed through affordable pay-as-you-go plans that fit the harvest cycle.",
    points: ["Solar irrigation pumps", "Crop drying & cold storage", "PAYG financing in Naira"],
  },
  {
    icon: ShieldCheck,
    title: "Traceable Marketplace",
    text: "Blockchain-backed traceability proves how and where produce is grown, unlocking organic, low-carbon, and export-grade premium buyers.",
    points: ["Farm-to-buyer traceability", "Certification badges", "Direct buyer matching"],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics Dashboard",
    text: "A simple dashboard tracks yields, costs, emissions avoided, and income over time for farmers, cooperatives, and partners.",
    points: ["Yield & income tracking", "Emissions dashboard", "Cooperative-level reporting"],
  },
  {
    icon: GraduationCap,
    title: "Training & Digital Literacy",
    text: "Bite-sized lessons and field-agent support build climate-smart skills and confidence using digital tools.",
    points: [
      "Climate-smart practice guides",
      "Video & audio lessons",
      "On-the-ground agent support",
    ],
  },
  {
    icon: Landmark,
    title: "Linkages to Finance",
    text: "Verified production data powers alternative credit scoring, connecting farmers to green and digital loans from partner institutions.",
    points: [
      "Alternative credit scoring",
      "Green & digital loan access",
      "DBN/EIB-aligned financing",
    ],
  },
];

function Features() {
  return (
    <>
      <Helmet>
        <title>Features Jedaac Climate-Smart Agriculture Platform</title>
        <meta
          name="description"
          content="AI & satellite advisory, solar integration, a traceable marketplace, analytics, training, and finance linkages all in one platform."
        />
        <meta property="og:title" content="Features Jedaac" />
        <meta
          property="og:description"
          content="Everything Nigerian farmers and agri-MSMEs need to grow sustainably and profitably."
        />
      </Helmet>
      <PageHeader
        eyebrow="Features"
        title="A complete toolkit for climate-smart agribusiness"
        description="Powerful, practical, and built mobile-first for Nigerian farmers and agri-MSMEs."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-accent/50"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{f.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {f.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <img
            src={solarImg}
            alt="Solar panels powering drip irrigation on a Nigerian farm"
            width={1200}
            height={900}
            loading="lazy"
            className="rounded-3xl object-cover shadow-card"
          />
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Clean energy that powers profit
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Diesel pumps are expensive and polluting. Jedaac's solar solutions cut running costs,
              reduce emissions, and keep working through fuel shortages so you can irrigate,
              process, and store produce reliably all year round.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-sm text-muted-foreground">Lower energy cost</dt>
                <dd className="text-3xl font-extrabold text-primary">Up to 60%</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Post-harvest loss cut</dt>
                <dd className="text-3xl font-extrabold text-primary">Up to 40%</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
