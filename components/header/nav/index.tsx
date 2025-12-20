
import Link from "next/link";

const Nav = () => {
  return <nav className="hidden md:flex">
    <ul className='flex space-x-10'>
      <li>
        <Link href="/home/#portfolio" className="hover:text-muted-foreground">Projects</Link>
      </li>
      <li>
        <Link href="/#press" className="hover:text-muted-foreground">Press & Communication</Link>
      </li>
      <li>
        <Link href="/profile" className="hover:text-muted-foreground">Profile</Link>
      </li>
    </ul>
  </nav>;
}

export default Nav;