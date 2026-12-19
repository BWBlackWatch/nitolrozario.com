import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CV — Nitol Rozario",
  description:
    "CV of Nitol Vincent Rozario, 3D generalist and CGI artist based near Berlin.",
};

const experience = [
  {
    role: "Lead of Design & Animation",
    org: "Fablecube Studios",
    when: "Feb 2026 – Present",
    where: "Remote (Dhaka, Bangladesh)",
    note: "CGI and animation studio producing commercials and VFX for brands in Bangladesh and abroad.",
    points: [
      "Lead design and animation on CGI commercials for clients such as VUE, bKash and Akij",
      "Build 3D environments, set extensions and product shots, from modeling to final comp",
      "Use GenAI and AI-assisted motion capture to speed up production",
    ],
  },
  {
    role: "3D Generalist (Contract)",
    org: "180RE Agency",
    when: "Jun 2024 – Dec 2026",
    where: "Remote (Toronto, Canada)",
    points: [
      "Developed large-scale CGI proof-of-concepts for fulfillment centers and logistics hubs for enterprise clients",
      "Integrated photorealistic 3D renders into live-action drone footage for project proposals",
      "Designed, rigged and animated automated warehouse machinery in virtual environments to validate logistics workflows before construction",
    ],
  },
  {
    role: "Design Executive",
    org: "Olik Studio",
    when: "Jan 2025 – Jan 2026",
    where: "Full-time · Remote (Dhaka, Bangladesh)",
    points: [
      "Produced 3D product animations and technical explainer videos for industrial brands",
      "Rigged and keyframe-animated objects for cinematic productions and advertisements",
      "Designed environments and spaces for in-house game development and 3D short films",
    ],
  },
  {
    role: "Junior Architect (Intern)",
    org: "Studio Dhaka Ltd.",
    when: "Apr 2023 – Jun 2023",
    points: [
      "Worked with senior architects on massing, facade design and interior spatial planning",
      "Built a custom asset library that cut project setup time by 20%",
    ],
  },
];

const education = [
  {
    role: "M.Sc. Interactive Media",
    org: "Technische Hochschule Brandenburg (Brandenburg University of Applied Sciences)",
    when: "Sep 2026 – Present",
    note: "Focus on real-time 3D, character animation and motion capture, Gaussian splatting, and interactive prototypes with Arduino.",
  },
  {
    role: "Bachelor of Architecture (BArch)",
    org: "Rajshahi University of Engineering & Technology (RUET), Bangladesh",
    when: "2018 – 2022",
  },
];

const skills = [
  "3D animation",
  "Keyframe animation",
  "Rigging",
  "3D modeling",
  "Texturing",
  "Lighting",
  "Compositing",
  "Visual effects",
  "Motion graphics",
  "Product visualization",
  "Architectural visualization",
  "Motion capture (full-body and facial, AI-assisted)",
  "Generative AI for 3D and video",
];

const cvTools = ["Blender", "Unreal Engine", "Gaea", "After Effects", "DaVinci Resolve"];

const languages: [string, string][] = [
  ["Bengali", "Native"],
  ["English", "Full professional"],
  ["German", "Elementary (A1)"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-[color:var(--line-dark)] py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
      <h2 className="label m-0 font-normal">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function CvPage() {
  const linkedin = site.socials.find((s) => s.label === "LinkedIn");
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1100px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
        <header className="pb-10">
          <h1 className="m-0 text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">
            Nitol Vincent Rozario
          </h1>
          <p className="m-0 mt-3 text-[20px]">3D Generalist & CGI Artist</p>
          <p className="m-0 mt-1 text-[16px] text-[color:var(--muted-dark)]">
            Advertising, product & technical animation · GenAI & motion capture
          </p>
          <p className="m-0 mt-4 max-w-[680px] text-[15px] text-[color:var(--muted-dark)]">
            Based near Berlin (Brandenburg an der Havel). Open to Werkstudent and
            full-time roles in Berlin, Potsdam or remote.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              {site.email}
            </a>
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                linkedin.com/in/nitolrozario
              </a>
            )}
          </div>
        </header>

        <Section title="Profile">
          <p className="m-0 max-w-[680px] text-[17px] leading-[1.6]">
            I&rsquo;m a 3D generalist based near Berlin, working across
            advertising, film and technical animation. I trained as an architect
            before moving into CGI, and that background still shapes how I handle
            space, light and composition. I work across the pipeline, from
            modeling and texturing to animation, rendering and compositing, and I
            use GenAI and AI-assisted full-body and facial motion capture in 3D
            and video production.
          </p>
        </Section>

        <Section title="Experience">
          <div className="flex flex-col gap-10">
            {experience.map((e) => (
              <article key={e.org + e.role}>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="m-0 text-[18px] font-medium">
                    {e.role}, <span className="text-[color:var(--muted-dark)]">{e.org}</span>
                  </h3>
                  <span className="label flex-none">{e.when}</span>
                </div>
                {e.where && <p className="label m-0 mt-1">{e.where}</p>}
                {e.note && <p className="m-0 mt-3 text-[15px] text-[#c9c9c4]">{e.note}</p>}
                <ul className="m-0 mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-[1.55] text-[#c9c9c4]">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="flex flex-col gap-8">
            {education.map((e) => (
              <article key={e.role}>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="m-0 text-[18px] font-medium">{e.role}</h3>
                  <span className="label flex-none">{e.when}</span>
                </div>
                <p className="m-0 mt-1 text-[15px] text-[color:var(--muted-dark)]">{e.org}</p>
                {e.note && <p className="m-0 mt-3 text-[15px] text-[#c9c9c4]">{e.note}</p>}
              </article>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-[color:var(--line-dark)] px-3 py-1 text-[14px]"
              >
                {s}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Tools">
          <p className="m-0 text-[16px]">{cvTools.join(" · ")}</p>
        </Section>

        <Section title="Languages">
          <dl className="m-0 grid max-w-[420px] grid-cols-[140px_minmax(0,1fr)] gap-y-2 text-[16px]">
            {languages.map(([l, v]) => (
              <div key={l} className="contents">
                <dt>{l}</dt>
                <dd className="m-0 text-[color:var(--muted-dark)]">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Work">
          <Link href="/#work" className="text-[16px] underline underline-offset-4">
            See selected projects →
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}
