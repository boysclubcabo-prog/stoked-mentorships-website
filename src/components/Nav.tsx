import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/brotherhood", label: "Brotherhood" },
  { href: "/online-brotherhood", label: "Online Brotherhood" },
  { href: "/private", label: "Private" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink/10">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo/STOKED LOGOS/header-dark.png"
            alt="Stoked Mentorships"
            width={180}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-8 tracked-label text-xs text-ink/80">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-rust transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/sign-up"
          className="tracked-label text-xs bg-ink text-cream px-5 py-3 rounded-full hover:bg-rust transition-colors"
        >
          Sign Up
        </Link>
      </div>
    </header>
  );
}
