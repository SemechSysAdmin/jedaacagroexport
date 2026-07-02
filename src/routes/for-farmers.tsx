import { createFileRoute } from "@tanstack/react-router";
import { Sprout, Wallet, CloudSun, Users, Smartphone, Quote } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { LeadForm } from "@/components/site/LeadForm";
import { CtaBand } from "@/components/site/CtaBand";
import farmerWoman from "@/assets/farmer-woman.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/for-farmers")({
  component: ForFarmers,
});

const benefits = [
  {
    icon: Wallet,
    title: "Earn more",
    text: "Sell directly to buyers at fair, transparent prices and keep more of your profit.",
  },
  {
    icon: CloudSun,
    title: "Farm with confidence",
    text: "Weather and pest alerts help you protect every harvest from climate shocks.",
  },
  {
    icon: Sprout,
    title: "Grow more",
    text: "Climate-smart advice and solar irrigation increase yields season after season.",
  },
  {
    icon: Users,
    title: "Stronger together",
    text: "Cooperatives get group tools, bulk solar access, and shared market power.",
  },
];

const testimonials = [
  {
    quote:
      "The pest alert saved my cassava farm. I treated early and harvested more than ever before.",
    name: "Chinwe Okafor",
    role: "Cassava Farmer, Enugu State",
  },
  {
    quote:
      "I paid for my solar pump little by little. Now I irrigate in the dry season and grow all year.",
    name: "Musa Abdullahi",
    role: "Maize Farmer, Kaduna State",
  },
  {
    quote:
      "Our cooperative sells together on Jedaac and the buyers pay better prices for traceable rice.",
    name: "Funke Adeyemi",
    role: "Rice Cooperative Lead, Ekiti State",
  },
];

const farmerFields = [
  { name: "name", label: "Full name", required: true, placeholder: "e.g. Amina Yusuf" },
  {
    name: "phone",
    label: "Phone number",
    type: "tel" as const,
    required: true,
    placeholder: "0803 000 0000",
  },
  {
    name: "location",
    label: "Location (State / LGA)",
    required: true,
    placeholder: "e.g. Kano, Dawakin Tofa",
  },
  {
    name: "farmSize",
    label: "Farm size (hectares)",
    type: "number" as const,
    placeholder: "e.g. 2",
  },
  {
    name: "crops",
    label: "Main crops",
    type: "select" as const,
    placeholder: "Select your main crop",
    options: ["Maize", "Rice", "Cassava", "Tomato", "Vegetables", "Cocoa", "Ginger", "Other"],
  },
  {
    name: "message",
    label: "Anything else?",
    type: "textarea" as const,
    placeholder: "Tell us about your farm",
  },
];

function ForFarmers() {
  return (
    <>
      <Helmet>
        <title>For Farmers Join the Jedaac Pilot</title>
        <meta
          name="description"
          content="Smallholder farmers and cooperatives: register your farm, access solar and advisory, and reach premium markets with Jedaac."
        />
        <meta property="og:title" content="For Farmers Jedaac" />
        <meta
          property="og:description"
          content="Higher income, lower risk, and climate resilience for Nigerian smallholder farmers."
        />
      </Helmet>
      <PageHeader
        eyebrow="For farmers & cooperatives"
        title="Built for you the heart of Nigerian agriculture"
        description="Whether you farm one hectare or lead a cooperative, Jedaac gives you the tools to earn more and farm resiliently."
      />

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-12 place-items-center rounded-xl bg-accent/15 text-primary">
                <b.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* App mockup + testimonials */}
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="flex justify-center gap-4">
            <div className="w-44 rounded-[2rem] border-4 border-foreground/80 bg-card p-3 shadow-card sm:w-52">
              <div className="rounded-[1.4rem] gradient-hero p-4 text-primary-foreground">
                <Smartphone className="size-6 text-accent" aria-hidden="true" />
                <p className="mt-6 text-xs uppercase tracking-widest text-primary-foreground/70">
                  Today's advice
                </p>
                <p className="mt-1 text-sm font-bold">Rain expected Thu delay spraying</p>
                <div className="mt-4 rounded-lg bg-primary-foreground/10 p-3">
                  <p className="text-xs text-primary-foreground/70">Maize price (Kano)</p>
                  <p className="text-lg font-extrabold">₦420,000/ton</p>
                </div>
              </div>
            </div>
            <div className="mt-10 w-44 rounded-[2rem] border-4 border-foreground/80 bg-card p-3 shadow-card sm:w-52">
              <div className="rounded-[1.4rem] bg-muted p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  My solar plan
                </p>
                <p className="mt-1 text-sm font-bold">Pump 1HP PAYG</p>
                <div className="mt-3 h-2 rounded-full bg-border">
                  <div className="h-2 w-2/3 rounded-full gradient-accent" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">66% paid · ₦8,000 left</p>
                <button className="mt-4 w-full rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground">
                  Sell my harvest
                </button>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Powerful tools that work on any phone
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The Jedaac app works on basic Android phones, with WhatsApp and USSD options coming
              soon so no farmer is left behind.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          Farmers in their own words
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border bg-card p-7 shadow-soft"
            >
              <Quote className="size-8 text-accent" aria-hidden="true" />
              <blockquote className="mt-4 text-lg font-medium leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Registration form */}
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <img
              src={farmerWoman}
              alt="A smiling Nigerian woman farmer wearing a colourful ankara head wrap in a green field"
              width={800}
              height={800}
              loading="lazy"
              className="rounded-3xl object-cover shadow-card"
            />
            <h2 className="mt-8 text-3xl font-extrabold tracking-tight">Register your farm</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Join the Jedaac pilot today. It's free to register and a field agent will guide you
              through every step.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
            <LeadForm
              fields={farmerFields}
              submitLabel="Join the Pilot"
              successMessage="Welcome to Jedaac! A field agent will call you to complete your registration."
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your harvest deserves a better price"
        description="Register your farm and start growing with climate-smart, solar-powered tools today."
      />
    </>
  );
}
