import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Search, MapPin, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/marketplace")({
  component: Marketplace,
});

interface Product {
  name: string;
  category: string;
  location: string;
  certification: "Organic" | "Traceable" | "Low-Carbon";
  price: number;
  unit: string;
}

const products: Product[] = [
  {
    name: "Climate-Smart Maize",
    category: "Grains",
    location: "Kano",
    certification: "Low-Carbon",
    price: 420000,
    unit: "ton",
  },
  {
    name: "Organic Tomatoes",
    category: "Vegetables",
    location: "Jos",
    certification: "Organic",
    price: 85000,
    unit: "crate",
  },
  {
    name: "Sustainably Sourced Cassava",
    category: "Tubers",
    location: "Enugu",
    certification: "Traceable",
    price: 210000,
    unit: "ton",
  },
  {
    name: "Organic Leafy Greens",
    category: "Vegetables",
    location: "Ibadan",
    certification: "Organic",
    price: 12000,
    unit: "bag",
  },
  {
    name: "Traceable Paddy Rice",
    category: "Grains",
    location: "Ekiti",
    certification: "Traceable",
    price: 480000,
    unit: "ton",
  },
  {
    name: "Low-Carbon Ginger",
    category: "Spices",
    location: "Kaduna",
    certification: "Low-Carbon",
    price: 350000,
    unit: "ton",
  },
  {
    name: "Organic Cowpea (Beans)",
    category: "Grains",
    location: "Bauchi",
    certification: "Organic",
    price: 530000,
    unit: "ton",
  },
  {
    name: "Traceable Cocoa Beans",
    category: "Cash Crops",
    location: "Ondo",
    certification: "Traceable",
    price: 2100000,
    unit: "ton",
  },
  {
    name: "Low-Carbon Sweet Potato",
    category: "Tubers",
    location: "Benue",
    certification: "Low-Carbon",
    price: 95000,
    unit: "bag",
  },
];

const certifications = ["All", "Organic", "Traceable", "Low-Carbon"] as const;
const locations = [
  "All",
  "Kano",
  "Jos",
  "Enugu",
  "Ibadan",
  "Ekiti",
  "Kaduna",
  "Bauchi",
  "Ondo",
  "Benue",
];

const certClass: Record<Product["certification"], string> = {
  Organic: "bg-accent/15 text-primary",
  Traceable: "bg-tech-blue/15 text-tech-blue",
  "Low-Carbon": "bg-primary/10 text-primary",
};

function Marketplace() {
  const [query, setQuery] = useState("");
  const [cert, setCert] = useState<(typeof certifications)[number]>("All");
  const [location, setLocation] = useState("All");

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (cert === "All" || p.certification === cert) &&
          (location === "All" || p.location === location) &&
          p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, cert, location],
  );

  return (
    <>
      <Helmet>
        <title>Marketplace Traceable Nigerian Produce | Jedaac</title>
        <meta
          name="description"
          content="Browse climate-smart, traceable, and low-carbon produce from Nigerian farmers. Connect directly with verified suppliers on Jedaac."
        />
        <meta property="og:title" content="Marketplace Jedaac" />
        <meta
          property="og:description"
          content="A traceable marketplace for sustainable Nigerian produce. Launching soon join the waitlist."
        />
      </Helmet>
      <PageHeader
        eyebrow="Marketplace"
        title="Traceable produce, fair prices, direct connections"
        description="Browse sustainable produce from verified Nigerian farmers and connect with suppliers directly."
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
          <Leaf className="size-4" /> Live marketplace launching soon join the waitlist
        </span>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Filters */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search produce…"
                className="pl-9"
                aria-label="Search produce"
              />
            </div>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Filter by location"
              className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l === "All" ? "All locations" : l}
                </option>
              ))}
            </select>
            <select
              value={cert}
              onChange={(e) => setCert(e.target.value as (typeof certifications)[number])}
              aria-label="Filter by certification"
              className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              {certifications.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All certifications" : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <p className="mt-6 text-sm text-muted-foreground">{filtered.length} product(s) found</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${certClass[p.certification]}`}
                >
                  {p.certification}
                </span>
                <span className="text-xs text-muted-foreground">{p.category}</span>
              </div>
              <h2 className="mt-4 text-lg font-bold">{p.name}</h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" /> {p.location} State
              </p>
              <p className="mt-4 text-2xl font-extrabold text-primary">
                ₦{p.price.toLocaleString("en-NG")}
                <span className="text-sm font-medium text-muted-foreground"> / {p.unit}</span>
              </p>
              <Button
                variant="cta"
                className="mt-5"
                onClick={() =>
                  toast.success(
                    `Request sent for ${p.name}. A supplier will be connected with you.`,
                  )
                }
              >
                Connect with Supplier
              </Button>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No produce matches your filters. Try clearing them.
          </div>
        )}
      </section>

      <CtaBand
        title="Want first access to the marketplace?"
        description="Join the waitlist to buy or sell traceable, sustainable Nigerian produce."
      />
    </>
  );
}
