"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroCanvas from "@/components/three/HeroCanvas";
import { COMPANY } from "@/config/site";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.21, 0.5, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-immersive text-white">
      {/* faint grid + glow accents */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)] bg-grid" />

      <Container className="relative grid min-h-[92vh] items-center gap-8 pb-16 pt-32 lg:grid-cols-2 lg:gap-4 lg:pt-28">
        {/* Copy */}
        <div className="relative z-10">
          <motion.span
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-eco-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-eco-500" />
            {COMPANY.location}
          </motion.span>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Recycle.
            <br />
            Reprocess.
            <br />
            <span className="text-eco-500 text-glow">Reuse.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Morbi-based manufacturer of recycled plastic granules, washed
            materials and food-grade PET products — plus direct industrial
            chemical trading across India.
          </motion.p>

          <motion.div
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="/products" variant="accent" size="lg">
              Explore Products <FiArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={`https://wa.me/${COMPANY.whatsapp}`}
              variant="outline"
              size="lg"
              className="border-white/25 bg-white/5 text-white hover:border-eco-500 hover:bg-white/10"
            >
              <FaWhatsapp className="h-5 w-5 text-eco-500" /> WhatsApp Us
            </Button>
          </motion.div>

          {/* division pills */}
          <motion.div
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap gap-2"
          >
            {["Plastic Recycling", "Granule Manufacturing", "PET Products", "Chemical Trading"].map((t) => (
              <span key={t} className="rounded-pill border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75">
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative h-[360px] sm:h-[460px] lg:h-[640px]"
        >
          <HeroCanvas />
        </motion.div>
      </Container>

      {/* bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#03031f]" />
    </section>
  );
}
