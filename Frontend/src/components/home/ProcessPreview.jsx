import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { PROCESS_STEPS } from "@/config/site";

export default function ProcessPreview() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Our process"
            title="Collect → Grind → Wash → Dry → Supply"
            desc="A complete in-house washing and processing line turns raw plastic waste into clean, ready-to-use recycled material."
          />
          <Button href="/process" variant="outline" size="md" className="shrink-0">
            See the full process
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.07}>
              <div className="relative h-full rounded-3xl border border-line bg-white p-6 transition-colors hover:border-brand-200">
                <div className="text-sm font-bold text-eco-600">{s.step}</div>
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
