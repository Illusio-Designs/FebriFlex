import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { COMPANY } from "@/config/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Fabirflex Industries, Morbi, Gujarat — enquire about recycled granules, washed plastics, PET products or industrial chemicals. Phone, WhatsApp and enquiry form.",
};

const channels = [
  { icon: FaPhoneAlt, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
  { icon: FaWhatsapp, label: "WhatsApp", value: "Chat with us", href: `https://wa.me/${COMPANY.whatsapp}` },
  { icon: FaEnvelope, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: FaMapMarkerAlt, label: "Location", value: COMPANY.address, href: COMPANY.mapsLink },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk material & supply"
        desc="Send an enquiry with your product, grade and quantity — or reach us directly by phone or WhatsApp. We're based in Morbi, Gujarat and supply across India."
      />

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Channels + map */}
            <div className="lg:col-span-2">
              <Reveal>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {channels.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-eco-500">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</span>
                        <span className="block truncate text-sm font-medium text-ink">{c.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-4 overflow-hidden rounded-3xl border border-line shadow-lift">
                  <iframe
                    title="Fabirflex Industries location — Morbi, Gujarat"
                    src={COMPANY.mapsEmbed}
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <Reveal delay={0.05}>
                <div className="rounded-4xl border border-line bg-white p-6 shadow-card sm:p-8">
                  <h2 className="text-2xl font-bold text-ink">Send an enquiry</h2>
                  <p className="mt-2 text-sm text-muted">Fill in the form and our team will get back to you with pricing and availability.</p>
                  <div className="mt-6">
                    <EnquiryForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
