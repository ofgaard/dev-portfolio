import Image from "next/image"
import { ModeToggle } from "@/components/dark-mode-toggle" 
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <section className="flex flex-col-reverse lg:flex-row justify-center gap-16 lg:gap-28 items-center w-full bg-gradient-to-b from-muted/85 to-background py-20">
            <div className="max-w-lg flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            <h1 className="text-6xl font-bold text-foreground">Oliver<br />Fruergaard</h1>
            <p className="mt-4 text-muted-foreground">Fullstack developer and professional writer specializing in tools for creatives.</p>
            <div className="flex gap-2 mt-6">
            <Button asChild>
                <a href="">Projects</a>
            </Button>
            <Button variant="ghost">Contact</Button>
            </div>
            </div>
            <div>
                <Image src="/oliver.jpg" alt="Oliver Fruergaard" width={200} height={200} className="rounded-full object-cover aspect-square grayscale" />
            </div>
        </section>
    )
}