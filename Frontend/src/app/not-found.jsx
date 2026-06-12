import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-immersive flex min-h-screen items-center text-white">
      <Container className="text-center">
        <span className="text-7xl font-bold text-eco-500 sm:text-8xl">404</span>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">
          The page you're looking for doesn't exist or has moved. Let's get you back to recycling.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/" variant="accent" size="lg">Back home</Button>
          <Button href="/products" variant="outline" size="lg" className="border-white/25 bg-white/5 text-white hover:bg-white/10">
            View products
          </Button>
        </div>
      </Container>
    </section>
  );
}
