import { Link } from "@tanstack/react-router";
import { Leaf, Facebook, Twitter, Instagram, Linkedin, MapPin } from "lucide-react";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "How it Works", to: "/how-it-works" as const },
      { label: "Features", to: "/features" as const },
      { label: "Marketplace", to: "/marketplace" as const },
      { label: "Get Started", to: "/get-started" as const },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" as const },
      { label: "Impact & Stories", to: "/impact" as const },
      { label: "For Farmers", to: "/for-farmers" as const },
      { label: "Contact", to: "/contact" as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2" aria-label="Jedaac home">
              <span className="grid size-9 place-items-center rounded-xl gradient-accent text-primary-foreground">
                <Leaf className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold tracking-tight">Jedaac</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              Empowering Nigerian smallholder farmers and agri-MSMEs with climate-smart,
              solar-powered, digital agriculture.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-primary-foreground/70">
              <MapPin className="size-4 shrink-0" aria-hidden="true" /> Abuja & Lagos, Nigeria
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
              Stay connected
            </h3>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Future integrations: WhatsApp bot, USSD access, and the Jedaac mobile app.
            </p>
            <div className="mt-4 flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Jedaac. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-accent">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-accent">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
