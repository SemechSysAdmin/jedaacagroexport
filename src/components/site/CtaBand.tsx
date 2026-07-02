import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

interface CtaBandProps {
  title?: string;
  description?: string;
}

export function CtaBand({
  title = "Ready to grow sustainably?",
  description = "Join thousands of Nigerian farmers and agri-MSMEs building climate resilience and higher incomes with Jedaac.",
}: CtaBandProps) {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl gradient-hero px-6 py-14 text-center text-primary-foreground shadow-card sm:px-12 sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">{description}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild variant="hero" size="xl">
            <Link to="/get-started">Get Started as a Farmer</Link>
          </Button>
          <Button asChild variant="heroOutline" size="xl">
            <Link to="/get-started">For Businesses & Partners</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
