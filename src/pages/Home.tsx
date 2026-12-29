import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, FileText, MessageCircleQuestion, Target } from "lucide-react";
import {
  Footer, Label, LogoMark, LoopVideo, Navbar, Section, SendToComputer, Serif, fadeIn, fadeUp, scrollToSection, stagger,
} from "@/components/site";
import { NAME, SHORT } from "@/brand";
import { Button } from "@/components/ui/button";
import { LINKS, VIDEOS } from "@/lib/utils";

const PARTS = [
  {
    name: "Your notes",
    icon: FileText,
    text: "Plain Markdown files you own. Drop material in and it becomes searchable. The tutor teaches from it and cites the file and line.",
  },
  {
    name: "Your misses",
    icon: Target,
    text: "Every wrong answer, tagged with why you missed it. Patterns surface immediately instead of hiding in old blocks.",
  },
  {
    name: "Your tutor",
    icon: MessageCircleQuestion,
    text: (
      <>
        An AI that reads the same folder, whichever one you already use. It teaches with the Socratic method, adapted
        from Jane Street's open-source{" "}
        <a className="text-foreground underline underline-offset-4" href={LINKS.janeStreet}>Socratic tutor</a>: one
        question at a time, aimed at your gaps.
      </>
    ),
  },
];

const FEATURES = [
  { title: "Inbox", text: "Drop your own notes, lecture handouts, or exports from material you own into Inbox/. Lacuna turns each file into a clean Markdown note, files it by subject, and asks when it isn't sure." },
  { title: "Outline", text: "Turn chapters from a review book you own into decision-first blocks built for clinical stems: the finding, the next best step, and the trap." },
  { title: "Misses", text: "Five specific error reasons, because each one has a different fix. When most misses are reasoning, more reading won't solve it, and Lacuna tells you." },
  { title: "Skills", text: "Eleven skills come with Lacuna. Claude picks the right one when you say the phrase; other AIs get the same steps as plain prompts." },
];

const SESSION = [
  { title: "Cold retests, no warning", text: "Two or three questions on things you missed before. No hint about what's coming, so it tests recall, not recognition." },
  { title: "A quick check before teaching", text: "A new topic is split into 4 to 10 smaller skills, with 3 to 5 questions before teaching anything, then a skill map rated 0 to 5." },
  { title: "One question at a time", text: "A fresh board-style case with five choices, your own past wrong answer planted among them. Give the letter, one line of reasoning, and whether you're sure." },
  { title: "Wrong? It asks, it doesn't tell", text: "A narrower question shows where your reasoning broke. It explains only after two or three tries, citing your notes, then tests again from another angle." },
  { title: "Levels are earned", text: "A skill moves up only after two separate correct answers, at least one from cold recall with the right reason." },
  { title: "It ends with a plan", text: "When the hour is up, it shows the skill map, names the one habit to change, and saves where you stopped." },
];

const CLIPS = [
  { video: VIDEOS.search, title: "It searches under every name", text: "Ask about DKA and it also searches \"diabetic ketoacidosis\", using the names your own notes spell out." },
  { video: VIDEOS.miss, title: "It teaches from your notes", text: "Every correction cites the file and line it came from, and the miss is saved the moment it's graded." },
  { video: VIDEOS.gap, title: "It says when your notes don't cover it", text: "It tells you first, and marks anything it teaches beyond your notes as general knowledge. The topic is logged as a gap until you add a note." },
  { video: VIDEOS.dashboard, title: "Your Dashboard rebuilds itself", text: "Your biggest gaps first, weighted by how much of the exam each system covers. Open Obsidian, study the top line." },
];

const PHRASES = ["just tell me", "harder", "easier", "show progress", "save state", "resume"];

const BOUNDARIES = [
  { title: "Not a question bank", text: "Ships no questions, explanations, or flashcards. You bring study material you already own." },
  { title: "Not in the cloud", text: "Plain Markdown and CSV files on your computer. No accounts, no servers, no subscription. Your AI app does read the files you open in it." },
  { title: "Not medical advice", text: "Built strictly as a study aid. Always verify numbers and cutoffs against current guidelines." },
  { title: "Not a promise about scores", text: "It maps where your gaps are and retests them cold. Closing them is still your work." },
];

function Hero() {
  return (
    <section className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden px-6 pb-24 pt-28 md:pt-32">
      <LoopVideo {...VIDEOS.hero} className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="hero-shade pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-5xl flex-col items-center text-center">
        <motion.h1 {...fadeUp(0)} className="text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-1.5px] min-[400px]:text-5xl min-[400px]:tracking-[-2px] md:text-7xl lg:text-8xl">
          It isn't fixed until you <Serif>prove</Serif>&nbsp;it.
        </motion.h1>

        <motion.p {...fadeUp(0.08)} className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-hero-subtitle md:text-lg">
          {NAME} is a free AI tutor and study system built from your own notes. It finds what you keep getting wrong,
          and brings it back until you get it right cold, days apart.
        </motion.p>
        <motion.p {...fadeUp(0.11)} className="mt-4 max-w-xl text-sm leading-relaxed text-hero-subtitle/80">
          For any exam. Ready-made for Step 2&nbsp;CK, COMLEX Level&nbsp;2 and clerkship&nbsp;shelves.
        </motion.p>

        <motion.div {...fadeUp(0.14)} className="mt-10 flex w-full flex-col items-center gap-3">
          <Button asChild size="pill" className="computer-only px-10 py-4 text-base font-semibold">
            <a href="install.html">Install {SHORT}</a>
          </Button>
          <p className="computer-only text-sm text-hero-subtitle/80">Free and open source. About ten minutes, no terminal.</p>
          <SendToComputer />
          <a
            href="#stages"
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 px-3 text-sm text-hero-subtitle transition-colors hover:text-foreground"
          >
            See how it works <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* The four states a missed topic moves through, as .lacuna/docs/METHOD.md defines them. "part" fills the ring. */
const STAGES = [
  { name: "Open", part: 0, rule: "You missed it, and haven't got it right cold since.", day: "Mon", eg: "You start insulin with a potassium of 3.0. Missed." },
  { name: "Retesting", part: 1 / 3, rule: "One cold right answer.", day: "Tue", eg: "A new case, no warning. You check potassium first." },
  { name: "Holding", part: 2 / 3, rule: "Two or more cold right answers, on different days.", day: "Fri", eg: "Asked again from another angle. Right again." },
  { name: "Fixed", part: 1, rule: "Then right again on a later practice exam.", day: "Exam", eg: "It comes up on your next practice exam. You get it." },
];

function Ring({ part }: { part: number }) {
  const r = 26;
  const around = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="31.5" fill="hsl(var(--background))" />
      <circle cx="32" cy="32" r={r} stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
      {part > 0 && (
        <circle
          cx="32" cy="32" r={r} stroke="currentColor" strokeWidth="3" strokeLinecap="round"
          strokeDasharray={`${around * part} ${around}`} transform="rotate(-90 32 32)"
        />
      )}
      {part === 1
        ? <path d="m23 32.5 6.2 6.2L41.5 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        : <circle cx="32" cy="32" r="10" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />}
    </svg>
  );
}

function Stages() {
  return (
    <section id="stages" className="px-6 pb-8 pt-20 sm:px-8 md:px-28 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2 {...fadeUp(0)} className="max-w-4xl text-4xl font-medium tracking-[-1.5px] md:text-6xl">
          Four stages from missed to <Serif>fixed.</Serif>
        </motion.h2>
        <motion.p {...fadeUp(0.08)} className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Getting it right a minute after it was explained doesn't count. Cold means you're asked before any teaching.
        </motion.p>
        <ol className="relative mt-14 grid gap-10 md:mt-16 md:grid-cols-4 md:gap-8">
          {STAGES.map((s, i) => (
            <motion.li key={s.name} {...fadeIn(stagger(i))} className="relative grid grid-cols-[4rem_minmax(0,1fr)] gap-x-6 md:block">
              {i < STAGES.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-10 left-8 top-16 w-px bg-border md:-right-8 md:bottom-auto md:left-16 md:top-8 md:h-px md:w-auto" />
              )}
              <Ring part={s.part} />
              <div className="md:mt-6">
                <h3 className="text-2xl font-medium tracking-[-0.5px]">{s.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-hero-subtitle/90 md:min-h-[4.9rem]">{s.rule}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="mr-2 font-medium text-foreground">{s.day}</span>{s.eg}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
        <motion.p {...fadeIn(0)} className="mt-14 max-w-3xl border-t border-border/30 pt-6 text-base leading-relaxed text-muted-foreground">
          <span className="text-foreground">A guess, a hint or a wrong answer starts the count again.</span>{" "}
          And if you miss it on a practice exam after getting it right, Lacuna marks it "Didn't transfer" and moves it up
          your list.
        </motion.p>
      </div>
    </section>
  );
}

/* Written for this site from Lacuna's own sample note (.lacuna/samples, Ectopic Pregnancy). The GitHub README has the same question.
   Each choice is a native <details>, so it works without JavaScript; the shared name keeps one open at a time.
   A wrong choice gets a narrower question and not the answer, as the tutor does it. */
const CHOICES = [
  { text: "Give methotrexate", right: false, reply: "Not yet. How sure are you that this isn't a normal pregnancy that's too early to see?" },
  { text: "Repeat the β-hCG in 48 hours", right: true, reply: "At 900 it's too early to count on seeing a normal pregnancy (the usual cutoff is somewhere from 1,500 to 3,500, depending on the hospital). This could be a normal early pregnancy, a miscarriage or an ectopic. She's stable, so there's time for a second level to help tell them apart. The trap is methotrexate: given now, it could end a normal pregnancy." },
  { text: "Take her for laparoscopy", right: false, reply: "Not yet. Look at her vitals and her abdomen again. What here says she can't wait?" },
  { text: "Reassure her and see her in four weeks", right: false, reply: "Not quite. Which dangerous diagnosis is still possible, and could it wait four weeks?" },
  { text: "Perform dilation and curettage", right: false, reply: "Not yet. What would you need to rule out before emptying the uterus?" },
];

function TryOne() {
  return (
    <Section id="try" glow="right">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div>
          <motion.div {...fadeIn(0)}><Label>Try a question</Label></motion.div>
          <motion.h2 {...fadeUp(0)} className="text-4xl font-medium tracking-[-1.5px] md:text-6xl">
            What's the next <Serif>best step?</Serif>
          </motion.h2>
          <motion.p {...fadeUp(0.08)} className="mt-8 text-base leading-relaxed text-hero-subtitle">
            A 27-year-old has light vaginal bleeding and mild cramping six weeks after her last period. Her blood pressure
            is 118/74, her pulse is 78 and her abdomen is soft. A pregnancy test is positive. Transvaginal ultrasound shows
            nothing in the uterus and nothing beside it. Her β-hCG is 900 mIU/mL.
          </motion.p>
        </div>
        <motion.div {...fadeUp(0.08)}>
          <p className="mb-4 text-sm text-muted-foreground">Pick one, and decide whether you're sure or guessing.</p>
          <div className="border-t border-border/30">
            {CHOICES.map((c, i) => (
              <details key={c.text} name="try" className="group border-b border-border/30">
                <summary className="flex min-h-11 cursor-pointer list-none items-baseline gap-4 py-4 text-base transition-colors hover:text-hero-subtitle group-open:font-semibold [&::-webkit-details-marker]:hidden">
                  <span className="w-5 shrink-0 font-serif text-xl italic text-muted-foreground">{"ABCDE"[i]}</span>
                  {c.text}
                </summary>
                <p className="pb-5 pl-9 text-sm leading-relaxed text-muted-foreground">
                  {c.right && <span className="font-medium text-foreground">Correct. </span>}
                  {c.reply}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            In Lacuna, a miss is saved with the reason and comes back cold on another day. A right guess earns no credit.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

function PartIcon({ Icon }: { Icon: typeof FileText }) {
  return (
    <div className="liquid-glass mx-auto mb-8 grid h-[200px] w-[200px] place-items-center rounded-full">
      <div className="grid h-32 w-32 place-items-center rounded-full border border-foreground/15">
        <div className="grid h-16 w-16 place-items-center rounded-full border border-foreground/30">
          <Icon className="h-7 w-7 text-foreground" strokeWidth={1.4} />
        </div>
      </div>
    </div>
  );
}

function Parts() {
  return (
    <section className="px-6 sm:px-8 pb-6 pt-28 md:px-28 md:pb-9 md:pt-36">
      <div className="mx-auto max-w-6xl text-center">
        <motion.h2 {...fadeUp(0)} className="text-5xl font-medium tracking-[-2px] md:text-7xl lg:text-8xl">
          Three parts. One <Serif>loop.</Serif>
        </motion.h2>
        <motion.p {...fadeUp(0.08)} className="mx-auto mb-24 mt-8 max-w-2xl text-lg text-muted-foreground">
          la·cu·na (noun) · a gap; a missing piece. Your notes, your misses and your tutor live in one folder, so every
          answer you give changes what you study next.
        </motion.p>
        <div className="mb-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {PARTS.map((p, i) => (
            <motion.div key={p.name} {...fadeUp(stagger(i))}>
              <PartIcon Icon={p.icon} />
              <h3 className="mb-2 text-base font-semibold">{p.name}</h3>
              <p className="mx-auto max-w-xs text-sm text-muted-foreground">{p.text}</p>
            </motion.div>
          ))}
        </div>
        <motion.p {...fadeIn(0)} className="text-center text-sm text-muted-foreground">
          Not a question bank. You bring study material you already own.
        </motion.p>
      </div>
    </section>
  );
}

type Word = { w: string; hi?: boolean };

function RevealWord({ word, progress, range }: { word: Word; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={word.hi ? "text-foreground" : "text-hero-subtitle"}>
      {word.w}{" "}
    </motion.span>
  );
}

function RevealText({ words, progress, from, to, className }: {
  words: Word[]; progress: MotionValue<number>; from: number; to: number; className: string;
}) {
  const step = (to - from) / words.length;
  return (
    <p className={className}>
      {words.map((word, i) => (
        <RevealWord key={i} word={word} progress={progress} range={[from + i * step, from + (i + 1) * step]} />
      ))}
    </p>
  );
}

const toWords = (s: string, hi: string[] = []): Word[] =>
  s.split(" ").map((w) => ({ w, hi: hi.includes(w.replace(/[.,]/g, "")) }));

const MISSION_1 = toWords(
  "A lucky guess earns nothing. A topic you've never been tested on is listed as untested, not as a strength.",
  ["guess", "nothing", "untested"]
);
const MISSION_2 = toWords(
  "When you were sure and still got it wrong, that goes on its own list. Those are the ones you'd never think to review."
);

function Mission() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  return (
    <section className="px-6 sm:px-8 pb-24 pt-0 md:px-28 md:pb-32">
      <div className="mx-auto max-w-5xl">
        <motion.div {...fadeUp(0)} className="mx-auto mb-16 aspect-square w-full max-w-[800px]">
          <LoopVideo {...VIDEOS.graph} className="h-full w-full object-cover" />
        </motion.div>
        <motion.p {...fadeIn(0)} className="-mt-10 mb-16 text-center text-xs text-muted-foreground/70">
          A vault growing: notes by subject, gaps linked to Weak Spots. Demo vault with made-up notes.
        </motion.p>
        <div ref={ref}>
          <RevealText
            words={MISSION_1}
            progress={scrollYProgress}
            from={0}
            to={0.6}
            className="text-2xl font-medium leading-snug tracking-[-1px] md:text-4xl lg:text-5xl"
          />
          <RevealText
            words={MISSION_2}
            progress={scrollYProgress}
            from={0.55}
            to={1}
            className="mt-10 text-xl font-medium leading-snug md:text-2xl lg:text-3xl"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="border-t border-border/30">
      <div className="px-6 sm:px-8 pb-12 pt-28 md:px-28 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeIn(0)}><Label>How it works</Label></motion.div>
          <motion.h2 {...fadeUp(0)} className="max-w-4xl text-4xl font-medium tracking-[-1.5px] md:text-6xl">
            Every miss, tagged with <Serif>why.</Serif> Ranked by exam coverage.
          </motion.h2>
        </div>
      </div>
      <div className="px-6 sm:px-8 pb-8 md:px-28">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 md:gap-24">
          {CLIPS.map((c, i) => (
            <motion.figure
              key={c.title}
              {...fadeUp(0)}
              className={`grid items-center gap-6 md:gap-14 ${i % 2 ? "md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]" : "md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"}`}
            >
              <div className={`overflow-hidden rounded-2xl border border-border/40 bg-card ${i % 2 ? "md:order-2" : ""}`}>
                <LoopVideo {...c.video} className="block aspect-[720/852] w-full object-cover md:aspect-[1080/658]" />
              </div>
              <figcaption className={i % 2 ? "md:order-1" : ""}>
                <span className="mb-3 block font-serif text-2xl italic text-muted-foreground">{i + 1}</span>
                <h3 className="mb-3 text-2xl font-medium tracking-[-0.5px] md:text-3xl">{c.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{c.text}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <motion.p {...fadeIn(0)} className="mx-auto mt-16 max-w-6xl text-xs text-muted-foreground/70">
          Real output from Lacuna's scripts, shortened, from a demo vault with made-up notes.
        </motion.p>
      </div>
      <div className="px-6 sm:px-8 pb-24 pt-16 md:px-28 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} {...fadeUp(stagger(i % 4))}>
              <h3 className="mb-2 text-base font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Session() {
  return (
    <Section id="session" glow="left">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div>
          <motion.div {...fadeIn(0)}><Label>Inside a tutoring session</Label></motion.div>
          <motion.h2 {...fadeUp(0)} className="text-4xl font-medium tracking-[-1.5px] md:text-6xl">
            Questions first. Answers <Serif>earned.</Serif>
          </motion.h2>
          <motion.p {...fadeUp(0.08)} className="mt-8 text-lg text-muted-foreground">
            A session is a conversation with your AI, in your vault, for about an hour. It's built on the Socratic
            method: the tutor teaches mostly by asking, so you do the reasoning. You start one by saying{" "}
            <span className="text-foreground">"teach me"</span>.
          </motion.p>
          <motion.div {...fadeUp(0.14)} className="mt-10">
            <p className="mb-4 text-sm text-muted-foreground">Say any of these at any time:</p>
            <div className="flex flex-wrap gap-2">
              {PHRASES.map((p) => (
                <span key={p} className="liquid-glass rounded-full px-4 py-2 text-sm text-hero-subtitle">"{p}"</span>
              ))}
            </div>
          </motion.div>
        </div>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {SESSION.map((s, i) => (
            <motion.li key={s.title} {...fadeUp(stagger(i % 2))} className="border-t border-border/30 pt-5">
              <span className="mb-3 block font-serif text-2xl italic text-muted-foreground">{i + 1}</span>
              <h3 className="mb-2 text-base font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
      <motion.p {...fadeIn(0)} className="mt-14 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
        The question loop is adapted from Jane Street's open-source{" "}
        <a className="underline underline-offset-4 hover:text-foreground" href={LINKS.janeStreet}>Socratic tutor skill</a>{" "}
        (MIT license). Lacuna adds board-style questions, teaching from your own notes, and saving every answer. Lacuna
        isn't affiliated with Jane Street.
      </motion.p>
    </Section>
  );
}

function Boundaries() {
  return (
    <Section id="boundaries" glow="right">
      <motion.div {...fadeIn(0)}><Label>Boundaries</Label></motion.div>
      <motion.h2 {...fadeUp(0)} className="mb-16 text-4xl font-medium tracking-[-1.5px] md:text-6xl">
        What it <Serif>isn't.</Serif>
      </motion.h2>
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        {BOUNDARIES.map((b, i) => (
          <motion.div key={b.title} {...fadeUp(stagger(i))} className="liquid-glass rounded-2xl p-6">
            <h3 className="mb-2 text-base font-semibold">{b.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{b.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function GetLacuna() {
  return (
    <section id="get" className="relative overflow-hidden border-t border-border/30 px-6 sm:px-8 py-32 md:px-28 md:py-44">
      <LoopVideo {...VIDEOS.graphWide} className="absolute inset-0 z-0 h-full w-full object-cover" />
      <div className="absolute inset-0 z-[1] bg-background/80" />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.div {...fadeIn(0)} className="mb-8"><LogoMark size="lg" /></motion.div>
        <motion.h2 {...fadeUp(0)} className="font-serif text-5xl italic md:text-7xl">Get {NAME}</motion.h2>
        <motion.p {...fadeUp(0.08)} className="mt-6 text-lg text-muted-foreground">
          Free to keep forever, and no terminal. The guide takes you through it in about ten minutes.
        </motion.p>
        <motion.div {...fadeUp(0.14)} className="mt-10 flex w-full flex-col items-center gap-3">
          <SendToComputer />
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="computer-only"><a href="install.html">Install with Claude</a></Button>
            <Button asChild variant="glass"><a href="install.html#other">Using another AI?</a></Button>
          </div>
        </motion.div>
        <motion.p {...fadeUp(0.21)} className="mt-8 max-w-md text-sm text-muted-foreground">
          Wondering what it can touch on your computer?{" "}
          <a className="text-foreground underline underline-offset-4" href="install.html#safe">See the list.</a>
        </motion.p>
      </div>
    </section>
  );
}

export default function Home() {
  /* Arriving from another page as index.html#how: scroll once the page has rendered. */
  useEffect(() => {
    const go = () => {
      const id = location.hash.slice(1);
      if (id) requestAnimationFrame(() => scrollToSection(id));
    };
    const t = setTimeout(go, 60);
    window.addEventListener("hashchange", go);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", go);
    };
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Navbar current="home" />
      <main>
        <Hero />
        <Stages />
        <TryOne />
        <Parts />
        <Mission />
        <HowItWorks />
        <Session />
        <Boundaries />
        <GetLacuna />
      </main>
      <Footer />
    </div>
  );
}
