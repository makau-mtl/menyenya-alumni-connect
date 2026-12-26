import type { Metadata } from "next";
import { org } from "@/content/site";
import { DraftNote } from "@/components/page-hero";

export const metadata: Metadata = { title: "Code of conduct", description: "How members of the association treat one another, the school and the community." };

// Version recorded with every acceptance (member_declarations.wording_version, "v1" in complete_registration()).
const CODE_VERSION = "v1";

// Interim code under clause 22 of the constitution, built on the principles and values in clause 5.
const sections: { h: string; p: React.ReactNode[] }[] = [
  {
    h: "Why we have a code",
    p: [
      <>Members of the {org.name} share a school, a heritage and a purpose: to stay connected, to support one another and to give back to Menyenya SDA High School. This code sets out how we treat each other while we do that. It applies to every member, official and volunteer, on this platform, in our WhatsApp groups and at our events.</>,
    ],
  },
  {
    h: "What we expect of each other",
    p: [
      <><strong>Respect.</strong> Treat every member with courtesy, whatever their class, background, gender, faith or opinion. Disagree with ideas, never attack people.</>,
      <><strong>Honesty.</strong> Give true information about yourself, including your years at Menyenya. Never misrepresent the association or speak for it unless you are authorised to.</>,
      <><strong>Integrity with money.</strong> Pay only through the association&rsquo;s official channels, never to a personal number. Officials account for every shilling and never mix the association&rsquo;s money with their own.</>,
      <><strong>Privacy.</strong> Use members&rsquo; details only for the association&rsquo;s purposes. Do not share another member&rsquo;s phone number, email or photos without their permission, and never use the member directory for selling or soliciting.</>,
      <><strong>Care for students.</strong> When working with Menyenya students, mentors and volunteers follow the school&rsquo;s rules and safeguarding guidance, and never meet a student alone in private.</>,
      <><strong>Our heritage.</strong> Respect the school&rsquo;s Seventh-day Adventist heritage and the values the association stands for: self-help, mutual responsibility, equality, honesty, openness and social responsibility.</>,
    ],
  },
  {
    h: "What is not acceptable",
    p: [
      <>Harassment, bullying, threats or hate speech; sharing offensive or sexual content; spreading false information about members or the association; using the association for political campaigns or personal business without permission; and any dishonesty with the association&rsquo;s money or records.</>,
    ],
  },
  {
    h: "If something goes wrong",
    p: [
      <>Raise a concern with any official, or write to {org.email}. Concerns are handled fairly and in confidence.</>,
      <>Under clause 22 of the constitution, the Management Committee may set up an ad hoc disciplinary committee to hear a case. Depending on how serious it is, the outcome may be a warning, removal from a group or role, suspension or expulsion. A member is always told what the concern is and has the chance to respond before any decision.</>,
    ],
  },
];

export default function CodeOfConductPage() {
  return (
    <article className="section max-w-3xl pb-16 pt-12 lg:pt-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Code of conduct</h1>
      <p className="mt-3 text-ink-soft">Interim code, version {CODE_VERSION}. Every member accepts it when they register.</p>
      <div className="mt-6">
        <DraftNote>this interim code is for the legal adviser and the committee to confirm before registration opens.</DraftNote>
      </div>
      <div className="mt-10 flex flex-col gap-10">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl font-bold">{s.h}</h2>
            <div className="mt-3 flex flex-col gap-3 text-[1.0625rem] leading-relaxed">
              {s.p.map((x, i) => (
                <p key={i}>{x}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
