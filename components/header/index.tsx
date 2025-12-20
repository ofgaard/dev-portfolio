import MobileNav from "./nav/mobile-nav"
export default function Header() {
    return (
        <header className="fixed flex bg-background/0 z-50 w-full top-0 left-0 right-0">
            <div className="flex justify-end w-full px-4 py-2 items-center">
                <MobileNav></MobileNav>

            </div>
            
        </header>
    )
}