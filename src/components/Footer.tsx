import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <Image
            src="/logo/STOKED LOGOS/stoked m yellow.png"
            alt="Stoked Mentorships"
            width={520}
            height={200}
            className="h-10 w-auto mb-3"
          />
          <p className="mt-2 text-sm text-cream/70 max-w-xs">
            Helping boys grow strong, focused, and capable — through movement,
            creativity, and real conversations.
          </p>
        </div>

        <div className="tracked-label text-xs space-y-3">
          <p className="text-cream/50">Program</p>
          <div className="flex flex-col gap-2 normal-case text-sm font-normal tracking-normal">
            <Link href="/brotherhood" className="hover:text-gold">Brotherhood</Link>
            <Link href="/online-brotherhood" className="hover:text-gold">Online Brotherhood</Link>
            <Link href="/private" className="hover:text-gold">Private</Link>
            <Link href="/sign-up" className="hover:text-gold">Sign Up</Link>
          </div>
        </div>

        <div className="tracked-label text-xs space-y-3">
          <p className="text-cream/50">Connect</p>
          <div className="flex flex-col gap-2 normal-case text-sm font-normal tracking-normal">
            <a
              href="https://instagram.com/stoked.mentorships"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              @stoked.mentorships
            </a>
            <p className="text-cream/70">San José del Cabo, Baja California Sur</p>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Stoked Mentorships. All rights reserved.
      </div>
    </footer>
  );
}
