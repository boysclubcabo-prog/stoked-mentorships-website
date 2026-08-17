import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SignUpForm from "./SignUpForm";

export const metadata: Metadata = { title: "Sign Up — Stoked Mentorships" };

export default function SignUp() {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto max-w-2xl px-6 py-20">
          <p className="tracked-label text-xs text-rust mb-3">Join The Brotherhood</p>
          <h1 className="font-display text-5xl mb-6">Sign Up</h1>
          <p className="text-ink/70 mb-12">
            Tell us a bit about your son and which program you&apos;re
            interested in — we&apos;ll follow up to get him connected.
          </p>
          <SignUpForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
