import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* Strong ease-out (Emil Kowalski's --ease-out) instead of the weak built-in "easeOut". */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* Lead and support: fade + 20px rise. */
export const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, delay, ease: EASE_OUT },
});

/* Decoration (labels, badges, footnotes): fade only, no movement. */
export const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.5, delay, ease: EASE_OUT },
});

/* Non-uniform stagger for groups: gaps shrink (70, 50, 40, 30ms...) and cap at ~220ms total. */
export const stagger = (i: number) => {
  const steps = [0, 0.07, 0.12, 0.16, 0.19, 0.21];
  return steps[Math.min(i, steps.length - 1)];
};

export const REPO = "https://github.com/lacuna-socratic/lacuna";

export const ZIP = `${REPO}/releases/latest/download/lacuna.zip`;

/** What a student types under Customize > Plugins > Add > Add marketplace in the Claude app. */
export const MARKETPLACE = "lacuna-socratic/lacuna";

/* For a vault from before v0.3.1, which has no updater yet. Runs the new release's own updater on this folder. */
export const UPDATE_SENTENCE = `Update Lacuna in this folder. Download ${ZIP} into a new temporary folder outside this one, unzip it there, and run its updater on this folder: python3 "<temporary folder>/lacuna/System/update.py" --vault "<this folder>". It only replaces Lacuna's own files and never touches my notes, misses or settings. Show me what it printed, then delete the temporary folder.`;

/** The one line for any student, new or updating: the AI reads plain steps at /start.txt (public/start.txt)
 *  and works out which case the folder is. The Install page is built by JavaScript, so an AI can't read it. */
export const ONE_LINE = "Read https://lacunamethod.net/start.txt and follow it to set up or update Lacuna in this folder.";

/* The same plugin from a terminal: the repo is its own marketplace (.claude-plugin/). */
export const PLUGIN = {
  add: "/plugin marketplace add lacuna-socratic/lacuna",
  install: "/plugin install lacuna@lacuna-socratic",
  setup: "/lacuna setup",
};

export const LINKS = {
  /* A release asset, so GitHub counts downloads. .github/workflows/release-zip.yml attaches it to every release. */
  zip: ZIP,
  method: `${REPO}/blob/main/.lacuna/docs/METHOD.md`,
  license: `${REPO}/blob/main/LICENSE`,
  licenseContent: `${REPO}/blob/main/LICENSE-CONTENT`,
  contributing: `${REPO}/blob/main/.github/CONTRIBUTING.md`,
  issues: `${REPO}/issues/new/choose`,
  janeStreet: "https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md",
  obsidian: "https://obsidian.md/download",
  python: "https://www.python.org/downloads/",
};

/* Lacuna's own clips, served from this site only (public/videos/). Nothing loads from another server. */
export const VIDEOS = {
  hero: { src: "videos/hero.mp4" },
  graph: { src: "videos/graph-square.mp4" },
  graphWide: { src: "videos/graph-wide.mp4" },
  search: { src: "videos/search.mp4", phoneSrc: "videos/search-phone.mp4" },
  miss: { src: "videos/miss.v2.mp4", phoneSrc: "videos/miss-phone.v2.mp4" },
  gap: { src: "videos/gap.v2.mp4", phoneSrc: "videos/gap-phone.v2.mp4" },
  dashboard: { src: "videos/dashboard.mp4", phoneSrc: "videos/dashboard-phone.mp4" },
};
