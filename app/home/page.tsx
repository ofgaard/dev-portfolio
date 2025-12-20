import Hero from "@/components/blocks/hero";
import Portfolio from "@/components/blocks/portfolio";
import About from "@/components/blocks/about";
import Stack from "@/components/blocks/stack";
import Contact from "@/components/blocks/contact";
import ScrollReveal from "@/components/scroll-reveal";

export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center gap-4 lg:gap-10">
        <Hero />
        <ScrollReveal className="w-full">
          <Portfolio />
        </ScrollReveal>
        <ScrollReveal delay={100} className="w-full">
          <About />
        </ScrollReveal>
        <ScrollReveal delay={200} className="w-full">
          <Stack />
        </ScrollReveal>
        <ScrollReveal delay={300} className="w-full">
          <Contact />
        </ScrollReveal>
       
      </main>
    );
}