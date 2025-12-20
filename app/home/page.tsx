import Hero from "@/components/blocks/hero";
import Portfolio from "@/components/blocks/portfolio";
import About from "@/components/blocks/about";
import Stack from "@/components/blocks/stack";
export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center gap-4 lg:gap-10">
        <Hero />
                <About />
                 <Stack />
         <Portfolio />
       
      </main>
    );
}