import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { CopyLine, Footer, Label, Navbar, PageHeader, Section, Serif, fadeIn, fadeUp, stagger } from "@/components/site";
import { NAME } from "@/brand";
import { LINKS, PLUGIN, REPO } from "@/lib/utils";

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
    {children}
  </a>
);
const C = ({ children }: { children: ReactNode }) => <code>{children}</code>;

const LAYERS = [
  { name: "Files", text: "Everything is plain Markdown and CSV in one folder. Obsidian reads it; nothing lives on a server." },
  { name: "Engine", text: <>Small Python scripts that run on your computer. Python 3.9 or newer, and nothing else to install.</> },
  { name: "AI", text: "Skills and prompts tell the AI how to tutor. It searches your notes and saves your answers through the engine's scripts." },
];

const TREE: [string, ReactNode][] = [
  ["Start Here.md", "First page to open in Obsidian."],
  ["Dashboard.md", "What to do next, built by the engine. Don't edit it by hand."],
  ["Sources/", "Your notes, one folder per subject. For Step, setup asks whether that means body systems or clerkships. Books and flashcards sit in their own folder inside it, and a subject with more than 10 notes is also sorted by kind. The tutor teaches from these, and tells you when something isn't in them."],
  ["Inbox/", <>Drop new files here. Lacuna files what it recognizes and asks you about the rest.</>],
  ["Library/", "Your originals (PDF, Word). Left alone, and kept out of git."],
  ["Weak Spots/", "Your misses, one page per topic area and one per subject, linked to your own notes. Built by the engine."],
  ["Sessions/", <>Tutoring logs, one file per session, written by <C>record.py</C>.</>],
  ["Tutor/", "Your rules, the weekly plan, the coach's log and saved tutor progress."],
  ["Archive/", "Older copies of notes and of anything Lacuna replaced."],
  ["AGENTS.md", "The rules an AI follows here. With the plugin, a short version."],
  ["System/", <>Your settings (<C>config.json</C>), the miss ledger and exam scores. Without the plugin, the engine is here too.</>],
  [".obsidian/", "Lacuna's Obsidian settings, so the folder opens ready to use. Hidden in Obsidian."],
];

/* What a vault holds only when Lacuna is copied into it (the ZIP or the pasted line). The plugin keeps these itself. */
const COPIED: [string, ReactNode][] = [
  ["System/*.py", "The engine."],
  [".claude/skills/", "The eleven skills. Hidden in Obsidian."],
  ["Tutor/Skills/", "The same method as plain prompts, for an AI that can't load skills."],
  [".lacuna/", "For developers: tests, sample data and the content check. Hidden in Obsidian."],
];

const ENGINE: [string, ReactNode][] = [
  ["lacuna.py", <>Builds the Dashboard, <C>Weak Spots/</C> (with a misses note per subject, grouped by block) and <C>System/brief.md</C> from your misses and session logs. <C>setup</C> runs first-run setup; <C>check</C> only validates.</>],
  ["find.py", <>Searches your notes under every name for a topic (<C>MI</C> also finds <C>myocardial infarction</C>) and prints matches as <C>file:line</C>, or <C>NOT IN YOUR NOTES</C>. Your own outlines come first, then forms and misses, then raw books, but every note is searched. This is how the tutor cites.</>],
  ["record.py", "Saves every graded answer, practice exam and correction. It checks each entry first, compares a new topic with the closest ones you have, then updates the Dashboard."],
  ["log.py", <>Adds result lines pasted as text, for an AI that can't run <C>record.py</C>.</>],
  ["ingest.py", <>Turns files in <C>Inbox/</C> into notes and files them by subject. Markdown, text, CSV, web pages, Word, PowerPoint, Excel, OpenDocument, RTF and EPUB work out of the box. PDFs also need <C>pdftotext</C> or <C>pypdf</C>, and keep their page numbers. A scanned PDF has no text to convert, so your AI has to transcribe it.</>],
  ["clean.py", <>Lists the pages of a converted PDF with nothing to study (cover, copyright, blank, index) and its running headers, and leaves them out only after you say OK. The original PDF is never changed.</>],
  ["organize.py", "Files notes that are in the wrong place. It shows the plan first, never deletes, renames or edits a note, logs every move, and can undo it."],
  ["tidy.py", "Finds copies, leftovers and one topic logged under two codes, and writes a housekeeping report."],
  ["guard.py", "Plugin only. Reminds Claude to save your answers before it stops."],
  ["migrate.py", "Plugin only. Moves an older vault onto the plugin, removing only Lacuna's own unchanged files."],
  ["update.py", "Not used with the plugin. Downloads the latest release from GitHub when you say \"update Lacuna\", and replaces only Lacuna's own files."],
  ["newer.py", "About once a week, asks GitHub for the latest version's number, so your AI can tell you when there's an update. It sends nothing about you."],
  ["vault.py", "Works out which folder is your vault, for the other scripts."],
];

/* With the plugin, Claude also gets these. They work as plain words too. */
const COMMANDS: [string, string][] = [
  ["/lacuna", "Set up a vault, move one onto the plugin, organize your notes, update, or see where you stand."],
  ["/quiz", "Start a tutoring session on your weakest topic, or one you name."],
  ["/log-misses", "Log a practice exam or question block, each miss with its reason."],
  ["/import", "Bring new notes in, from the chat or from Inbox/."],
];

const RUNS: [string, ReactNode][] = [
  ["When a session starts", <><C>lacuna.py</C> gives Claude Lacuna's rules and a one-line status. It does this only in a folder Lacuna set up, and stays silent in others.</>],
  ["When Claude stops", <><C>guard.py</C> reads that session's transcript, which Claude keeps on your computer. If you've answered three or more tutoring questions since your last save, it asks Claude to save them first. It writes nothing itself.</>],
  ["When you ask", "The skills and commands run the engine's scripts on your vault folder."],
  ["Without the plugin", <>In a vault with its own copy of Lacuna, only the first one runs: <C>lacuna.py hello</C> prints the status. There's no save reminder.</>],
];

const STATUSES = [
  { name: "Open", text: "Missed, not yet answered right cold." },
  { name: "Retesting", text: "One cold correct answer. Next retest in 3 days." },
  { name: "Holding", text: "Two in a row on different days. Next retest in 10 days, then every 30." },
  { name: "Fixed", text: "Two cold correct answers on different days, then right on a later practice exam." },
  { name: "Didn't transfer", text: "Right once, then missed on a practice exam. Ranked highest until you get it right cold on two different days." },
];

const SKILLS: { group: string; items: [string, string, string][] }[] = [
  {
    group: "Every day",
    items: [
      ["lacuna-setup", "set me up", "The whole first run, in chat: checks your folder, asks about your exam and sources, builds your Dashboard, and walks you through Obsidian and your AI project. Also changes settings later."],
      ["lacuna-tutor", "teach me", "Starts or resumes a session on your weakest topics and saves every answer."],
      ["socratic-tutor", "runs inside the tutor", "The question loop: diagnostic, skill map, one question at a time, strict grading."],
      ["lacuna-sync", "sync", "Turns new files in Inbox/ into notes, logs practice exam misses and scores, and rebuilds the Dashboard."],
      ["lacuna-organize", "organize my vault", "Files your notes by subject. You see every move first, and \"undo the last organize\" puts them back."],
      ["lacuna-coach", "weekly review", "Looks at real results, changes at most one thing, and tells you what to do next week."],
      ["lacuna-tidy", "tidy", "Cleans up housekeeping: duplicate note names and leftover download names."],
    ],
  },
  {
    group: "Building your notes",
    items: [
      ["hy-source-outline", "outline this chapter", "Turns a review source you own into a decision-first outline: finding, next step, trap."],
      ["incorrects-merger", "merge my incorrects", "Folds your missed questions into that outline, each tagged by why you missed it."],
      ["practice-exam-converter", "convert my practice exam", "Turns a practice exam's incorrects into a review note, in your own words, by system."],
      ["core-pass-layer", "give me the core", "Condenses an outline to the short list of decisions the exam tests most."],
    ],
  },
];

const SESSION_LINES = `- CORRECT | siadh-workup | cold, right reason | sure
  Q: Low sodium, concentrated urine: first step?
  Said: check thyroid and cortisol first
- WRONG | hcm-preload | gave a nitrate | sure
- NEW | subject | system | new-code | picked → answer | rule | error type
- SEEN | subject | system | new-code | CORRECT | rule
- FOLLOW-UP | hcm-preload | CORRECT
- FIX | 12 | GUESSED | siadh-workup
- GAP | topic the notes didn't cover`;

const CHECK = `touch .lacuna/dev-mode
git config core.hooksPath .githooks
python3 .lacuna/scripts/content_check.py --all
python3 -m unittest discover -s .lacuna/tests`;

function Code({ children }: { children: string }) {
  return (
    <pre className="liquid-glass overflow-x-auto rounded-2xl p-6 font-mono text-sm leading-relaxed text-hero-subtitle">
      {children}
    </pre>
  );
}

function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="border-b border-border/30">
      {rows.map(([k, v], i) => (
        <motion.div key={k} {...fadeUp(stagger(i))} className="grid gap-1 border-t border-border/30 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
          <dt className="font-mono text-sm text-foreground">{k}</dt>
          <dd className="text-sm leading-relaxed text-muted-foreground">{v}</dd>
        </motion.div>
      ))}
    </dl>
  );
}

function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <motion.div {...fadeIn(0)}><Label>{label}</Label></motion.div>
      <motion.h2 {...fadeUp(0)} className="mb-12 max-w-4xl text-4xl font-medium tracking-[-1.5px] md:text-6xl">
        {children}
      </motion.h2>
    </>
  );
}

export default function Technicals() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar current="technicals" />
      <main>
        <PageHeader label="Technicals" title={<>Under the <Serif>hood</Serif></>}>
          You don't need this page to use {NAME}. It's for the curious, and for anyone who wants to check the work or
          help build it.
        </PageHeader>

        <section className="px-6 sm:px-8 pb-24 md:px-28 md:pb-32">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {LAYERS.map((l, i) => (
              <motion.div key={l.name} {...fadeUp(stagger(i))} className="liquid-glass rounded-2xl p-8">
                <span className="mb-6 block font-serif text-4xl italic">{l.name}</span>
                <p className="text-sm leading-relaxed text-muted-foreground">{l.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <Section id="vault">
          <Heading label="The vault folder">One folder. <Serif>Everything</Serif> in it.</Heading>
          <motion.p {...fadeUp(0)} className="mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Your vault is an ordinary folder you choose. Each folder below appears when there's something to put in it. Setup happens in your AI chat, not a terminal, and updating or
            removing Lacuna never touches what you add: notes, misses, scores, settings and logs.
          </motion.p>
          <Rows rows={TREE} />
          <p className="mb-6 mt-14 max-w-3xl text-base leading-relaxed text-muted-foreground">
            With the plugin, that's all: Lacuna's own files stay inside Claude. Set up with the ZIP or the pasted line
            instead, and the folder also holds a copy of Lacuna itself:
          </p>
          <Rows rows={COPIED} />
          <p className="mt-8 text-sm text-muted-foreground">
            Nothing stores a full path, so you can move or rename the folder; a test fails if anything ever does. Reopen it
            in Obsidian and your AI afterwards.
          </p>
        </Section>

        <Section id="engine">
          <Heading label="The engine">Small scripts. <Serif>On your computer.</Serif></Heading>
          <Rows rows={ENGINE} />
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            You can also keep a list of your own other names for topics in <C>System/synonyms.txt</C>. Abbreviations your
            notes spell out, like <C>diabetic ketoacidosis (DKA)</C>, are learned without it.
          </p>
        </Section>

        <Section id="formats">
          <Heading label="Data formats">Rows are added, <Serif>never deleted.</Serif></Heading>
          <div className="grid gap-12 md:grid-cols-2">
            <motion.div {...fadeUp(0)}>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Misses live in <C>System/misses.csv</C>, one row per missed question.
              </p>
              <Code>id,date,subject,source,q,system,concept,picked_to_answer,rule,error,error_by,weight</Code>
              <p className="mb-4 mt-10 text-sm leading-relaxed text-muted-foreground">
                Exam scores live in <C>System/exams.csv</C>: <C>date,subject,exam,kind,score,conditions</C>. Settings are
                in <C>System/config.json</C>: your exams and dates, subjects, systems with their share of the exam, the
                sources you own, your AI, and whether to ask "sure or unsure?".
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Error types: knowledge (didn't know it), misread, wrong-branch (right facts, wrong next step), guideline
                (missed a cutoff), and ai-override (switched after asking an AI).
              </p>
            </motion.div>
            <motion.div {...fadeUp(0)}>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Session results are one line per graded answer in <C>Sessions/</C>. The last field, <C>sure</C> or{" "}
                <C>unsure</C>, is optional. Under it, the question in short and what you answered. A first answer on a
                topic you've never missed is a <C>SEEN</C> line. A follow-up is kept but doesn't change your score, and a{" "}
                <C>FIX</C> line corrects the line with that number.
              </p>
              <Code>{SESSION_LINES}</Code>
            </motion.div>
          </div>
        </Section>

        <Section id="ranking" glow="left">
          <Heading label="How the Dashboard ranks topics">Each topic earns a <Serif>status.</Serif></Heading>
          <div className="mb-12 grid gap-8 sm:grid-cols-2 md:grid-cols-5">
            {STATUSES.map((s, i) => (
              <motion.div key={s.name} {...fadeUp(stagger(i))} className="border-t border-border/30 pt-5">
                <h3 className="mb-2 font-serif text-2xl italic">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </motion.div>
            ))}
          </div>
          <motion.p {...fadeUp(0)} className="max-w-4xl text-base leading-relaxed text-hero-subtitle">
            A topic's score is the square root of its evidence (recent misses count more, halving every 180 days), times
            a status factor (Didn't transfer 1.5, Open 1, Retesting 0.6, Holding 0.3, Fixed 0.05), times 1.25 if you
            missed it on more than one source, times the system's share of the exam relative to the average system. A
            miss, a wrong answer, a hint or a guess resets the streak, and a right answer later that same day earns no
            credit. Otherwise one correct answer a day counts, in tutoring or on a practice exam.
          </motion.p>
        </Section>

        <Section id="skills" glow="right">
          <Heading label="Skills and prompts">Eleven skills come with <Serif>Lacuna.</Serif></Heading>
          <motion.p {...fadeUp(0)} className="mb-16 max-w-3xl text-base leading-relaxed text-muted-foreground">
            A skill is a set of instructions your AI follows for one job. Each is a folder with a <C>SKILL.md</C> file: a
            description that tells Claude when to use it, then the steps. Claude finds them by itself. The same method comes
            as plain text for ChatGPT, Gemini or any other AI. The tutoring loop is adapted from Jane Street's open-source <A href={LINKS.janeStreet}>Socratic tutor skill</A> (MIT).
          </motion.p>
          <div className="grid gap-16 md:grid-cols-2">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <h3 className="mb-6 text-xs uppercase tracking-[3px] text-muted-foreground">{g.group}</h3>
                <ul className="border-b border-border/30">
                  {g.items.map(([name, say, text], i) => (
                    <motion.li key={name} {...fadeUp(stagger(i))} className="border-t border-border/30 py-5">
                      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-mono text-sm text-foreground">{name}</span>
                        <span className="font-serif text-lg italic text-muted-foreground">
                          {say === "runs inside the tutor" ? say : `"${say}"`}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mb-6 mt-16 text-xs uppercase tracking-[3px] text-muted-foreground">Commands you get with the plugin</h3>
          <Rows rows={COMMANDS} />
          <p className="mt-6 text-sm text-muted-foreground">You never have to type one: "quiz me" does the same as <C>/quiz</C>.</p>
        </Section>

        <Section id="checks">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <Heading label="The content check">Nothing copied. <Serif>No patients.</Serif></Heading>
              <motion.p {...fadeUp(0)} className="mb-8 text-sm leading-relaxed text-muted-foreground">
                <C>.lacuna/scripts/content_check.py</C> runs in CI on every change, and before each commit once you turn it on with the commands below. It blocks text copied from question
                banks and review books (export markers, copyright lines, product names outside the README and docs),
                patient identifiers (record numbers, dates of birth, phone numbers, initials), keys and email addresses, and file types that are
                usually copyrighted (PDF, Word, slide decks, flashcard decks).
              </motion.p>
              <Code>{CHECK}</Code>
              <p className="mt-4 text-sm text-muted-foreground">CI runs the check and the tests on Python 3.9 and on the newest Python.</p>
            </div>
            <div>
              <Heading label="Contribute">Help <Serif>build it.</Serif></Heading>
              <motion.p {...fadeUp(0)} className="text-sm leading-relaxed text-muted-foreground">
                The website has its own repo. Fixes to the engine, setup, skills and docs are welcome. Engine changes need a test and must stay Python
                3.9-compatible with no dependencies; setup is the <C>lacuna-setup</C> skill, so keep its steps working on Mac and Windows. Read{" "}
                <A href={LINKS.contributing}>CONTRIBUTING.md</A> first, and never submit study material you don't have
                the rights to, or anything about a patient.
              </motion.p>
              <motion.p {...fadeUp(0)} className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Code and skills are <A href={LINKS.license}>MIT</A>. Templates and docs are{" "}
                <A href={LINKS.licenseContent}>CC BY 4.0</A>. The full method is in <A href={LINKS.method}>METHOD.md</A>.
              </motion.p>
            </div>
          </div>
        </Section>

        <Section id="plugin" glow="left">
          <Heading label="The Claude plugin">What it runs, <Serif>and when.</Serif></Heading>
          <motion.p {...fadeUp(0)} className="mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground">
            The plugin and the ZIP hold the same Lacuna. The plugin is installed once in Claude instead of being copied into
            every vault. It adds about 1,200 tokens to each Claude session, in any folder, so Claude knows its skills are
            there. It isn't in Anthropic's plugin directory, so Anthropic hasn't reviewed it: read the{" "}
            <A href={REPO}>code</A> if you'd like to check it yourself.
          </motion.p>
          <Rows rows={RUNS} />
          <div className="mt-20 grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
            <div>
              <h3 className="text-3xl font-medium tracking-[-1px]">From <Serif>a terminal.</Serif></h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Only for people who already use Claude Code there. Everyone else can follow the{" "}
                <A href="install.html">install guide</A>, which gets the same plugin. One installed from a terminal stays on
                that computer; one installed in the app follows your Claude account.
              </p>
            </div>
            <ol className="grid gap-8">
              {[
                { t: "Add Lacuna's marketplace.", b: <>Inside Claude Code:</>, cmd: PLUGIN.add },
                { t: "Install the plugin.", b: <>Then start a new session, or type <C>/reload-plugins</C>.</>, cmd: PLUGIN.install },
                { t: "Set up a vault.", b: <>In the folder you want as your vault. For a vault you already have, say "move my vault to the plugin" instead.</>, cmd: PLUGIN.setup },
              ].map((x, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border/30 pt-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
                  <span className="font-serif text-3xl italic text-muted-foreground">{i + 1}</span>
                  <div>
                    <p className="text-base leading-relaxed text-hero-subtitle">
                      <span className="font-semibold text-foreground">{x.t} </span>{x.b}
                    </p>
                    <CopyLine text={x.cmd} prompt="" className="mt-4" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="legal">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <Heading label="Privacy">Your notes <Serif>stay yours.</Serif></Heading>
              <motion.p {...fadeUp(0)} className="text-sm leading-relaxed text-muted-foreground">
                Lacuna has no accounts, no server and no tracking inside the vault. Its scripts never send your notes or
                answers anywhere. It contacts only GitHub: to download Lacuna when you set it up or update it, and about once a
                week to ask for the latest version's number. That request holds nothing about you or your notes, though
                GitHub sees your internet address, as any web page does. Say "stop checking for updates" to turn it off.
              </motion.p>
              <motion.p {...fadeUp(0)} className="mt-6 text-sm leading-relaxed text-muted-foreground">
                The AI app you connect reads the files you let it read, under that app's own privacy terms. Lacuna
                can't change what it does with them, so check its settings before you add anything sensitive, and
                never add patient information.
              </motion.p>
              <motion.p {...fadeUp(0)} className="mt-6 text-sm leading-relaxed text-muted-foreground">
                This website sets no cookies and has no forms. It is hosted on Cloudflare, which handles visitors' IP
                addresses to serve and protect the site, and page views may be counted with Cloudflare Web Analytics,
                which is cookie-free and doesn't track you across sites. GitHub counts downloads of the ZIP.
              </motion.p>
            </div>
            <div>
              <Heading label="Legal">The <Serif>fine print.</Serif></Heading>
              <motion.p {...fadeUp(0)} className="text-sm leading-relaxed text-muted-foreground">
                Lacuna is a study aid, not medical advice, and not a substitute for a question bank, a review book or
                your school's teaching. AI tutors make mistakes: check every number and cutoff against current
                guidelines. Lacuna can't promise any score.
              </motion.p>
              <motion.p {...fadeUp(0)} className="mt-6 text-sm leading-relaxed text-muted-foreground">
                It is provided as is, without warranty of any kind, under the <A href={LINKS.license}>MIT</A> and{" "}
                <A href={LINKS.licenseContent}>CC BY 4.0</A> licenses. Only add material you have the right to use.
              </motion.p>
              <motion.p {...fadeUp(0)} className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Lacuna is independent and not affiliated with or endorsed by any organization named on this site.
                USMLE is a joint program of the FSMB and the NBME. COMLEX-USA is a registered trademark of the NBOME.
                All other names and trademarks belong to their owners and are used only to describe what Lacuna works
                alongside.
              </motion.p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
