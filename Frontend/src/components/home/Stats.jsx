import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { STATS } from "@/config/site";

export default function Stats() {
  return (
    <section className="bg-white py-14">
      <Container>
        <div className="grid grid-cols-2 gap-6 rounded-4xl border border-line bg-surface p-8 sm:p-10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-brand-600 sm:text-4xl">{s.value}</div>
                <div className="mt-1.5 text-sm text-muted">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
