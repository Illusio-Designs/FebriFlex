import { TbTruckLoading, TbScissors, TbDroplet, TbWind, TbPackageExport } from "react-icons/tb";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { PROCESS_STEPS } from "@/config/site";

const STEP_ICONS = [TbTruckLoading, TbScissors, TbDroplet, TbWind, TbPackageExport];

export const metadata = {
  title: "Our Process",
  description:
    "How Fabirflex Industries turns raw plastic into ready-to-use recycled material: Collect → Grind → Wash → Dry → Supply, on a complete in-house washing line.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="From plastic waste to ready-to-use material"
        desc="Raw plastic is collected, ground, washed and dried on our complete in-house line — then supplied directly or processed further into recycled granules."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="The washing line"
            title="Five steps, fully in-house"
            desc="Owning the entire line means we control quality at every stage — from intake to dispatch."
          />

          <div className="relative mt-14">
            {/* one continuous timeline line; badges sit on top of it */}
            <span className="absolute left-7 top-12 bottom-12 hidden w-px bg-line sm:block" aria-hidden />

            <div className="space-y-5">
              {PROCESS_STEPS.map((s, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <Reveal key={s.step} delay={i * 0.06}>
                    <div className="group flex items-center gap-5 sm:gap-6">
                      <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-600 text-lg font-bold text-eco-500 shadow-lift transition-transform group-hover:scale-105">
                        {s.step}
                      </div>
                      <div className="flex flex-1 items-center gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors group-hover:border-brand-200 sm:gap-5 sm:p-6">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 sm:h-14 sm:w-14">
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-bold text-ink sm:text-xl">{s.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-4xl border border-eco-300 bg-eco-100/40 p-8 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="text-xl font-bold text-brand-900">Ready for material that's truly ready-to-use?</h3>
                <p className="mt-2 text-sm text-ink-soft">Washed and dried to spec, or processed into granules — your choice.</p>
              </div>
              <Button href="/contact" variant="primary" size="lg" className="shrink-0">Talk to our team</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
