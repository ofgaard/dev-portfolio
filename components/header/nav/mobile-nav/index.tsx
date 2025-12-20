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



const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <div className="md:hidden">
      <SheetTrigger asChild>
        <button aria-label="Open menu">
          <MenuIcon size={30} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="pl-10">
        <nav className="mt-8">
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
              <Link href="/#" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                My Story
              </Link>
            </li>
            <li>
              <Link href="/#" className="hover:text-muted-foreground" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </SheetContent>
      </div>
    </Sheet>
  );
};

export default MobileNav;
