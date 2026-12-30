import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — KAZ Systems and Services" },
      { name: "description", content: "Customer support, product support, workstation special orders and setup consultations." },
      { property: "og:title", content: "Contact KAZ Systems and Services" },
      { property: "og:description", content: "Talk to a real person about orders, tech support or special orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const base = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
];

const steps = [
  ["Submit your brief", "Workload, software, budget, timeline, storage and performance goals."],
  ["Personal review", "A workstation specialist reviews your request. No automatic quotations."],
  ["Direct conversation", "We discuss your workflow, workload demands, software optimisation and expansion plans."],
  ["Personalised quotation", "Recommended hardware, alternatives, estimated performance, timeline and current pricing."],
  ["Production", "Once approved, your build begins with progress updates and a dedicated point of contact."],
];

function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact Us" title="How can we help?" />
      <div className="mx-auto max-w-5xl px-4">
        <Tabs defaultValue="customer">
          <TabsList className="flex h-auto flex-wrap">
            <TabsTrigger value="customer">Customer Support</TabsTrigger>
            <TabsTrigger value="product">Product Support</TabsTrigger>
            <TabsTrigger value="special">Special Orders</TabsTrigger>
            <TabsTrigger value="setup">Setup Consultation</TabsTrigger>
          </TabsList>

          <TabsContent value="customer" className="mt-8">
            <p className="mb-6 text-muted-foreground">Order tracking, account enquiries, delivery, warranty requests, returns and general assistance.</p>
            <EnquiryForm submitLabel="Send message" success="Message sent to customer support" fields={[...base,
              { name: "topic", label: "Topic", type: "select", options: ["Order tracking", "Account enquiry", "Delivery question", "Warranty request", "Return", "General"] },
              { name: "order", label: "Order number (if any)" },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]} />
          </TabsContent>

          <TabsContent value="product" className="mt-8">
            <p className="mb-6 text-muted-foreground">Troubleshooting, performance issues, upgrade advice, drivers, software, hardware diagnostics and maintenance.</p>
            <EnquiryForm submitLabel="Request tech support" success="Sent to product support" fields={[...base,
              { name: "topic", label: "Issue type", type: "select", options: ["Troubleshooting", "Performance issue", "Upgrade advice", "Driver support", "Software assistance", "Hardware diagnostics", "Maintenance"] },
              { name: "system", label: "Your system / order" },
              { name: "message", label: "Describe the issue", type: "textarea", required: true },
            ]} />
          </TabsContent>

          <TabsContent value="special" className="mt-8">
            <p className="text-muted-foreground">Workstations and specialised computers — video editing, 3D rendering, CAD, engineering, AI/ML, business, servers and scientific computing — are designed through consultation.</p>
            <ol className="my-8 grid gap-4 md:grid-cols-5">
              {steps.map(([t, d], i) => (
                <li key={t} className="rounded-2xl border bg-card p-4">
                  <p className="font-display text-2xl font-medium text-primary">{i + 1}</p>
                  <p className="mt-2 font-semibold">{t}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{d}</p>
                </li>
              ))}
            </ol>
            <EnquiryForm submitLabel="Submit special order" success="Special order submitted" fields={[...base,
              { name: "workload", label: "Intended workload", type: "select", required: true, options: ["Video editing", "3D rendering", "CAD", "Engineering", "AI / machine learning", "Business workstation", "Server", "Scientific computing"] },
              { name: "software", label: "Software requirements" },
              { name: "budget", label: "Budget (£)", type: "number" },
              { name: "timeline", label: "Timeline" },
              { name: "storage", label: "Storage requirements" },
              { name: "goals", label: "Performance goals", type: "textarea" },
            ]} />
          </TabsContent>

          <TabsContent value="setup" className="mt-8">
            <div className="rounded-2xl border bg-card p-8">
              <p className="text-lg">Home visits start at £100 including standard travel. See what's included and calculate travel costs.</p>
              <Link to="/consultation" className="mt-4 inline-block text-primary hover:underline">View consultation details →</Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
