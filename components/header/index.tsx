import { SmileIcon } from "lucide-react"
import { ModeToggle } from "../dark-mode-toggle"
import MobileNav from "./nav/mobile-nav"
import Nav from "./nav"
export default function Header() {
    return (
        <header className="fixed flex bg-background/0 z-50 w-full top-0 left-0 right-0">
            <div className="flex justify-between w-full px-4 py-2 items-center">
                <ModeToggle></ModeToggle>
                <Nav></Nav>
                <MobileNav></MobileNav>

            </div>
            
        </header>
    )
}