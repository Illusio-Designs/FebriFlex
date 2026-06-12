import { TbTruckDelivery, TbCertificate, TbBuildingWarehouse } from "react-icons/tb";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { CHEMICALS } from "@/config/site";

export const metadata = {
  title: "Chemical Trading",
  description:
    "Fabirflex Industries trades industrial chemicals — Sulphur, Caustic Soda Lye, Soda Ash Dense, Caustic Soda Flakes and Soda Ash Light — supplied manufacturer-direct in bulk or bags.",
};

const features = [
  { icon: TbCertificate, title: "Manufacturer-direct", desc: "Supplied straight from manufacturers to end-users — no unnecessary middlemen." },
  { icon: TbBuildingWarehouse, title: "Bulk & bags", desc: "Flexible supply modes to match your plant's intake and storage." },
  { icon: TbTruckDelivery, title: "Reliable loading", desc: "Direct company loading and dependable dispatch for industrial buyers." },
];

export default function ChemicalTradingPage() {
  return (
    <>
      <PageHero
        eyebrow="Division 04 — Chemical trading"
        title="Industrial chemical trading"
        desc="Fabirflex Industries supplies a focused range of industrial chemicals directly from manufacturers to end-users — reliable grades, flexible supply, dependable loading."
      />

      {/* Chemicals table */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Product range"
            title="Chemicals we trade"
            desc="Five core industrial chemicals, supplied in bulk or bags to match your requirement."
          />

          <Reveal>
            <div className="mt-12 overflow-hidden rounded-3xl border border-line shadow-lift">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-brand-600 text-xs uppercase tracking-wider text-white">
                    <tr>
                      <th className="px-6 py-4 font-semibold">No.</th>
                      <th className="px-6 py-4 font-semibold">Chemical</th>
                      <th className="px-6 py-4 font-semibold">Grade / Type</th>
                      <th className="px-6 py-4 font-semibold">Supply Mode</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {CHEMICALS.map((c) => (
                      <tr key={c.no} className="bg-white transition-colors hover:bg-surface">
                        <td className="px-6 py-4 font-bold text-eco-600">{String(c.no).padStart(2, "0")}</td>
                        <td className="px-6 py-4 font-semibold text-ink">{c.name}</td>
                        <td className="px-6 py-4 text-muted">{c.grade}</td>
                        <td className="px-6 py-4">
                          <span className="rounded-pill border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-soft">
                            {c.supply}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* card view for small screens already handled via table scroll */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button href="/contact" variant="primary" size="lg">Enquire about chemicals</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
