import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { LeadForm, type LeadField } from "@/components/site/LeadForm";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

const contactFields: LeadField[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
  { name: "subject", label: "Subject", full: true, placeholder: "How can we help?" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

const details = [
  { icon: Mail, label: "Email", value: "hello@jedaac.com" },
  { icon: Phone, label: "Phone", value: "+234 803 000 0000" },
  { icon: MessageCircle, label: "WhatsApp (coming soon)", value: "Chat support launching soon" },
  { icon: MapPin, label: "Offices", value: "Abuja & Lagos, Nigeria" },
];

function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Jedaac</title>
        <meta
          name="description"
          content="Get in touch with Jedaac. Reach our team in Abuja and Lagos for support, partnerships, or general inquiries."
        />
        <meta property="og:title" content="Contact Jedaac" />
        <meta
          property="og:description"
          content="Reach the Jedaac team in Abuja and Lagos, Nigeria."
        />
      </Helmet>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        description="Questions, partnerships, or support our team is here to help you grow."
      />

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Send us a message</h2>
          <div className="mt-6 rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
            <LeadForm
              fields={contactFields}
              submitLabel="Send Message"
              successMessage="Thanks for reaching out! We'll reply within 1–2 business days."
            />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {details.map((d) => (
              <div
                key={d.label}
                className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <d.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm text-muted-foreground">{d.label}</p>
                <p className="font-semibold">{d.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-3xl border border-border shadow-soft">
            <iframe
              title="Jedaac office location in Abuja, Nigeria"
              src="https://www.openstreetmap.org/export/embed.html?bbox=7.3986%2C9.0322%2C7.5486%2C9.1322&layer=mapnik&marker=9.0822%2C7.4736"
              className="h-72 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
