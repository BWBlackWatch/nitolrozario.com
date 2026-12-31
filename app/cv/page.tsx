import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import DownloadCv from "@/components/DownloadCv";

export const metadata: Metadata = {
  title: "CV — Nitol Vincent Rozario",
  description:
    "CV of Nitol Vincent Rozario, 3D generalist and creative content designer based in Berlin.",
};

// Text source: Nitol's final PDF CV. Keep the wording in step with it (the phone number stays off the site).
const experience = [
  {
    role: "Lead of Design & Animation",
    org: "Fablecube Studios",
    when: "Feb 2026 – Present",
    where: "Full-time · Dhaka, Bangladesh",
    note: "CGI and animation studio producing commercials and VFX for brands in Bangladesh and abroad.",
    points: [
      "Create CGI commercials for brand clients such as VUE, bKash and Akij",
      "Build 3D environments, set extensions and product shots, from modeling to final comp",
      "Edited vertical reels for brand clients, reaching over 300 million views across Facebook, TikTok and Instagram",
      "Use AI to speed up production: 3D previz to guide video generation (Higgsfield), plus body and facial motion capture",
    ],
  },
  {
    role: "Design Executive",
    org: "Olik Studio",
    when: "Jan 2025 – Jan 2026",
    where: "Full-time · Dhaka, Bangladesh",
    points: [
      "Produced technical explainer videos and 3D product animations that explain processes for industrial brands",
      "Rigged and keyframe-animated objects for cinematic productions and advertisements, and designed environments for in-house game development and 3D short films",
    ],
  },
  {
    role: "3D Generalist",
    org: "180RE AGENCY",
    when: "Jun 2024 – Jan 2026",
    where: "Contract · Toronto, Ontario, Canada · Remote",
    points: [
      "Developed large-scale CGI proof-of-concepts for enterprise fulfillment centers and distribution hubs, integrating photorealistic 3D renders into live-action drone footage",
      "Designed, rigged, and animated automated warehouse machinery within virtual environments to validate logistical workflows prior to construction",
    ],
  },
  {
    role: "Junior Architect (Intern)",
    org: "Studio Dhaka Ltd.",
    when: "Apr 2023 – Jun 2023",
    points: [
      "Collaborated with senior architects to refine massing, facade design, and interior spatial planning",
    ],
  },
];

const education = [
  {
    role: "Master of Science, Interactive Media",
    org: "Brandenburg University of Applied Sciences",
    when: "Sep 2026 – Present",
    where: "Brandenburg an der Havel, Germany",
  },
  {
    role: "Bachelor of Architecture (BArch)",
    org: "Rajshahi University of Engineering & Technology",
    when: "2018 – Jan 2025",
    where: "Rajshahi, Bangladesh",
  },
];

const skills: [string, string][] = [
  ["3D", "3D Modeling, 3D Animation, Product Visualization, Environment Art, Set Extensions, Lighting, Motion Capture"],
  ["Video & Design", "Video Editing, Motion Graphics, Compositing, Explainer Videos, Social Media Content, Advertising Campaigns, Graphic Design"],
  ["AI", "Generative AI, AI-Assisted Design, MCP (connecting AI to creative tools), ComfyUI"],
  ["Tools", "Blender, Photoshop, Illustrator, Premiere Pro, After Effects, Higgsfield (Kling, Seedance), Nano Banana, Claude, ChatGPT, Gaea, DaVinci Resolve"],
];

const languages: [string, string][] = [
  ["Bengali", "Native or bilingual proficiency"],
  ["English", "Full professional proficiency (IELTS 8)"],
  ["German", "Elementary (A1 completed, starting A2)"],
];

function Section({ title, label, children }: { title?: string; label?: string; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="grid gap-4 border-t border-[color:var(--line-dark)] py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
      {title && <h2 className="m-0 text-[15px] font-normal text-[color:var(--muted-dark)]">{title}</h2>}
      <div className={`min-w-0 ${title ? "" : "md:col-span-2"}`}>{children}</div>
    </section>
  );
}

export default function CvPage() {
  const linkedin = site.socials.find((s) => s.label === "LinkedIn");
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1100px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
        <header className="pb-10">
          <h1 className="display m-0 text-[clamp(44px,6vw,76px)]">
            Nitol Vincent Rozario
          </h1>
          <p className="m-0 mt-3 text-[20px]">3D Generalist & Creative Content Designer</p>
          <p className="m-0 mt-1 text-[16px] text-[color:var(--muted-dark)]">
            Advertising, Product & Technical Animation · GenAI & Motion Capture
          </p>
          <div className="mt-5 flex flex-col items-start gap-6 md:flex-row md:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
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
            <DownloadCv />
          </div>
        </header>

        <Section label="About">
          <div className="justify-text flex flex-col gap-4 text-[17px] md:text-[20px] leading-[1.6]">
            <p className="m-0">
              I&rsquo;m a 3D generalist and creative content designer based in
              Berlin. I make TV commercials, social media reels and technical
              explainer videos, from 3D modeling and animation to the final edit,
              using AI where it helps. My training as an architect taught me to
              understand what clients need, and it shapes how I approach design
              and composition.
            </p>
            <p className="m-0">
              I&rsquo;m doing an M.Sc. in Interactive Media at TH Brandenburg and
              looking for working student or{" "}
              <span className="whitespace-nowrap">part-time</span> roles.
            </p>
          </div>
        </Section>

        <Section title="Experience">
          <div className="flex flex-col gap-10">
            {experience.map((e) => (
              <article key={e.org + e.role}>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="heading m-0 text-[20px]">
                    {e.role}, <span className="text-[color:var(--muted-dark)]">{e.org}</span>
                  </h3>
                  <span className="label flex-none">{e.when}</span>
                </div>
                {e.where && <p className="label m-0 mt-1">{e.where}</p>}
                {e.note && <p className="justify-text m-0 mt-3 text-[15px] text-[#c9c9c4]">{e.note}</p>}
                <ul className="justify-text m-0 mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-[1.55] text-[#c9c9c4]">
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
                  <h3 className="heading m-0 text-[20px]">{e.role}</h3>
                  <span className="label flex-none">{e.when}</span>
                </div>
                <p className="m-0 mt-1 text-[15px] text-[color:var(--muted-dark)]">{e.org}</p>
                <p className="label m-0 mt-1">{e.where}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Award">
          <article>
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
              <h3 className="heading m-0 text-[20px]">
                Bronze, Film Craft, 14th Commward: Funtastic – Funtastic Hebby Energy
              </h3>
              <span className="label flex-none">Nov 2025</span>
            </div>
            <p className="m-0 mt-1 text-[15px] text-[color:var(--muted-dark)]">
              Issued by Bangladesh Brand Forum (Commward) · TV commercial for Akij Bakers
            </p>
          </article>
        </Section>

        <Section title="Volunteering">
          <h3 className="heading m-0 text-[20px]">Totally &ldquo;Democratic&rdquo; Art Community</h3>
          <p className="justify-text m-0 mt-3 text-[15px] text-[#c9c9c4]">
            Help arrange and organize quarterly meetups for the largest community of 3D artists in Bangladesh
          </p>
        </Section>

        <Section title="Skills">
          <dl className="m-0 grid gap-x-6 gap-y-3 text-[16px] leading-[1.6] md:grid-cols-[140px_minmax(0,1fr)]">
            {skills.map(([group, list]) => (
              <div key={group} className="md:contents">
                <dt>{group}</dt>
                <dd className="m-0 text-[color:var(--muted-dark)]">{list}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Languages">
          <dl className="m-0 grid max-w-[560px] grid-cols-[140px_minmax(0,1fr)] gap-y-2 text-[16px]">
            {languages.map(([l, v]) => (
              <div key={l} className="contents">
                <dt>{l}</dt>
                <dd className="m-0 text-[color:var(--muted-dark)]">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Work">
          <div className="flex flex-col items-start gap-6 md:flex-row md:justify-between">
            <Link href="/work" className="text-[16px] underline underline-offset-4">
              See the projects
            </Link>
            <DownloadCv />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
