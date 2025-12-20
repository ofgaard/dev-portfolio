
import Link from "next/link";

const Nav = () => {
  return <nav className="hidden lg:flex">
    <ul className='flex space-x-10'>
      <li>
        <Link href="/home/#portfolio" className="hover:text-muted-foreground">Projects</Link>
      </li>
      <li>
        <Link href="/home/#bio" className="hover:text-muted-foreground">Profile</Link>
      </li>
      <li>
        <Link href="/home/#contact" className="hover:text-muted-foreground">Contact</Link>
      </li>
      <li>
        <Link href="/home/#stack" className="hover:text-muted-foreground">Stack</Link>
      </li>
    </ul>
  </nav>;
}

export default Nav;