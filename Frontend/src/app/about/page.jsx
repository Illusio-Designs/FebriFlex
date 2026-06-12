import { TbRecycle, TbTargetArrow, TbBuildingFactory2, TbLeaf } from "react-icons/tb";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { COMPANY, RAW_MATERIALS, STATS } from "@/config/site";

export const metadata = {
  title: "About Us",
  description:
    "Fabirflex Industries is a Morbi-based manufacturer and trader specializing in plastic recycling, granule manufacturing and chemical trading, operating its own washing and processing line.",
};

const values = [
  { icon: TbBuildingFactory2, title: "In-house washing line", desc: "We own and operate a complete plastic washing and processing line — full control over quality from collection to supply." },
  { icon: TbRecycle, title: "Full recycling cycle", desc: "From raw plastic to washed material and finished granules, we handle every step of the recycling chain." },
  { icon: TbLeaf, title: "Eco-friendly focus", desc: "Recycling post-consumer PET and plastics into usable industrial and consumer products supports sustainable manufacturing." },
  { icon: TbTargetArrow, title: "Direct supply", desc: "Manufacturer-direct chemical trading and pan-India material supply mean reliable grades and dependable delivery." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Recycling plastics, manufacturing granules, trading chemicals."
        desc={`${COMPANY.name} is a ${COMPANY.location} based manufacturer and trader specializing in plastic recycling, granule manufacturing and chemical trading — supplying ready-to-use recycled materials to industries across India.`}
      />

      {/* Story */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <SectionHeader
                  eyebrow="Our story"
                  title="A Morbi operation built around its own washing line"
                  desc="Fabirflex Industries collects raw plastic, then grinds, washes and dries it on an in-house line before selling it as washed material or processing it further into recycled granules."
                />
                <p className="mt-5 text-base leading-relaxed text-muted">
                  Alongside plastics, the company sources food-grade PET and
                  converts it into PET Flex, PET straps and eco-friendly fiber —
                  and trades a focused range of industrial chemicals supplied
                  directly from manufacturers to end-users.
                </p>
                <Button href="/products" variant="primary" size="md" className="mt-7">
                  Explore what we make
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-4xl border border-line bg-surface p-7">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                  Raw materials we process
                </h3>
                <div className="mt-5 space-y-3">
                  {RAW_MATERIALS.map((m) => (
                    <div key={m.code} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
                      <span className="grid h-11 w-[68px] shrink-0 place-items-center rounded-xl bg-brand-600 px-2 text-xs font-bold tracking-tight text-eco-500">
                        {m.code}
                      </span>
                      <span className="text-sm text-ink-soft">{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-surface py-16">
        <Container>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-3xl border border-line bg-white p-6 text-center">
                  <div className="text-3xl font-bold text-brand-600 sm:text-4xl">{s.value}</div>
                  <div className="mt-1.5 text-sm text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeader align="center" eyebrow="Why Fabirflex" title="What sets our operation apart" className="mx-auto" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
