import Link from "next/link";
import Logo from "../public/icons/logo"
import LogoMini from "../public/icons/logo_mini"

export default function Header() {


  return (
    <header className="w-full bg-(--background) shadow-md py-6 px-4 md:px-8 border-b border-(--color2)">
      <nav className="flex justify-between items-center">
        <Link href="/" className="">
          <Logo className="w-30 md:w-40 hidden sm:block"/>
          <LogoMini className="block w-10 sm:hidden"/>
        </Link>
        <div className="flex items-center md:gap-1 gap-2">
          <Link
            href="/"
            className="bg-(--color2) text-(--foreground) px-2 md:px-4 py-2 rounded-sm md:bg-(--background) hover:bg-(--color2) transition"
          >
            Home
          </Link>
          <Link href="/collections" className="bg-(--color2) text-(--foreground) px-2 md:px-4 py-2 rounded-sm md:bg-(--background) hover:bg-(--color2) transition">
            Collections
          </Link>
        </div>
      </nav>
    </header>
  );
}
