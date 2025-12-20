import Hero from "@/components/blocks/hero";
import Portfolio from "@/components/blocks/portfolio";
import About from "@/components/blocks/about";
export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center gap-4 lg:gap-24">
        <Hero />
        <About />
        <Portfolio />
      </main>
    );
}