import { createFileRoute } from "@tanstack/react-router";
import { Quote, Leaf } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { StatCounter } from "@/components/site/StatCounter";
import { CtaBand } from "@/components/site/CtaBand";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/impact")({
  component: Impact,
});

const stories = [
  {
    quote:
      "Before Jedaac I sold my maize to whoever came to the village. Now I see real prices and earn 40% more. My children's school fees are paid.",
    name: "Aisha Bello",
    role: "Maize Farmer, Katsina State",
    metric: "+40% income",
  },
  {
    quote:
      "The solar dryer changed everything. I lose far less pepper to spoilage and can sell when prices are high.",
    name: "Emeka Nwosu",
    role: "Pepper Farmer, Anambra State",
    metric: "-45% post-harvest loss",
  },
  {
    quote:
      "Our cooperative of 60 women now sells traceable rice to a major processor. The advisory alerts keep our farms healthy.",
    name: "Halima Garba",
    role: "Cooperative Lead, Kebbi State",
    metric: "60 farmers empowered",
  },
  {
    quote:
      "With solar irrigation I farm tomatoes in the dry season too. My yearly income has nearly doubled.",
    name: "Tunde Bakare",
    role: "Tomato Farmer, Oyo State",
    metric: "2x annual income",
  },
];

function Impact() {
  return (
    <>
      <Helmet>
        <title>Impact & Stories Jedaac</title>
        <meta
          name="description"
          content="See how Jedaac is increasing incomes, avoiding CO₂ emissions, and building climate resilience for Nigerian farmers with real success stories."
        />
        <meta property="og:title" content="Impact & Stories Jedaac" />
        <meta
          property="og:description"
          content="Measurable impact for Nigerian farmers, communities, and the climate."
        />
      </Helmet>
      <PageHeader
        eyebrow="Impact & stories"
        title="Real change, rooted in real farms"
        description="Every number represents a family with more income, more resilience, and a lighter footprint on the planet."
      />

      {/* Big stats */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          <StatCounter value={12500} suffix="+" label="Farmers Reached" />
          <StatCounter value={9200} suffix="t" label="Tons of CO₂ Avoided" />
          <StatCounter value={45} suffix="%" label="Average Income Increase" />
          <StatCounter value={320} suffix="+" label="Cooperatives Onboarded" />
        </div>

        {/* Simple bar chart */}
        <div className="mt-16 rounded-3xl border border-border bg-card p-8 shadow-soft">
          <h2 className="text-xl font-bold">Average yield increase by crop</h2>
          <div className="mt-8 space-y-5">
            {[
              { crop: "Maize", value: 42 },
              { crop: "Rice", value: 36 },
              { crop: "Tomato", value: 55 },
              { crop: "Cassava", value: 28 },
            ].map((row) => (
              <div key={row.crop}>
                <div className="flex justify-between text-sm font-medium">
                  <span>{row.crop}</span>
                  <span className="text-primary">+{row.value}%</span>
                </div>
                <div className="mt-1.5 h-3 rounded-full bg-muted">
                  <div
                    className="h-3 rounded-full gradient-accent"
                    style={{ width: `${row.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Farmer success stories
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {stories.map((s) => (
              <figure
                key={s.name}
                className="rounded-2xl border border-border bg-card p-7 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <Quote className="size-8 text-accent" aria-hidden="true" />
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-primary">
                    {s.metric}
                  </span>
                </div>
                <blockquote className="mt-4 text-lg font-medium leading-relaxed">
                  “{s.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-bold">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Alignment */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <Leaf className="mx-auto size-12 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
          Aligned with Nigeria's green & digital future
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Jedaac supports Nigeria's Green and Digital Economy goals and is aligned with DBN and EIB
          green-digital financing initiatives channelling sustainable finance to the farmers who
          need it most.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
