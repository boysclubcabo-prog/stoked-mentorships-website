import type { Metadata } from "next";
import ProgramPage from "@/components/ProgramPage";

export const metadata: Metadata = { title: "Private — Stoked Mentorships" };

export default function Private() {
  return (
    <ProgramPage
      content={{
        eyebrow: "1-on-1 · Online · Boys Only",
        title: "Private",
        tagline: "Personalized mentorship, one on one.",
        accent: "teal",
        intro:
          "Private is personalized 1-on-1 mentorship designed to help a young man feel more grounded, confident, and connected to himself. Through real conversation, breathwork, and accountability, we help him build healthy habits, manage emotions, discover his passions, and create lasting momentum in life.",
        details: [
          {
            title: "1-on-1 Sessions",
            body: "Dedicated weekly time with a mentor, tailored entirely to what he's working through — no group, no distractions.",
          },
          {
            title: "Tools, Not Lectures",
            body: "Breathwork, regulation tools, and real conversation — practical tools he can actually use, not just advice.",
          },
          {
            title: "Consistency",
            body: "The same mentor, every session — building the kind of trust that makes real growth possible.",
          },
        ],
        format: [
          { label: "Format", value: "1-on-1 video sessions" },
          { label: "Frequency", value: "Weekly, scheduled around your family" },
          { label: "Ages", value: "Boys, 8–17" },
          { label: "Best for", value: "Boys who want individual, focused support" },
        ],
      }}
    />
  );
}
