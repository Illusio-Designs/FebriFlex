import Container from "./Container";
import Reveal from "./Reveal";

// Compact dark hero for inner pages — consistent with the immersive home.
export default function PageHero({ eyebrow, title, desc, children }) {
  return (
    <section className="bg-immersive pb-16 pt-32 text-white sm:pt-36">
      <Container>
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-eco-300">
                {eyebrow}
              </span>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl">{title}</h1>
          </Reveal>
          {desc && (
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{desc}</p>
            </Reveal>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
