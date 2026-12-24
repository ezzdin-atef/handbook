// Edit these to match your repo. Leave `repo` empty to hide all GitHub links
// (useful if the notes repo stays private).
export const site = {
  name: "Ezzdin's Notes",
  // Wordmark shown in the header as "<logoName>/<logoPath>".
  logoName: "ezzdinatef",
  logoPath: "notes",
  author: "Ezzdin",
  /** Used in search results, share cards and structured data. */
  fullName: "Ezzdin Atef",
  /** Home page title, as shown in search results. */
  title: "Ezzdin Atef's Notes: Node.js, Next.js, Rust and Three.js",
  /** "content" value of the Google Search Console HTML tag. Empty = no tag. */
  googleVerification: "-C4gX5NqNhbDMT4iQrAY2CpvWdcKyI9dAxLqc-cMVT4", // <meta name="google-site-verification" content="-C4gX5NqNhbDMT4iQrAY2CpvWdcKyI9dAxLqc-cMVT4" />
  url: "https://notes.ezzdinatef.com",
  description: "Ezzdin Atef's notes on Node.js, Next.js, Rust and Three.js: what I learn and think about while building.",
  repo: "https://github.com/ezzdin-atef/handbook",
  branch: "main",
  notesDir: "notes",
  // Profile links shown on Home, About, the sidebar and the header.
  // Remove an entry to hide it everywhere.
  social: [
    { kind: "portfolio", label: "Portfolio", handle: "ezzdinatef.com", url: "https://ezzdinatef.com" },
    { kind: "github", label: "GitHub", handle: "ezzdin-atef", url: "https://github.com/ezzdin-atef" },
    { kind: "linkedin", label: "LinkedIn", handle: "ezzdin-atef", url: "https://www.linkedin.com/in/ezzdin-atef" },
    { kind: "x", label: "X", handle: "@ezzdin_atef", url: "https://x.com/ezzdin_atef" },
  ] as const satisfies readonly SocialLink[],
};

export type SocialLink = {
  kind: "portfolio" | "github" | "linkedin" | "x";
  label: string;
  handle: string;
  url: string;
};
