import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/brotherhood", label: "Brotherhood" },
  { href: "/online-brotherhood", label: "Online Brotherhood" },
  { href: "/private", label: "Private" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo/STOKED LOGOS/header-light.png"
            alt="Stoked Mentorships"
            width={180}
            height={40}
            priority
            className="h-7 w-auto"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-10 tracked-label text-[11px] text-ink/70">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/sign-up"
          className="tracked-label text-[11px] border border-ink px-5 py-2.5 hover:bg-ink hover:text-cream transition-colors"
        >
          Sign Up
        </Link>
      </div>
    </header>
  );
}
