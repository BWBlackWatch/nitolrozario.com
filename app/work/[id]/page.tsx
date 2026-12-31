/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects, getProjectById } from "@/lib/getProjects";
import { youTubeId } from "@/lib/site";
import Film from "@/components/Film";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";

// Unknown ids still 404 via notFound(); known ones render on demand if the
// prerendered copy is not in the Worker cache.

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
    title: `${p.title} — Nitol Vincent Rozario`,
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
  const featured = slides.slice(1).filter((s) => s.featured);
  const stills = slides.slice(1).filter((s) => !s.featured);

  const facts: [string, string][] = [
    ["Client", p.client],
    ["Role", p.role],
    ["Type", p.type],
    ["Year", String(p.year)],
    ...(p.award ? ([["Award", p.award]] as [string, string][]) : []),
  ];

  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">

        <main id="main">
          <section className="pb-12 pt-12 md:pt-16">
            <Link href="/work" className="text-[13px] text-[color:var(--muted-dark)]">
              All work
            </Link>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <h1 className="display m-0 text-[clamp(44px,6vw,76px)]">
                  {p.title}
                </h1>
                <p className="m-0 mt-2 text-[17px] text-[color:var(--muted-dark)]">{p.subtitle}</p>
              </div>
            </div>
          </section>

          <dl className="m-0 mb-12 grid grid-cols-1 gap-5 border-t sm:grid-cols-2 border-[color:var(--line-dark)] pt-4 md:grid-cols-4">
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
              {videoId && (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  Watch on YouTube
                </a>
              )}
            </figcaption>
          </figure>

          {brief && (
            <section className="flex flex-col gap-4 py-20 md:flex-row md:gap-8">
              <h2 className="m-0 text-[13px] font-medium text-[color:var(--muted-dark)] md:flex-[0_0_280px]">
                Brief
              </h2>
              <p className="justify-text m-0 max-w-[620px] flex-1 text-[20px] leading-[1.45]">
                {brief}
              </p>
            </section>
          )}

          {featured.map((s, i) => (
            <section key={i} aria-label={s.title} className="pb-8 pt-4">
              <div className="mb-8 border-t border-[color:var(--line-dark)] pt-4 text-[13px] text-[color:var(--muted-dark)]">
                {s.subtitle}
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                <h2 className="heading m-0 text-[25px] md:flex-[0_0_280px] md:text-[31px]">
                  {s.title}
                </h2>
                {s.description && (
                  <p className="justify-text m-0 max-w-[620px] flex-1 text-[17px] leading-[1.6] text-[#c9c9c4]">
                    {s.description}
                  </p>
                )}
              </div>
              <div className={`mt-10 grid gap-4 ${s.stack ? "" : "md:grid-cols-2"}`}>
                {s.figures?.map((f) => (
                  <img
                    key={f.src}
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    className={
                      s.stack
                        ? "block w-full rounded-[2px] bg-white"
                        : "block aspect-video w-full rounded-[2px] bg-[#1e1e1e] object-cover"
                    }
                  />
                ))}
              </div>
            </section>
          ))}

          {(p.extra_films?.length ?? 0) > 0 && (
            <section aria-label="More films" className="pt-12">
              <div className="mb-6 flex justify-between border-t border-[color:var(--line-dark)] pt-4 text-[13px] text-[color:var(--muted-dark)]">
                <span>More films</span>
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
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {p.stills!.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${p.title}, still ${i + 1}`}
                    loading="lazy"
                    className={`aspect-video w-full rounded-[2px] bg-[#1e1e1e] object-cover ${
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
                        {s.subtitle}
                      </p>
                      {s.title && (
                        <h3 className="m-0 mt-1 text-[17px] font-medium">{s.title}</h3>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      {s.description && (
                        <p className="justify-text m-0 max-w-[620px] leading-[1.6] text-[#c9c9c4]">
                          {s.description}
                        </p>
                      )}
                      {s.figures?.map((f) => (
                        <img
                          key={f.src}
                          src={f.src}
                          alt={f.alt}
                          loading="lazy"
                          className="mt-6 block w-full rounded-[2px] bg-white"
                        />
                      ))}
                    </div>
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
              {next.title}
            </span>
          </Link>
        </main>
      </div>
      <Footer />
    </>
  );
}
