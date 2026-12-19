import Link from "next/link";
import { getProjects } from "@/lib/getProjects";
import { site } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import Intro from "@/components/Intro";
import CopyEmail from "@/components/CopyEmail";
import Footer from "@/components/Footer";
import LoopMedia from "@/components/LoopMedia";

const skills = [
  "Product animation",
  "CG environments & set extension",
  "Technical explainers",
  "VFX & compositing",
  "Architectural visualization",
];

const tools = ["Blender", "Unreal Engine 5", "Substance", "After Effects", "DaVinci Resolve"];

export default function HomePage() {
  const projects = getProjects();
  const lead = projects[0];

  return (
    <>
      <Intro />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative h-[78vh] min-h-[460px] w-full overflow-hidden bg-[#141414]">
          <LoopMedia loop={lead.loop} poster={lead.featured_image} eager />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-10 md:px-10 md:pb-14">
            <h1 className="m-0 max-w-[900px] text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[64px]">
              Nitol Rozario
            </h1>
            <p className="m-0 mt-3 max-w-[640px] text-[18px] leading-[1.45] text-[#d6d6d1] md:text-[22px]">
              3D artist for product animation, CG environments and VFX.
              Based near Berlin.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-[14px]">
              <Link
                href="/#work"
                className="rounded-full bg-[color:var(--paper)] px-5 py-2.5 font-medium text-[color:var(--ink)]"
              >
                See work
              </Link>
              <Link
                href="/#contact"
                className="rounded-full border border-white/40 px-5 py-2.5"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </section>

        {/* Work grid */}
        <section
          id="work"
          aria-labelledby="work-h"
          className="mx-auto max-w-[1440px] px-5 pb-24 pt-16 md:px-10 md:pt-24"
        >
          <div className="mb-8 flex items-baseline justify-between">
            <h2 id="work-h" className="m-0 text-[28px] font-semibold tracking-[-0.02em]">
              Selected work
            </h2>
            <span className="label">{projects.length} projects</span>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((p) => (
              <Link key={p.id} href={`/work/${p.id}`} className="zoom group block">
                <div
                  className="relative aspect-video overflow-hidden rounded-[4px]"
                  style={{ background: p.cover_color }}
                >
                  <LoopMedia loop={p.loop} poster={p.featured_image} hover />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="m-0 text-[17px] font-medium">{p.title}</h3>
                  <span className="label flex-none">{p.year}</span>
                </div>
                <p className="label m-0 mt-0.5">{p.type}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-labelledby="about-h"
          className="border-t border-[color:var(--line-dark)]"
        >
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-[280px_minmax(0,1fr)] md:px-10 md:py-28">
            <h2 id="about-h" className="m-0 text-[28px] font-semibold tracking-[-0.02em]">
              About
            </h2>
            <div className="flex max-w-[720px] flex-col gap-10">
              <p className="m-0 text-[20px] leading-[1.5] md:text-[22px]">
                I&rsquo;m Nitol Vincent Rozario, a 3D artist trained as an
                architect. I build CG sets, product animation, technical
                explainers and VFX for ad campaigns and brands from Bangladesh
                to Canada. I&rsquo;m now studying Interactive Media (M.Sc.) at
                TH Brandenburg and I&rsquo;m open to full-time and Werkstudent
                roles in Berlin, Potsdam or remote.
              </p>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="label m-0 mb-3 font-normal">What I do</h3>
                  <ul className="m-0 list-none p-0 leading-[1.9]">
                    {skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label m-0 mb-3 font-normal">Tools</h3>
                  <ul className="m-0 list-none p-0 leading-[1.9]">
                    {tools.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-h"
          className="border-t border-[color:var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
            <h2
              id="contact-h"
              className="m-0 max-w-[900px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[56px]"
            >
              Let&rsquo;s work together.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="text-[18px] underline underline-offset-4 md:text-[22px]"
              >
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </div>
          </div>
        </section>
      </main>

      <Footer replay />
    </>
  );
}
