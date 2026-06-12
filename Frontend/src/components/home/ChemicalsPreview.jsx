import { TbFlask2 } from "react-icons/tb";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { CHEMICALS } from "@/config/site";

export default function ChemicalsPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Division 04 — Chemical trading"
              title="Industrial chemicals, manufacturer-direct"
              desc="Fabirflex trades key industrial chemicals, supplying directly from manufacturers to end-users in bulk or bags — reliable grades, dependable loading."
            />
            <Button href="/chemical-trading" variant="primary" size="lg" className="mt-8">
              View chemical range
            </Button>
          </div>

          <div className="grid gap-3">
            {CHEMICALS.map((c, i) => (
              <Reveal key={c.no} delay={i * 0.06}>
                <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-all hover:translate-x-1 hover:border-brand-200">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <TbFlask2 className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-ink">{c.name}</div>
                    <div className="text-xs text-muted">{c.grade}</div>
                  </div>
                  <span className="hidden shrink-0 rounded-pill border border-line bg-white px-3 py-1 text-xs text-ink-soft sm:block">
                    {c.supply}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
