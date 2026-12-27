import Link from "next/link";
import { getArchvizProjects, getWorkProjects, type Project } from "@/lib/getProjects";
import { site } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import Intro from "@/components/Intro";
import ScrollToSection from "@/components/ScrollToSection";
import CopyEmail from "@/components/CopyEmail";
import Footer from "@/components/Footer";
import LoopMedia from "@/components/LoopMedia";
import ShowreelButton from "@/components/ShowreelButton";
import PersonalWork, { type Artwork } from "@/components/PersonalWork";
import { projectsData } from "@/data/projects";

// Link preview (WhatsApp, Messenger, LinkedIn) for the home page only.
const services = [
  "Product animation",
  "CG environments and set extension",
  "Technical explainers",
  "VFX and compositing",
  "Architectural visualization",
];

const tools = ["Blender", "Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Higgsfield (Kling, Seedance)", "Nano Banana", "SynthEyes", "Gaea", "DaVinci Resolve"];

type Reel = {
  title: string;
  loop: string;
  poster: string;
  length: string;
  role: string;
  platforms: { name: string; plays: string; link: string }[];
};

function Card({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <Link href={`/work/${p.id}`} className="group block">
      <div
        className="relative aspect-video overflow-hidden bg-[color:var(--frame)]"
        style={{ background: p.cover_color }}
      >
        <LoopMedia loop={p.loop} poster={p.featured_image} hover />
      </div>
      <div className="mt-3.5 flex items-baseline justify-between gap-6">
        <h3 className={`heading m-0 ${large ? "text-[25px]" : "text-[20px]"}`}>{p.title}</h3>
        <span className="label flex-none">{p.year}</span>
      </div>
      <p className="m-0 mt-1 text-[15px] text-[color:var(--muted-dark)]">{p.subtitle}</p>
      {p.award && <p className="label m-0 mt-2">Award: {p.award}</p>}
    </Link>
  );
}

export default function HomeView({ section }: { section?: string }) {
  const projects = getWorkProjects();
  const archviz = getArchvizProjects();
  const featured = projects.slice(0, 2);
  const rest = projects.slice(2);

  return (
    <>
      <Intro skip={!!section} />
      {section && <ScrollToSection />}
      <SiteHeader />

      <main id="main">
        {/* Hero: a cut-down reel of the work */}
        <section className="relative h-[calc(100svh-64px)] min-h-[520px] w-full overflow-hidden bg-black">
          <LoopMedia loop="/media/reel-loop.mp4" poster="/media/reel-poster.jpg" eager controls />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/0"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-10 md:px-10 md:pb-14">
            <h1 className="display m-0 text-[clamp(48px,8.6vw,140px)]">
              Nitol Vincent
              <br />
              Rozario
            </h1>
            <p className="m-0 mt-5 max-w-[34ch] text-[20px] leading-[1.4] md:text-[25px]">
              3D artist for product films, CG environments and VFX, based in
              Berlin.
            </p>
            <ShowreelButton src="/media/showreel.mp4" poster="/media/showreel-poster.jpg" />
          </div>
        </section>

        {/* Work */}
        <section
          id="work"
          aria-labelledby="work-h"
          className="mx-auto max-w-[1440px] px-5 pb-28 pt-20 md:px-10 md:pt-28"
        >
          <h2 id="work-h" className="heading m-0 mb-10 text-[31px] md:text-[39px]">
            Work
          </h2>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {featured.map((p) => (
              <Card key={p.id} p={p} large />
            ))}
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
        </section>

        {/* Socials */}
        <section
          id="social"
          aria-labelledby="social-h"
          className="border-t border-[color:var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 md:px-10 md:pt-28">
            <h2 id="social-h" className="heading m-0 text-[31px] md:text-[39px]">
              Socials &amp; Reels
            </h2>
            <p className="m-0 mb-10 mt-3 max-w-[60ch] text-[17px] text-[color:var(--muted-dark)]">
              Reels and videos for social media in vertical format.
              <br />
              Over 300 million views for clients like bKash, Akij and Shahjalal, across Facebook, TikTok
              and Instagram.
            </p>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-5 gap-y-10 p-0 sm:grid-cols-4">
              {((projectsData as { social?: Reel[] }).social ?? []).map((r) => (
                <li key={r.platforms[0].link}>
                  <a href={r.platforms[0].link} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--frame)]">
                      <LoopMedia loop={r.loop} poster={r.poster} hover />
                    </div>
                    <h3 className="heading m-0 mt-3 text-[17px]">{r.title}</h3>
                  </a>
                  <p className="m-0 mt-1 text-[14px] text-[color:var(--muted-dark)]">
                    {r.role} · {r.length}
                  </p>
                  <ul className="m-0 mt-2 list-none p-0 text-[14px]">
                    {r.platforms.map((pl) => (
                      <li key={pl.name}>
                        <a href={pl.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {pl.name} · {pl.plays} views ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Architectural visualizations */}
        {archviz.length > 0 && (
          <section
            id="archviz"
            aria-labelledby="archviz-h"
            className="border-t border-[color:var(--line-dark)]"
          >
            <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-20 md:px-10 md:pt-28">
              <h2 id="archviz-h" className="heading m-0 mb-10 text-[31px] md:text-[39px]">
                Architectural Visualizations
              </h2>
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                {archviz.map((p) => (
                  <Card key={p.id} p={p} />
                ))}
              </div>
              <div className="mt-16">
                <PersonalWork
                  items={(projectsData as { archviz_gallery?: Artwork[] }).archviz_gallery ?? []}
                  captions={false}
                />
              </div>
            </div>
          </section>
        )}

        {/* Personal work */}
        <section
          id="personal"
          aria-labelledby="personal-h"
          className="border-t border-[color:var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 md:px-10 md:pt-28">
            <h2 id="personal-h" className="heading m-0 text-[31px] md:text-[39px]">
              Personal Artworks
            </h2>
            <p className="m-0 mb-10 mt-3 max-w-[60ch] text-[17px] text-[color:var(--muted-dark)]">
              Environments and characters I make for myself.
            </p>
            <PersonalWork items={(projectsData as { personal?: Artwork[] }).personal ?? []} />
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-h" className="border-t border-[color:var(--line-dark)]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:px-10 md:py-32">
            <h2 id="about-h" className="heading m-0 text-[31px] md:text-[39px]">
              About
            </h2>
            <div className="flex flex-col gap-12">
              <p className="m-0 max-w-[60ch] text-[20px] leading-[1.55] md:text-[22px]">
                I&rsquo;m Nitol Vincent Rozario, a 3D artist who trained as an
                architect. I build CG sets, product animation, technical
                explainers and VFX for ad campaigns and brands. I&rsquo;m now studying Interactive Media (M.Sc.) at TH
                Brandenburg, and I&rsquo;m open to full-time and Werkstudent
                roles in Berlin, Potsdam or remote.
              </p>
              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <h3 className="m-0 mb-3 text-[15px] font-normal text-[color:var(--muted-dark)]">
                    What I do
                  </h3>
                  <ul className="m-0 list-none p-0 text-[17px] leading-[1.9]">
                    {services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="m-0 mb-3 text-[15px] font-normal text-[color:var(--muted-dark)]">
                    Tools
                  </h3>
                  <ul className="m-0 list-none p-0 text-[17px] leading-[1.9]">
                    {tools.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href="/cv" className="self-start text-[17px] underline underline-offset-[6px]">
                Read my CV
              </Link>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-h" className="border-t border-[color:var(--line-dark)]">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <h2 id="contact-h" className="display m-0 text-[clamp(44px,7vw,104px)]">
              Let&rsquo;s make
              <br />
              something.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${site.email}`}
                className="text-[20px] text-[color:var(--red)] underline decoration-[color:var(--red)] underline-offset-[6px] md:text-[25px]"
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
