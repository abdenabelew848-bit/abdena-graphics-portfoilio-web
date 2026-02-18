import Layout from "@/components/Layout";
import Section from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How can I order a project?", a: "Simply head to the Contact page and fill out the form with details about your project. You can also reach me directly on Telegram @bi21619 or via email. I'll respond within 24 hours with a quote and timeline." },
  { q: "How long does a project take?", a: "Project timelines vary based on complexity. A simple graphic design takes 1–3 days, a website project takes 1–2 weeks, and video editing typically takes 2–5 days. I'll provide an exact timeline before starting." },
  { q: "What services do you offer?", a: "I offer three core services: Graphic Design (posters, branding, social media designs, thumbnails), Website Development (portfolio sites, business sites, landing pages), and Video Editing (YouTube videos, reels, promotional content)." },
  { q: "How can I contact you?", a: "You can reach me through email at abdenabelew848@gmail.com, via phone at 0972803325, or on Telegram @bi21619. I'm also available through the contact form on this website." },
  { q: "Do you offer revisions?", a: "Yes! I include 2–3 rounds of revisions with every project to make sure you're completely satisfied with the final result. Additional revisions can be arranged if needed." },
  { q: "What are your payment methods?", a: "I accept various payment methods including bank transfer, mobile money, and other local payment options. Payment details will be shared after project confirmation." },
  { q: "Can I see samples of your work?", a: "Absolutely! Visit the Portfolio page to see a selection of my recent projects across graphic design, web development, and video editing." },
];

const FAQ = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">FAQ</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Find answers to common questions about my services, process, and how we can work together.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6 overflow-hidden">
                <AccordionTrigger className="text-left font-display font-semibold text-sm hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    </Layout>
  );
};

export default FAQ;
