import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { CopyBox, CopyLine, Footer, Label, Navbar, PageHeader, Section, SendToComputer, Serif, fadeIn, fadeUp, stagger } from "@/components/site";
import { NAME } from "@/brand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LINKS, MARKETPLACE, ONE_LINE, REPO, UPDATE_SENTENCE } from "@/lib/utils";

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
    {children}
  </a>
);
const C = ({ children }: { children: ReactNode }) => <code>{children}</code>;
/* A button, menu or phrase exactly as the student sees or says it. */
const B = ({ children }: { children: ReactNode }) => <span className="font-medium text-foreground">{children}</span>;

type Step = { title: string; body: ReactNode; copy?: string; note?: ReactNode };

/* The labels are the Claude app's own (Customize > Plugins > Add > Add marketplace). Recheck them when the app changes. */
const CLAUDE: Step[] = [
  {
    title: "Add Lacuna to Claude.",
    body: <>In Claude's desktop app, open <B>Customize</B> → <B>Plugins</B> → <B>Add</B> → <B>Add marketplace</B>, paste this, then press <B>Install</B> on Lacuna:</>,
    copy: MARKETPLACE,
    note: <>Pick the one called just Lacuna. "Lacuna Research" is an unrelated plugin by someone else.</>,
  },
  {
    title: "Open a new folder.",
    body: <>Make one in Documents, with any name. Then go to Claude's <B>Code</B> tab, choose that folder and start a new session.</>,
    note: <>Mac: in Finder, File → New Folder. Windows: in File Explorer, New → Folder. Avoid Downloads and the Desktop.</>,
  },
  {
    title: "Say \"set up Lacuna here\".",
    body: <>Claude asks about your exam, one question at a time, and does the rest with you. If you're missing one of the two free apps Lacuna uses, Python and Obsidian, it tells you what to click.</>,
  },
];

const OTHERS: { name: string; lede: string; steps: ReactNode[] }[] = [
  {
    name: "ChatGPT",
    lede: "The desktop app. The website and phone app can't open a folder.",
    steps: [
      <>Create a project, open its menu, choose Edit project, then Add folder, and pick your vault folder.</>,
      <>Start a chat in that project and send the line above. If it can't download, get the <A href={LINKS.zip}>ZIP</A> yourself, unzip it into your folder and say "set me up".</>,
      <>Setup gives you the text of <C>Tutor/Skills/project-instructions.md</C> to paste into the project's instructions. Then study in that project every time.</>,
    ],
  },
  {
    name: "Gemini",
    lede: "The desktop app on a Mac, or on Windows 11 (24H2 or later). Google requires a personal account and age 18+, and doesn't offer this in the EEA, UK, Switzerland or Nigeria.",
    steps: [
      <>Below the text box, click <B>Task</B>. Then add your vault folder. On a Mac: under Connected folders, click Add Mac folder. On Windows: click Folder, then Add new folder.</>,
      <>Send the line above in that task. We haven't tested whether Gemini can run Lacuna's scripts, so if it says it can't, use Claude or ChatGPT instead. You can also paste a prompt from the ZIP's <C>Tutor/Skills/</C> folder and add your <C>System/brief.md</C> each session.</>,
      <>Start each study session as a task with that folder attached.</>,
    ],
  },
];

/* Checked against v0.7.0's own code: hooks/hooks.json, System/guard.py, System/newer.py and .claude-plugin/plugin.json. */
const SAFE: { when: string; what: ReactNode }[] = [
  { when: "Your files", what: <>Lacuna's scripts read and write in one place: the vault folder you choose. They refuse to run in a folder you didn't set up for Lacuna.</> },
  { when: "The internet", what: <>They contact only GitHub, to download Lacuna and, about once a week, to ask for the newest version's number. Nothing about you or your notes is sent. There's no account and no tracking.</> },
  { when: "Your chats", what: <>While you're being tutored, one script counts your answers in that Claude session, so none go unsaved. It runs on your computer, and keeps and sends nothing.</> },
  { when: "Your AI app", what: <>This part isn't Lacuna's. Claude, ChatGPT or Gemini reads the files you open in it and sends what it reads to the company that makes it. Never put patient information in your vault.</> },
  { when: "Taking it off", what: <>Remove the plugin whenever you like. Your folder and everything in it stays.</> },
];

const DAILY = [
  { when: "Every day", what: <>Open your vault folder in your AI (in Claude, the Code tab) and say "teach me". The Dashboard in Obsidian shows what's next.</> },
  { when: "New notes", what: <>Attach them in that chat, or drop them in <C>Inbox/</C> and say "sync". Already have a pile of notes in the folder? Say "organize my vault": you see every move first, and can undo it.</> },
  { when: "After a practice exam", what: <>Take it timed, alone, nothing looked up. Attach the results with one line on how you took it, then say "sync".</> },
  { when: "Once a week", what: <>Say "weekly review".</> },
  { when: "When you guess", what: <>Say so. A guess earns no credit, and that keeps the Dashboard honest.</> },
  { when: "Try the demo", what: <>Say "show me a demo". Your AI makes a separate Lacuna Demo folder filled with made-up practice data, so your real vault stays clean.</> },
];

const HELP = [
  { q: "I don't see Lacuna after adding it", a: <>Check that you pasted <span className="break-all"><C>{MARKETPLACE}</C></span> exactly, then look for Lacuna under Customize → Plugins and press Install. Adding the marketplace only lists it.</> },
  { q: "Claude doesn't know what Lacuna is", a: <>Start a new session. One that was open before you installed Lacuna may not have it.</> },
  { q: "My AI says Python isn't installed", a: <>It will tell you what to click. On a Mac that's usually a box asking to install "command line developer tools": click Install and wait. On Windows, install Python from <A href={LINKS.python}>python.org</A>, tick Add python.exe to PATH, then reopen your AI app.</> },
  { q: "My AI can't see the folder", a: <>Folders only open in the desktop apps, not on the website or phone. In Claude, use the Code tab and check the folder's name is showing.</> },
  { q: "What has the plugin been tested on?", a: <>The Claude desktop app's Code tab, on a Mac with a Pro plan. The Code tab needs a paid Claude plan. We haven't tested the plugin on Windows or in the Cowork tab yet, so if it gives you trouble there, use the <A href="#other">one line</A> instead.</> },
  { q: "Is it safe to install?", a: <>Only install it from <span className="break-all"><C>{MARKETPLACE}</C></span>. <A href="#safe">What it can touch</A> is listed above, and the <A href="technicals.html#plugin">Technicals page</A> shows each script and when it runs.</> },
  { q: "Can I move or rename my vault later?", a: <>Yes. Nothing in Lacuna stores where the folder is. Close Obsidian and your AI, move the folder, then open it from the new place in both.</> },
  { q: "How do I change my exam date or settings?", a: <>Tell your AI, in your vault: "change my exam date to …".</> },
  { q: "Using Claude Code in a terminal?", a: <>The commands are on the <A href="technicals.html#plugin">Technicals page</A>.</> },
  { q: "Still stuck?", a: <><A href={LINKS.issues}>Open a setup-help issue.</A> Never paste your notes or anything about a patient.</> },
];

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-8">
      {steps.map((s, i) => (
        <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border/30 pt-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
          <span className="font-serif text-3xl italic text-muted-foreground">{i + 1}</span>
          <div>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-1 text-base leading-relaxed text-hero-subtitle">{s.body}</p>
            {s.copy && <CopyLine text={s.copy} prompt="" className="mt-4 max-sm:-ml-[3.25rem]" />}
            {s.note && <p className="mt-3 text-sm text-muted-foreground">{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* A section with its heading on the left and content on the right (stacked on a phone). */
function Split({ id, label, title, lede, glow, children }: { id: string; label: string; title: ReactNode; lede?: ReactNode; glow?: "left" | "right"; children: ReactNode }) {
  return (
    <Section id={id} glow={glow}>
      <div className="grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <div>
          <motion.div {...fadeIn(0)}><Label>{label}</Label></motion.div>
          <motion.h2 {...fadeUp(0)} className="text-4xl font-medium tracking-[-1.5px] md:text-6xl">{title}</motion.h2>
          {lede && <motion.p {...fadeUp(0.08)} className="mt-6 text-sm leading-relaxed text-muted-foreground">{lede}</motion.p>}
        </div>
        <motion.div {...fadeUp(0.08)}>{children}</motion.div>
      </div>
    </Section>
  );
}

function Rows({ rows }: { rows: { when: string; what: ReactNode }[] }) {
  return (
    <dl className="grid content-start border-b border-border/30">
      {rows.map((d) => (
        <div key={d.when} className="grid gap-1 border-t border-border/30 py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
          <dt className="text-sm font-semibold">{d.when}</dt>
          <dd className="text-sm leading-relaxed text-muted-foreground">{d.what}</dd>
        </div>
      ))}
    </dl>
  );
}

const UPDATE: { when: string; what: ReactNode }[] = [
  { when: "Update the plugin", what: <>In Claude, open <B>Customize</B> → <B>Plugins</B> → <B>Add</B> → <B>Manage marketplaces</B>, find Lacuna's and choose <B>Check for updates</B>. Turn on <B>Sync automatically</B> there and you won't have to ask again. Then start a new session.</> },
  { when: "Remove the plugin", what: <>In <B>Customize</B> → <B>Plugins</B>, open Lacuna, then its menu, and choose <B>Remove</B>. Your vault folder and everything in it stays.</> },
  { when: "Update without the plugin", what: <>In your vault, say "update Lacuna". Only Lacuna's own files are replaced. If you changed one, a copy goes to <C>Archive/</C> first.</> },
];

export default function Install() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar current="install" />
      <main>
        <PageHeader label="Setup guide · No terminal" title={<>Install <span className="whitespace-nowrap"><Serif>{NAME}</Serif></span></>}>
          Free, and about ten minutes, once. Add Lacuna to Claude, open a folder, and it sets itself up with you.{" "}
          <A href="#other">Using another AI?</A> <A href="#move">Already have Lacuna?</A>
        </PageHeader>
        <SendToComputer className="mx-auto -mt-6 px-6 pb-16" />

        <Split
          id="setup"
          label="With Claude · Recommended"
          title={<>Three steps. <Serif>No terminal.</Serif></>}
          lede={<>You need Claude's desktop app and a paid Claude plan.</>}
        >
          <Steps steps={CLAUDE} />
          <div className="liquid-glass mt-10 rounded-2xl p-6 md:p-8">
            <h3 className="mb-2 text-xl font-semibold">Always study <Serif>in that folder.</Serif></h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open the same folder in the Code tab each time and say "teach me". A chat anywhere else can't see your notes
              or save your answers.
            </p>
          </div>
        </Split>

        <Split
          id="safe"
          label="Before you install"
          title={<>What it can <Serif>touch.</Serif></>}
          lede={<>The code is public. You can <A href={REPO}>read all of it</A> first.</>}
          glow="left"
        >
          <Rows rows={SAFE} />
        </Split>

        <Split
          id="move"
          label="Already have Lacuna?"
          title={<>Keep <Serif>everything.</Serif></>}
          glow="right"
        >
          <p className="text-base leading-relaxed text-hero-subtitle">
            Do step 1 above, open your existing vault in the Code tab, start a new session and say{" "}
            <B>"move my vault to the plugin"</B>.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Claude shows what it would remove, only Lacuna's own files, and asks first. Your notes, misses, scores and
            settings stay. You can also leave your vault as it is: it keeps working without the plugin.
          </p>
        </Split>

        <Split
          id="other"
          label="ChatGPT, Gemini or another AI"
          title={<>Paste <Serif>one line.</Serif></>}
          lede={<>Your AI has to be able to open a folder on your computer and run small commands in it. If it can't, it will say so.</>}
        >
          <p className="text-base leading-relaxed text-hero-subtitle">
            Make a folder for your vault, open it in your AI, and send this. It sets Lacuna up, or updates it if it's
            already there.
          </p>
          <CopyBox text={ONE_LINE} label="Copy" className="mt-6" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Rather do it by hand? <A href={LINKS.zip}>Download the ZIP</A>, unzip it into your folder, open that folder in
            your AI and say "set me up".
          </p>
          <div id="connect" className="mt-12 grid gap-10 sm:grid-cols-2">
            {OTHERS.map((ai, i) => (
              <motion.div key={ai.name} {...fadeUp(stagger(i))}>
                <h3 className="font-serif text-3xl italic">{ai.name}</h3>
                <p className="mb-4 mt-2 text-sm text-muted-foreground">{ai.lede}</p>
                <ol className="grid gap-3 text-sm leading-relaxed text-hero-subtitle/90">
                  {ai.steps.map((s, j) => (
                    <li key={j} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2">
                      <span className="font-serif italic text-muted-foreground">{j + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ))}
          </div>
        </Split>

        <Split id="daily" label="Use it every day" title={<>Study the <Serif>top line.</Serif></>} glow="left">
          <Rows rows={DAILY} />
        </Split>

        <Split
          id="update"
          label="Update or remove"
          title={<>Your notes <Serif>stay put.</Serif></>}
          lede={<>Updating or removing Lacuna never touches your notes, misses, scores or settings.</>}
          glow="right"
        >
          <Rows rows={UPDATE} />
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Set up before version 0.3.1, and "update Lacuna" doesn't work? Paste this once:
          </p>
          <CopyBox text={UPDATE_SENTENCE} label="Copy" className="mt-4" />
        </Split>

        <Split id="help" label="If something goes wrong" title={<>Quick <Serif>fixes.</Serif></>}>
          <Accordion type="single" collapsible className="border-t border-border/30">
            {HELP.map((h, i) => (
              <AccordionItem key={i} value={`h${i}`}>
                <AccordionTrigger>{h.q}</AccordionTrigger>
                <AccordionContent>{h.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Split>
      </main>
      <Footer />
    </div>
  );
}
