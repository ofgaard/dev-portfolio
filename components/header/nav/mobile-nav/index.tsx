"use client"

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SiLinkedin, SiGithub } from "react-icons/si"




const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button aria-label="Open menu">
          <MenuIcon size={30} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="pl-10">
        <nav className="mt-8 flex flex-col justify-between h-full">
          <ul className="flex flex-col space-y-6 text-xl font-bold">
            <li>
              <SheetTitle> <Link href="/home" onClick={() => setOpen(false)}>Home</Link> </SheetTitle>
            </li>
            <li>
              <Link href="/home/#portfolio" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/home/#bio" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                Profile
              </Link>
            </li>
            <li>
              <Link href="/home/#contact" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
            <li>
              <Link href="/home/#stack" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                Stack
              </Link>
            </li>
          </ul>
            <div className="flex flex-row p-5 justify-end gap-4">
                <Link href="https://www.linkedin.com/in/oliver-fruergaard-656070159/" target="_blank" rel="noopener noreferrer">
        <SiLinkedin size={30} className="transition-transform hover:scale-125 cursor-pointer" />
      </Link>
      <Link href="https://github.com/ofgaard" target="_blank" rel="noopener noreferrer">
        <SiGithub size={30} className="transition-transform hover:scale-125 cursor-pointer" />
      </Link>
            </div>
            
        </nav>
      </SheetContent>

    </Sheet>
  );
};

export default MobileNav;
