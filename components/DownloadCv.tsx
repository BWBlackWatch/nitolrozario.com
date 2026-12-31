// The PDF is Nitol's main CV. Replace public/Nitol-Vincent-Rozario-CV.pdf when that CV changes.
export default function DownloadCv() {
  return (
    <div className="inline-flex flex-none flex-col items-end">
      <a
        href="/Nitol-Vincent-Rozario-CV.pdf"
        download
        className="btn-outline inline-flex min-h-[44px] items-center gap-2.5 px-5 text-[16px] font-semibold"
      >
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M8 1.5v8.5M4 6.5l4 4 4-4M2 14h12" />
        </svg>
        Download CV
      </a>
      <span className="label mt-1">pdf</span>
    </div>
  );
}
