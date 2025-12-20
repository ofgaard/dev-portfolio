import Image from "next/image"
import { ModeToggle } from "@/components/dark-mode-toggle" 
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <section className="flex flex-col-reverse lg:flex-row justify-center gap-16 lg:gap-28 items-center w-full bg-gradient-to-b from-muted/85 to-background px-8 py-20">
            <div className="max-w-lg flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            <h1 className="text-6xl font-bold text-foreground">Oliver<br />Fruergaard</h1>
            <p className="mt-4 text-muted-foreground">Journalist turned fullstack developer with a decade of experience understanding users and telling clear stories. <br /> <br /> I build clean, high-performing web applications with a strong focus on fundamentals, scalability, and user experience. Currently working primarily with Next.js and Supabase.</p>
            <div className="flex gap-2 mt-6">
            <Button className="bg-yellow-600 hover:bg-yellow-700" asChild>
                <a href="">Get in touch</a>
            </Button>
            </div>
            </div>
            <div>
                <Image src="/oliver.jpg" alt="Oliver Fruergaard" width={200} height={200} className="rounded-full object-cover aspect-square grayscale" />
            </div>
        </section>
    )
}