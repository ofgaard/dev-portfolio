import Hero from "@/components/blocks/hero";
import Portfolio from "@/components/blocks/portfolio";
import About from "@/components/blocks/about";
import Stack from "@/components/blocks/stack";
import Contact from "@/components/blocks/contact";

export default function Home() {
    return (
      <main className="flex min-h-screen flex-col items-center gap-4 lg:gap-10">
        <Hero/>


       
          <Portfolio />

          <About />
  


          <Stack />
     

          <Contact />

       
      </main>
    );
}