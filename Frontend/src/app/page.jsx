import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Divisions from "@/components/home/Divisions";
import ProductsPreview from "@/components/home/ProductsPreview";
import ProcessPreview from "@/components/home/ProcessPreview";
import ChemicalsPreview from "@/components/home/ChemicalsPreview";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Divisions />
      <ProductsPreview />
      <ProcessPreview />
      <ChemicalsPreview />
      <CTASection />
    </>
  );
}
