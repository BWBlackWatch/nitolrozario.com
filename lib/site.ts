// Contact details and links shown across the site.
export const site = {
  name: "Nitol Rozario",
  monogram: "NVR",
  email: "nitolrozario@gmail.com",
  socials: [
    { label: "YouTube", href: "https://www.youtube.com/@nitolrozario" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitolrozario" },
  ],
};

export function youTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([-\w]{11})/
  );
  return match ? match[1] : null;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

// True on the live site while the portfolio is still being finished (see next.config.ts).
export const isWorkInProgress = process.env.NVR_WIP === "1";
