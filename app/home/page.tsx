import Hero from "@/components/blocks/hero";
import Portfolio from "@/components/blocks/portfolio";
export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center gap-12 lg:gap-24">
        <Hero />
        <Portfolio />
      </main>
    );
}