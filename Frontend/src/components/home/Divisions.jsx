import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { TbRecycle, TbDroplet, TbLeaf, TbFlask } from "react-icons/tb";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { DIVISIONS } from "@/config/site";

const icons = {
  recycle: TbRecycle,
  water: TbDroplet,
  leaf: TbLeaf,
  flask: TbFlask,
};

export default function Divisions() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Four divisions"
          title="One integrated recycling & trading operation"
          desc="From raw plastic collection to finished granules, PET products and industrial chemicals — Fabirflex covers the full cycle."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIVISIONS.map((d, i) => {
            const Icon = icons[d.icon];
            return (
              <Reveal key={d.id} delay={i * 0.08}>
                <Link
                  href={d.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-lift transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-eco-500">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-line-strong">{d.no}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">{d.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{d.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                    Learn more
                    <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
