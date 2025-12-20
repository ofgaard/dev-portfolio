import { SiLinkedin, SiGithub } from "react-icons/si"
import Link from "next/link"
import { ModeToggle } from "../dark-mode-toggle"

export default function Sidebar() {
    return (
        <aside className="hidden h-full lg:flex flex-col justify-center fixed top-0 gap-5 pl-4 left-0 z-100">
      <Link href="https://www.linkedin.com/in/oliver-fruergaard-656070159/" target="_blank" rel="noopener noreferrer">
        <SiLinkedin size={30} className="transition-transform hover:scale-125 cursor-pointer" />
      </Link>
      <Link href="https://github.com/ofgaard" target="_blank" rel="noopener noreferrer">
        <SiGithub size={30} className="transition-transform hover:scale-125 cursor-pointer" />
      </Link>
      <div className="mt-5">
      <ModeToggle></ModeToggle>
      </div>
     </aside>
    )
}