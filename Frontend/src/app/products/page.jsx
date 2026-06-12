import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import {
  GRANULES,
  PP_END_USES,
  WASHED_MATERIALS,
  PET_PRODUCTS,
} from "@/config/site";

export const metadata = {
  title: "Products",
  description:
    "Recycled PP/BOPP/LD/LLDPE/MLP granules, washed plastic materials and food-grade PET products (PET Flex, PET Straps, eco-friendly fiber) from Fabirflex Industries, Morbi.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Recycled granules, washed materials & PET products"
        desc="Everything we produce on our in-house line — supplied ready-to-use to manufacturers and recyclers across India."
      >
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Granules", href: "#granules" },
            { label: "Washed material", href: "#washed" },
            { label: "PET products", href: "#pet" },
          ].map((t) => (
            <a key={t.href} href={t.href} className="rounded-pill border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-eco-500 hover:text-white">
              {t.label}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Granules */}
      <section id="granules" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Division 01 — Recycled granules"
            title="Recycled plastic granules"
            desc="Finished granules produced and supplied directly to manufacturing industries."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GRANULES.map((g, i) => (
              <Reveal key={g.code} delay={i * 0.08}>
                <div className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <Badge tone="eco">{g.code}</Badge>
                  <h3 className="mt-4 text-lg font-bold text-ink">{g.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{g.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* PP end-use table */}
          <Reveal>
            <div className="mt-12 overflow-hidden rounded-3xl border border-line">
              <div className="bg-brand-600 px-6 py-4">
                <h3 className="text-base font-bold text-white">PP Granule end-use industries</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Industry</th>
                      <th className="px-6 py-3 font-semibold">Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {PP_END_USES.map((row) => (
                      <tr key={row.industry} className="bg-white transition-colors hover:bg-surface">
                        <td className="px-6 py-4 font-medium text-ink">{row.industry}</td>
                        <td className="px-6 py-4 text-muted">{row.application}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Washed material */}
      <section id="washed" className="scroll-mt-24 bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Division 02 — Washed plastic material"
            title="Washed & processed plastic (pre-granule)"
            desc="Sold directly to recyclers and manufacturers who run their own granulation — washed, dried and ready for direct reuse."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WASHED_MATERIALS.map((m, i) => (
              <Reveal key={m.code} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-lift">
                  <Badge tone="brand">{m.code}</Badge>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">{m.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PET */}
      <section id="pet" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Division 03 — Food-grade PET"
            title="Food-grade PET material & products"
            desc="We source food-grade PET, wash and process it, and convert it into finished eco-friendly products."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {PET_PRODUCTS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-3xl border border-eco-300 bg-eco-100/40 p-7">
                  <h3 className="text-lg font-bold text-brand-900">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-immersive py-16 text-white">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-4xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12 md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Need pricing or a sample?</h2>
              <p className="mt-2 text-white/70">Tell us your product, grade and quantity — we'll respond fast.</p>
            </div>
            <Button href="/contact" variant="accent" size="lg" className="shrink-0">Request a quote</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
