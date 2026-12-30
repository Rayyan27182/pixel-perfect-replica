import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/custom-orders")({
  head: () => ({
    meta: [
      { title: "Custom Gaming PC Orders — KAZ Systems and Services" },
      { name: "description", content: "Tell us your budget and games. A team member will personally recommend a balanced custom gaming PC." },
      { property: "og:title", content: "Custom Gaming PC Orders — KAZ Systems and Services" },
      { property: "og:description", content: "A gaming PC built specifically for you, reviewed by a real person." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomOrders,
});

function CustomOrders() {
  return (
    <>
      <PageHeader eyebrow="Custom Orders" title="A PC built around you.">
        Share how you play. A member of our team reviews every request and recommends a balanced system — not simply the most expensive parts.
      </PageHeader>
      <div className="mx-auto max-w-5xl px-4">
        <EnquiryForm
          submitLabel="Submit custom request"
          success="Custom request received"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "budget", label: "Budget (£)", type: "number", required: true, placeholder: "1500" },
            { name: "games", label: "Preferred games", placeholder: "Warzone, Valorant, Cyberpunk" },
            { name: "performance", label: "Desired performance", type: "select", options: ["Smooth (60 FPS)", "High refresh (144 FPS)", "Competitive (240+ FPS)"] },
            { name: "resolution", label: "Resolution target", type: "select", options: ["1080p", "1440p", "Ultrawide", "4K"] },
            { name: "refresh", label: "Monitor refresh rate", type: "select", options: ["60Hz", "144Hz", "165Hz", "240Hz", "360Hz+"] },
            { name: "colour", label: "Colour preference", type: "select", options: ["Black", "White", "No preference"] },
            { name: "storage", label: "Storage requirements", placeholder: "2TB" },
            { name: "rgb", label: "RGB preference", type: "select", options: ["Full RGB", "Subtle", "None"] },
            { name: "cooling", label: "Cooling", type: "select", options: ["Air", "Liquid (AIO)", "Custom loop", "Advise me"] },
            { name: "upgrades", label: "Future upgrade plans", type: "textarea", placeholder: "Anything you plan to add later…" },
          ]}
        />
      </div>
    </>
  );
}
