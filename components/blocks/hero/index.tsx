import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <section className="flex flex-col-reverse lg:flex-row justify-center lg:gap-28 items-center w-full md:gap-16 px-8 py-20">
            <div className="max-w-lg flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            <h1 className="text-3xl md:text-6xl font-extrabold text-foreground">Oliver<br className="hidden lg:inline" /> Fruergaard</h1>
            <p className="mt-4 text-muted-foreground">Copenhagen-based Journalist turned fullstack developer with a decade of experience understanding users and telling clear stories. <br /> <br /> I build clean, high-performing web applications with a strong focus on scalability and UX.</p>
            <p className="text-muted-foreground">I work in JavasScript with <span className="font-bold">Next.JS</span> as my framework of choice.</p>
            <div className="flex gap-2 mt-6">
            <Button className="bg-accent-foreground hover:bg-yellow-700 " asChild>
               <Link href="/home/#contact">Get in touch</Link>
            </Button>
            </div>
            </div>
            <div>
                <Image src="/oliver.jpg" alt="Oliver Fruergaard" width={200} height={200} className="rounded-full object-cover md:scale-100 scale-65 aspect-square grayscale" />
            </div>
        </section>
    )
}