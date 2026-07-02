import { createFileRoute } from "@tanstack/react-router";
import { Sprout, Sun, Landmark } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/site/PageHeader";
import { LeadForm, type LeadField } from "@/components/site/LeadForm";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/get-started")({
  component: GetStarted,
});

const farmerFields: LeadField[] = [
  { name: "name", label: "Full name", required: true, placeholder: "e.g. Amina Yusuf" },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    required: true,
    placeholder: "0803 000 0000",
  },
  {
    name: "location",
    label: "Location (State / LGA)",
    required: true,
    placeholder: "e.g. Kano, Dawakin Tofa",
  },
  { name: "farmSize", label: "Farm size (hectares)", type: "number", placeholder: "e.g. 2" },
  {
    name: "crops",
    label: "Main crops",
    type: "select",
    placeholder: "Select your main crop",
    options: ["Maize", "Rice", "Cassava", "Tomato", "Vegetables", "Cocoa", "Ginger", "Other"],
  },
];

const partnerFields: LeadField[] = [
  { name: "company", label: "Company name", required: true, placeholder: "e.g. SolarMax NG" },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@company.com" },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "0803 000 0000" },
  {
    name: "offering",
    label: "What do you offer?",
    type: "select",
    placeholder: "Select",
    options: [
      "Solar irrigation",
      "Solar drying / storage",
      "Equipment financing",
      "Logistics",
      "Other",
    ],
    full: true,
  },
  { name: "message", label: "Tell us about your solutions", type: "textarea" },
];

const investorFields: LeadField[] = [
  {
    name: "org",
    label: "Organisation",
    required: true,
    placeholder: "e.g. Green Capital Partners",
  },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@org.com" },
  {
    name: "interest",
    label: "Area of interest",
    type: "select",
    placeholder: "Select",
    options: [
      "Equity investment",
      "Green/digital financing",
      "Grant / development funding",
      "Strategic partnership",
    ],
    full: true,
  },
  { name: "message", label: "How would you like to partner?", type: "textarea" },
];

const faqs = [
  {
    q: "How much does it cost to register?",
    a: "Registering as a farmer is completely free. You only pay for the equipment or services you choose, using flexible pay-as-you-go plans.",
  },
  {
    q: "How does solar pay-as-you-go (PAYG) work?",
    a: "You make a small initial payment, then spread the rest in affordable instalments timed to your harvest cycle. Once fully paid, the equipment is yours.",
  },
  {
    q: "Do I need a smartphone?",
    a: "A basic Android phone is enough. We're also adding WhatsApp and USSD access so farmers without smartphones can still use Jedaac.",
  },
  {
    q: "How is my data protected?",
    a: "Your data is encrypted and never sold. We use it only to give you better advice and to help you access finance you've opted into.",
  },
  {
    q: "Can Jedaac help me access a loan?",
    a: "Yes. Your verified production history powers alternative credit scoring, connecting you to green and digital loans from partner institutions like DBN.",
  },
];

function GetStarted() {
  return (
    <>
      <Helmet>
        <title>Get Started Register with Jedaac</title>
        <meta
          name="description"
          content="Register as a farmer, become a solar provider, or make an institutional partner inquiry. Get started with Jedaac today."
        />
        <meta property="og:title" content="Get Started Jedaac" />
        <meta
          property="og:description"
          content="Join Jedaac as a farmer, partner, or investor and help grow sustainable Nigerian agriculture."
        />
      </Helmet>
      <PageHeader
        eyebrow="Get started"
        title="Join the Jedaac ecosystem"
        description="Choose the path that fits you farmer, solar provider, or institutional partner and we'll take it from there."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Tabs defaultValue="farmer">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-2 bg-transparent p-0 sm:grid-cols-3">
            <TabsTrigger
              value="farmer"
              className="flex items-center gap-2 rounded-xl border border-border bg-card py-3 data-[state=active]:gradient-accent data-[state=active]:text-primary-foreground"
            >
              <Sprout className="size-4" /> Register as a Farmer
            </TabsTrigger>
            <TabsTrigger
              value="partner"
              className="flex items-center gap-2 rounded-xl border border-border bg-card py-3 data-[state=active]:gradient-accent data-[state=active]:text-primary-foreground"
            >
              <Sun className="size-4" /> Solar Provider
            </TabsTrigger>
            <TabsTrigger
              value="investor"
              className="flex items-center gap-2 rounded-xl border border-border bg-card py-3 data-[state=active]:gradient-accent data-[state=active]:text-primary-foreground"
            >
              <Landmark className="size-4" /> Investor / Institution
            </TabsTrigger>
          </TabsList>

          <div className="mt-8 rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
            <TabsContent value="farmer">
              <h2 className="text-2xl font-bold">Register as a Farmer</h2>
              <p className="mt-2 text-muted-foreground">
                It's free. A field agent will guide you through the rest.
              </p>
              <div className="mt-6">
                <LeadForm
                  fields={farmerFields}
                  submitLabel="Register My Farm"
                  successMessage="Welcome to Jedaac! A field agent will call you shortly."
                />
              </div>
            </TabsContent>
            <TabsContent value="partner">
              <h2 className="text-2xl font-bold">Partner / Become a Solar Provider</h2>
              <p className="mt-2 text-muted-foreground">
                Bring your clean-energy or equipment solutions to thousands of farmers.
              </p>
              <div className="mt-6">
                <LeadForm
                  fields={partnerFields}
                  submitLabel="Submit Partner Inquiry"
                  successMessage="Thanks! Our partnerships team will be in touch."
                />
              </div>
            </TabsContent>
            <TabsContent value="investor">
              <h2 className="text-2xl font-bold">Investor or Institutional Partner</h2>
              <p className="mt-2 text-muted-foreground">
                Channel green and digital finance into resilient Nigerian agriculture.
              </p>
              <div className="mt-6">
                <LeadForm
                  fields={investorFields}
                  submitLabel="Submit Inquiry"
                  successMessage="Thank you. Our team will reach out to discuss partnership."
                />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </section>

      {/* Financing explainer */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight">How Jedaac unlocks financing</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Every season you farm with Jedaac builds a verified track record. That data powers
            alternative credit scoring, opening the door to green and digital loans for inputs,
            solar equipment, and growth even without traditional collateral.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base font-semibold">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
