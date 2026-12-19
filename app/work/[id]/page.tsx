/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects, getProjectById } from "@/lib/getProjects";
import { pad2, youTubeId } from "@/lib/site";
import Film from "@/components/Film";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getProjectById(id);
  if (!p) return {};
  return {
    title: `${p.title} — NVR`,
    description: `${p.subtitle}. ${p.role}.`,
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[id]">) {
  const { id } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const videoId = youTubeId(p.link);
  const slides = p.slides ?? [];
  const brief = slides[0]?.description;
  const stills = slides.slice(1);

  const facts: [string, string][] = [
    ["Client", p.client],
    ["Role", p.role],
    ["Type", p.type],
    ["Year", String(p.year)],
  ];

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3 py-7">
          <Link href="/" className="text-[18px] font-semibold tracking-[-0.03em]">
            NVR
          </Link>
          <nav aria-label="Main" className="flex gap-7">
            <Link href="/#work">Work</Link>
            <Link href="/#info" className="text-[color:var(--muted-dark)]">
              About
            </Link>
            <Link href="/#info" className="text-[color:var(--muted-dark)]">
              Contact
            </Link>
          </nav>
        </header>

        <main>
          <section className="pb-12 pt-16 md:pt-24">
            <Link href="/#work" className="text-[13px] text-[color:var(--muted-dark)]">
              ← All work
            </Link>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
              <h1 className="m-0 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[56px]">
                {p.title}
              </h1>
              <span className="text-[13px] text-[color:var(--muted-dark)]">
                {pad2(index + 1)} / {pad2(projects.length)}
              </span>
            </div>
          </section>

          <dl className="m-0 mb-12 grid grid-cols-2 gap-6 border-t border-[color:var(--line-dark)] pt-4 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] text-[color:var(--muted-dark)]">{k}</dt>
                <dd className="m-0 mt-1">{v}</dd>
              </div>
            ))}
          </dl>

          <figure className="m-0 mb-4">
            {p.film || videoId ? (
              <Film src={p.film} videoId={videoId} poster={p.featured_image} title={p.title} />
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-[2px] bg-[#1e1e1e]">
                {p.featured_image && (
                  <img
                    src={p.featured_image}
                    alt={p.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            )}
            <figcaption className="mt-3 flex justify-between text-[13px] text-[color:var(--muted-dark)]">
              <span>{p.film || videoId ? "Final film" : p.subtitle}</span>
              {p.link && !p.film && (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  Watch on YouTube ↗
                </a>
              )}
            </figcaption>
          </figure>

          {brief && (
            <section className="flex flex-col gap-4 py-20 md:flex-row md:gap-8">
              <h2 className="m-0 text-[13px] font-medium text-[color:var(--muted-dark)] md:flex-[0_0_280px]">
                Brief
              </h2>
              <p className="m-0 max-w-[620px] flex-1 text-[20px] leading-[1.45]">
                {brief}
              </p>
            </section>
          )}

          {(p.extra_films?.length ?? 0) > 0 && (
            <section aria-label="More films" className="pt-12">
              <div className="mb-6 flex justify-between border-t border-[color:var(--line-dark)] pt-4 text-[13px] text-[color:var(--muted-dark)]">
                <span>More films</span>
                <span>{p.extra_films!.length}</span>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {p.extra_films!.map((f) => (
                  <figure key={f.src} className="m-0">
                    <Film src={f.src} poster={f.poster} title={`${p.title}: ${f.title}`} />
                    <figcaption className="mt-3 text-[13px] text-[color:var(--muted-dark)]">
                      {f.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {(p.stills?.length ?? 0) > 0 && (
            <section aria-label="Stills" className="pt-12">
              <div className="mb-6 flex justify-between border-t border-[color:var(--line-dark)] pt-4 text-[13px] text-[color:var(--muted-dark)]">
                <span>Stills</span>
                <span>{p.stills!.length}</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {p.stills!.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${p.title}, still ${i + 1}`}
                    loading="lazy"
                    className={`w-full rounded-[2px] bg-[#1e1e1e] ${
                      i === 0 && p.stills!.length % 2 === 1 ? "md:col-span-2" : ""
                    }`}
                  />
                ))}
              </div>
            </section>
          )}

          {stills.length > 0 && (
            <section aria-label="Process" className="pb-24 pt-12">
              <div className="mb-8 flex justify-between border-t border-[color:var(--line-dark)] pt-4 text-[13px] text-[color:var(--muted-dark)]">
                <span>Process</span>
                <span>
                  {stills.length} {stills.length === 1 ? "note" : "notes"}
                </span>
              </div>
              <div className="flex flex-col gap-16">
                {stills.map((s, i) => (
                  <article
                    key={i}
                    className="flex flex-col gap-4 md:flex-row md:gap-8"
                  >
                    <div className="md:flex-[0_0_280px]">
                      <p className="m-0 text-[13px] text-[color:var(--muted-dark)]">
                        {pad2(i + 1)} {s.subtitle}
                      </p>
                      {s.title && (
                        <h3 className="m-0 mt-1 text-[17px] font-medium">{s.title}</h3>
                      )}
                    </div>
                    {s.description && (
                      <p className="m-0 max-w-[620px] flex-1 leading-[1.6] text-[#c9c9c4]">
                        {s.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          <Link
            href={`/work/${next.id}`}
            className="flex flex-col gap-2 border-t border-[color:var(--line-dark)] pb-[120px] pt-8 md:flex-row md:items-baseline md:justify-between"
          >
            <span className="text-[13px] text-[color:var(--muted-dark)]">Next project</span>
            <span className="text-[24px] font-medium tracking-[-0.02em] md:text-[32px]">
              {pad2(((index + 1) % projects.length) + 1)} {next.title} →
            </span>
          </Link>
        </main>
      </div>
      <Footer />
    </>
  );
}
