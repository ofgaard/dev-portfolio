"use client"

import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"

export default function About() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <section id="bio" className="flex flex-col px-4 py-8 gap-6 items-center w-full">
            <h2 className="text-3xl font-bold text-foreground mb-8">Who am I?</h2>
            <div className="max-w-4xl  text-center leading-relaxed">
          <p>As a journalist turned developer, I draw on a <span className="text-yellow-600 font-bold">strong background in content creation </span> to build user-friendly, no-nonsense web applications with performance and functionality at the core.</p> <br />
          <p>I hold a  <span className="text-yellow-600 font-bold">Master's degree in Communication</span> and spent years working in the Danish news industry at organisations such as DR and Berlingske. This gave me a deep understanding of user behaviour people's interactions with digital products.</p>
                
                <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                    <CollapsibleContent className="space-y-4 mt-4">
                        
                        <p>Building on a lifelong interest in web development, I began self-teaching JavaScript in 2020 through The Odin Project. I focused heavily on fundamentals—core JavaScript, front- and backend development, data structures and algorithms, unit testing, SQL, and project architecture—before moving on to React, Next.js, and more modern tools.</p>
                        <p>I emphasize  <span className="text-yellow-600 font-bold">clean, high-performing, and scalable </span> code, with a strong focus on the single responsibility principle. My current framework of choice is Next.js, most often paired with Supabase.</p>
                    </CollapsibleContent>
                    
                    <CollapsibleTrigger asChild>
                        <Button variant="default" className="mt-6" >
                            {isOpen ? "Read less" : "Read more"}
                        </Button>
                    </CollapsibleTrigger>
                </Collapsible>
            </div>
        </section>
    )
}
