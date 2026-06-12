import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import EnquiryForm from "@/components/ui/EnquiryForm";

export default function CTASection() {
  return (
    <section id="enquiry" className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="eyebrow">Get in touch</span>
              <h2 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">
                Request a quote or product sample
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                Tell us what you need — granules, washed material, PET products
                or chemicals — and our team will respond with pricing and
                availability. Prefer to chat? Message us on WhatsApp.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink-soft">
                {["Manufacturer-direct pricing", "Pan-India supply", "Bulk & bag options", "Quality, ready-to-use material"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-eco-500 text-xs text-white">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-4xl border border-line bg-white p-6 shadow-card sm:p-8">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
