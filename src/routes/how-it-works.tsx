import { createFileRoute } from "@tanstack/react-router";
import { Smartphone, Satellite, Sun, ShoppingBasket, LineChart, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorks,
});

const steps = [
  {
    icon: Smartphone,
    title: "Register & Map Your Farm",
    text: "Create your free Jedaac profile via the app, a field agent, or USSD. We map your farm boundaries using GPS and satellite imagery to understand your soil and land size.",
  },
  {
    icon: Satellite,
    title: "Receive AI-Powered Climate-Smart Advice",
    text: "Get personalised alerts on weather, pests, soil health, and the best time to plant and harvest tailored to your exact location and crop.",
  },
  {
    icon: Sun,
    title: "Access Affordable Solar Equipment",
    text: "Order solar irrigation pumps, dryers, and cold storage through a flexible pay-as-you-go model no large upfront cost.",
  },
  {
    icon: ShoppingBasket,
    title: "Sell Produce on the Traceable Marketplace",
    text: "List your harvest, get matched with verified buyers, and earn premium prices for organic, low-carbon, and traceable produce.",
  },
  {
    icon: LineChart,
    title: "Track Impact & Access Finance",
    text: "Build a verified production history that unlocks alternative credit scoring, green loans, and digital financing opportunities.",
  },
];

function HowItWorks() {
  return (
    <>
      <Helmet>
        <title>How It Works Jedaac</title>
        <meta
          name="description"
          content="From mapping your farm to selling traceable produce: see Jedaac's step-by-step journey for Nigerian farmers and agri-MSMEs."
        />
        <meta property="og:title" content="How It Works Jedaac" />
        <meta
          property="og:description"
          content="A simple step-by-step journey from registration to premium markets and finance."
        />
      </Helmet>
      <PageHeader
        eyebrow="How it works"
        title="Your journey from seed to sustainable agribusiness"
        description="Five clear steps designed for mobile-first farmers. Simple to start, powerful as you grow."
      />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <ol className="relative space-y-10 border-l-2 border-dashed border-border pl-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="absolute left-[-2.85rem] grid size-12 place-items-center rounded-full gradient-accent text-primary-foreground shadow-soft">
                <step.icon className="size-6" aria-hidden="true" />
              </span>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="text-sm font-bold text-accent">Step {i + 1}</p>
                <h2 className="mt-1 text-xl font-bold">{step.title}</h2>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-3xl bg-secondary p-8 text-center sm:p-12">
          <PlayCircle className="mx-auto size-14 text-primary" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold">See Jedaac in action</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Watch a short demo of how farmers register, get advice, and sell all from a basic
            smartphone.
          </p>
          <Button variant="cta" size="lg" className="mt-6">
            Watch the demo
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Demo video coming soon</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
