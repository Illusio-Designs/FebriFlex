import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { GRANULES } from "@/config/site";

export default function ProductsPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Recycled granules"
          title="Ready-to-use granules for manufacturing"
          desc="Produced on our own line and supplied directly to straps, furniture, toy, injection-moulding and general plastic-processing industries."
          className="mx-auto"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GRANULES.map((g, i) => (
            <Reveal key={g.code} delay={i * 0.08}>
              <div className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-lift transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <Badge tone="eco">{g.code}</Badge>
                <h3 className="mt-4 text-lg font-bold text-ink">{g.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{g.desc}</p>
                <div className="mt-5 h-1 w-10 rounded-full bg-eco-500 transition-all duration-300 group-hover:w-16" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/products" variant="primary" size="lg">View all products</Button>
        </div>
      </Container>
    </section>
  );
}
