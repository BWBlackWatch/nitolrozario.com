/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getProjects } from "@/lib/getProjects";
import { isWorkInProgress, pad2, site } from "@/lib/site";
import Intro from "@/components/Intro";
import TopBar from "@/components/TopBar";
import CopyEmail from "@/components/CopyEmail";
import Footer from "@/components/Footer";

export default function HomePage() {
  if (isWorkInProgress) {
    return (
      <>
        <Intro />
        <main className="flex min-h-svh items-center justify-center px-4">
          <h1 className="label flex items-center gap-3 text-[color:var(--muted-dark)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[color:var(--red)]" />
            Work in progress
          </h1>
        </main>
      </>
    );
  }

  const projects = getProjects();
  const total = pad2(projects.length);
  const lead = projects[0];
  const dots = projects.map((p, i) => ({
    id: `p${pad2(i + 1)}`,
    label: `${pad2(i + 1)} ${p.title}`,
  }));

  return (
    <>
      <Intro />
      <TopBar dots={dots} />

      <main>
        {/* Lead film */}
        <section id="top" data-band="Latest work" className="relative">
          <Link
            href={`/work/${lead.id}`}
            aria-label={`${lead.title}, open project`}
            className="zoom relative block aspect-video max-h-[88vh] w-full overflow-hidden bg-[#2a2826]"
          >
            {lead.featured_image && (
              <img
                src={lead.featured_image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-8">
              <div className="flex flex-col gap-1.5">
                <span className="label text-[#b8b8b3]">
                  Latest · {lead.title} · {lead.year}
                </span>
                <span className="text-[36px] font-bold leading-[0.95] tracking-[-0.04em] md:text-[56px]">
                  Nitol Rozario.
                  <br />
                  Architect and 3D generalist.
                </span>
              </div>
              <svg
                aria-hidden="true"
                className="hidden flex-none sm:block"
                width="56"
                height="56"
                viewBox="0 0 56 56"
              >
                <circle cx="28" cy="28" r="27" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M23 19l14 9-14 9z" fill="currentColor" />
              </svg>
            </div>
          </Link>
        </section>

        {/* Alternating project bands */}
        <div id="work">
          {projects.map((p, i) => {
            const light = i % 2 === 0;
            const no = pad2(i + 1);
            const muted = light ? "var(--muted-light)" : "var(--muted-dark)";
            const line = light ? "var(--line-light)" : "var(--line-dark)";
            const facts: [string, string][] = [
              ["Client", p.client],
              ["Role", p.role],
              ["Type", p.type],
              ["Year", String(p.year)],
            ];
            return (
              <section
                key={p.id}
                id={`p${no}`}
                data-band={`${no} ${p.title}`}
                className={`flex flex-col gap-7 px-4 py-14 md:items-center md:gap-16 md:px-8 md:py-24 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{
                  background: light ? "var(--paper)" : "var(--ink)",
                  color: light ? "var(--ink)" : "var(--paper)",
                }}
              >
                <Link
                  href={`/work/${p.id}`}
                  aria-label={`${p.title}, open project`}
                  className="zoom relative block aspect-video w-full overflow-hidden md:w-auto md:flex-[1_1_58%]"
                  style={{ background: p.cover_color }}
                >
                  {p.featured_image && (
                    <img
                      src={p.featured_image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </Link>
                <div className="flex w-full flex-col gap-7 md:w-auto md:flex-[1_1_42%]">
                  <div className="flex flex-col gap-2.5">
                    <span className="label" style={{ color: muted }}>
                      {no} / {total}
                    </span>
                    <h2 className="m-0 text-[36px] font-bold leading-none tracking-[-0.04em] md:text-[48px]">
                      {p.title}
                    </h2>
                    <p className="m-0 text-[17px]" style={{ color: muted }}>
                      {p.subtitle}
                    </p>
                  </div>
                  <dl className="label m-0 border-t" style={{ borderColor: line }}>
                    {facts.map(([k, v]) => (
                      <div
                        key={k}
                        className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b py-2.5"
                        style={{ borderColor: line }}
                      >
                        <dt style={{ color: muted }}>{k}</dt>
                        <dd className="m-0">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={`/work/${p.id}`}
                    className="label underline underline-offset-4"
                  >
                    View project →
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        {/* Index */}
        <section
          id="index"
          data-band="Index"
          aria-labelledby="idx"
          className="px-4 pt-[120px] md:px-8"
        >
          <div className="label flex justify-between pb-3">
            <h2 id="idx" className="m-0 text-[12px] font-normal">
              Index
            </h2>
            <span className="text-[color:var(--muted-dark)]">
              {projects.length} projects
            </span>
          </div>
          {projects.map((p, i) => (
            <Link
              key={p.id}
              href={`/work/${p.id}`}
              className="grid grid-cols-[32px_minmax(0,1fr)_auto] gap-4 border-t border-[color:var(--line-dark)] py-3 md:grid-cols-[56px_minmax(0,1fr)_220px_64px]"
            >
              <span className="label text-[color:var(--muted-dark)]">{pad2(i + 1)}</span>
              <span>{p.title}</span>
              <span className="hidden text-[color:var(--muted-dark)] md:block">{p.type}</span>
              <span className="label text-right text-[color:var(--muted-dark)]">{p.year}</span>
            </Link>
          ))}
          <div className="border-t border-[color:var(--line-dark)]" />
        </section>

        {/* About */}
        <section
          id="info"
          data-band="About"
          aria-labelledby="inf"
          className="flex flex-col gap-3 px-4 py-[120px] md:flex-row md:gap-8 md:px-8"
        >
          <h2 id="inf" className="label m-0 font-normal md:flex-[0_0_280px]">
            About
          </h2>
          <div className="flex max-w-[640px] flex-1 flex-col gap-5">
            <p className="m-0 text-[22px] leading-[1.4]">
              Nitol Vincent Rozario is an architect and 3D generalist in Dhaka.
              He builds CG sets, product animation and VFX for national ad
              campaigns, and architectural visualization for clients from
              Bangladesh to Canada.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmail email={site.email} />
              <a
                href={`mailto:${site.email}`}
                className="font-mono text-[13px] text-[color:var(--muted-dark)]"
              >
                {site.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer replay />
    </>
  );
}
