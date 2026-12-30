import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — KAZ Systems and Services" },
      { name: "description", content: "Answers on delivery, warranty, returns, finance, build times, special orders, consultations and installation." },
      { property: "og:title", content: "FAQs — KAZ Systems and Services" },
      { property: "og:description", content: "Common questions, honest answers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faqs,
});

function Faqs() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="Straight answers." />
      <div className="mx-auto max-w-3xl px-4">
        <Accordion type="single" collapsible className="rounded-2xl border px-6">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left">
                <span><span className="block text-xs text-primary">{f.group}</span>{f.q}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
