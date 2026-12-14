import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Github,
  Linkedin, Mail, Send, Sparkles, Terminal, Heart, MousePointer2
} from "lucide-react";
import AnalyticsTracker from "./components/AnalyticsTracker.jsx";
import aishu from "./assets/characters/aishu-standing.webp";
import coding from "./assets/characters/aishu-coding.webp";
import celebrate from "./assets/characters/aishu-celebrate.webp";
import thinking from "./assets/characters/aishu-thinking.webp";
import sleepy from "./assets/characters/aishu-sleepy.webp";
import peeking from "./assets/characters/aishu-peeking.webp";
import bytey from "./assets/characters/bytey.webp";
import earlyMilestonesBoard from "./assets/journey/early-milestones-board.webp";
import learningProjectsBoard from "./assets/journey/learning-projects-board.webp";

const NAV = ["hello", "about", "toolbox", "projects", "journey", "contact"];
const projects = [
  {
    number: "01", name: "Finora", type: "AI · FINTECH",
    description: "A financial analytics engine that understands spending patterns, categorizes transactions with machine learning, and turns everyday expenses into clearer decisions.",
    stack: ["React", "Node.js", "MongoDB", "Python", "Scikit-learn"],
    live: "https://finora-lovat-omega.vercel.app/login",
    github: "https://github.com/KeerthiPriyaMalyala/finora",
    note: "Making money feel less mysterious."
  },
  {
    number: "02", name: "AstraOS", type: "AI · CIVIC TECH",
    description: "An AI-powered civic intelligence platform that helps communities report issues, routes complaints intelligently, and makes public-service progress easier to follow.",
    stack: ["React", "Express", "MongoDB", "FastAPI", "YOLO"],
    live: "https://astraoss.vercel.app/",
    github: "https://github.com/KeerthiPriyaMalyala/astraos",
    note: "Technology with people at the center."
  },
  {
    number: "03", name: "BloopTalk", type: "WEB · ACCESSIBILITY",
    description: "A playful text-to-speech experience with voice choices and adjustable pitch and speed, built to make listening to written content simple and approachable.",
    stack: ["HTML", "CSS", "JavaScript", "Web Speech API"],
    live: "https://blooptalk.netlify.app/",
    github: "https://github.com/KeerthiPriyaMalyala/blooptalk",
    note: "A little voice for your words."
  }
];

function Doodle({ children, className = "" }) {
  return <span className={`doodle ${className}`}>{children}</span>;
}

function SectionTag({ children }) {
  return <p className="section-tag"><span /> {children}</p>;
}

function Navbar({ active, goTo }) {
  return (
    <header className="topbar">
      <a className="brand-mark" href="#hello" onClick={(e) => { e.preventDefault(); goTo(0); }}>
        kp<span>.</span><small> / coder & developer</small>
      </a>
      <nav aria-label="Main navigation">
        {NAV.map((item, i) => (
          <button key={item} className={active === i ? "nav-link active" : "nav-link"} onClick={() => goTo(i)}>
            <span className="nav-index">0{i + 1}</span>{item}
          </button>
        ))}
      </nav>
      <a className="availability" href="mailto:keerthipriyamalyalas@gmail.com"><i /> open to opportunities</a>
    </header>
  );
}

function App() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [openJourneyBoard, setOpenJourneyBoard] = useState(null);

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const target = [...track.children].find((panel) => panel.dataset.nav === NAV[index]);
    target?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const panels = [...track.children];
      let current = panels[0];
      for (const panel of panels) {
        if (panel.offsetLeft <= track.scrollLeft + track.clientWidth * 0.45) current = panel;
      }
      const navIndex = NAV.indexOf(current?.dataset.nav || "hello");
      setActive(Math.max(0, navIndex));
    };
    const onWheel = (event) => {
      if (window.innerWidth <= 760) return;
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        track.scrollBy({ left: event.deltaY * 1.05, behavior: "auto" });
      }
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onWheel);
    };
  }, []);

 
const handleSubmit = async (event) => {
  event.preventDefault();

  // Save the form before the async operation.
  const form = event.currentTarget;

  setSending(true);

  try {
    await emailjs.sendForm(
      "service_9akgazv",
      "template_bksq5c9",
      form,
      "5hYAlmn3OLD2KxQog"
    );

    setSent(true);
    form.reset();
  } catch (error) {
    console.error("EmailJS submission failed:", error);
    alert("Couldn't send just now. Please email me directly instead.");
  } finally {
    setSending(false);
  }
};


  return (
    <main className="portfolio-shell">
      <AnalyticsTracker />
      <Navbar active={active} goTo={goTo} />
      <div className="paper-grain" aria-hidden="true" />
      <div className="side-note">A LITTLE WORLD OF IDEAS <span>✳</span> EST. 2026</div>
      <div className="progress-rail"><span style={{ width: `${((active + 1) / NAV.length) * 100}%` }} /></div>

      <div className="horizontal-track" ref={trackRef}>
        <section className="panel hero-panel" id="hello" data-nav="hello">
          <div className="hero-copy">
            <SectionTag>HELLO, WORLD!</SectionTag>
            <p className="handwritten intro-note">A curious mind with a keyboard <Doodle>♡</Doodle></p>
            <h1>Turning <span>curiosity</span><br />into things that <em>work.</em></h1>
            <p className="hero-description">I'm <strong>Keerthi Priya Malyala</strong> — a computer science student, full-stack developer and AI/ML enthusiast who loves building useful things for real people.</p>
            <div className="hero-actions">
              <button className="button-red" onClick={() => goTo(3)}>Explore my work <ArrowUpRight size={17} /></button>
              <a className="text-link" href="https://drive.google.com/file/d/1Dxr_K_tUvHuYn9sMj1OTz2UMIIMwQ0RW/view?usp=sharing" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-footnote"><span>✳</span> BUILD WITH PURPOSE. LEARN WITHOUT LIMITS.</div>
          </div>
          <div className="hero-art">
            <div className="sunburst" />
            <div className="hero-sticker sticker-one handwritten">let's make<br />something cool!</div>
            <div className="hero-sticker sticker-two">✳</div>
            <img className="character standing" src={aishu} alt="Aishu, the portfolio's chibi programmer character" />
            <div className="bytey-bubble"><img src={bytey} alt="Bytey, Aishu's tiny robot sidekick" /><span>Hi! I'm Bytey <Heart size={12} fill="currentColor" /></span></div>
            <div className="hero-caption">currently powered by<br /><b>curiosity & coffee</b></div>
          </div>
          <button className="panel-next" onClick={() => goTo(1)}>SCROLL TO EXPLORE <ArrowRight size={15} /></button>
        </section>

        <section className="panel about-panel" id="about" data-nav="about">
          <div className="about-art">
            <div className="tape tape-a" /><img src={thinking} alt="Aishu thinking through an idea" />
            <span className="scribble scribble-a handwritten">hmm... what if?</span>
            <span className="about-stamp">MADE OF<br />CURIOSITY</span>
          </div>
          <div className="panel-copy">
            <SectionTag>A LITTLE ABOUT ME</SectionTag>
            <h2>Curiosity is<br />my <em>starting point.</em></h2>
            <p>I'm pursuing B.Tech in Computer Science at the Institute of Aeronautical Engineering, Hyderabad. I enjoy connecting the dots between code, people, and problems worth solving.</p>
            <p>From building full-stack products to exploring machine learning, I like understanding how things work — and then making them work a little better.</p>
            <div className="fact-row">
              <div><b>9.49</b><span>CGPA / 10</span></div>
              <div><b>1000+</b><span>DSA problems</span></div>
              <div><b>50+</b><span>teaching hours</span></div>
            </div>
            <Doodle className="about-heart">♡</Doodle>
          </div>
          <span className="panel-number">02 / 06</span>
        </section>

        <section className="panel toolbox-panel" id="toolbox" data-nav="toolbox">
          <div className="toolbox-heading">
            <SectionTag>MY LITTLE TOOLBOX</SectionTag>
            <h2>Tools I use to<br /><em>bring ideas alive.</em></h2>
            <p>Not a list to collect — a toolkit I keep learning, testing and growing.</p>
            <img src={coding} alt="Aishu working on her laptop" className="toolbox-character" />
          </div>
          <div className="toolbox-groups">
            {[
  [
    "01",
    "Programming & Development",
    "Java · Python · C · JavaScript · SQL · React · HTML · CSS · Tailwind CSS · Responsive UI · Node.js · Express.js · REST APIs · Authentication",
  ],
  [
    "02",
    "Databases & Tools",
    "MongoDB · MySQL · Git · GitHub · Postman · VS Code · NumPy · Pandas · Matplotlib · Seaborn",
  ],
  [
    "03",
    "AI & Machine Learning",
    "Supervised & Unsupervised Learning · ANN · CNN · RNN · NLP · TF-IDF · Bag of Words · Transformers · Attention · Data Preprocessing · Model Evaluation · Scikit-learn",
  ],
  [
    "04",
    "Generative & Agentic AI",
    "Generative AI · LLMs · Prompt Engineering · RAG · AI Agents · Multi-Agent Systems · Agentic Workflows",
  ],
  [
    "05",
    "Cloud, DevOps & System Design",
    "Cloud Computing · Docker · CI/CD · Vercel · Render · HLD · LLD · OOP · Data Structures & Algorithms",
  ],
].map(([n, title, detail]) => <article className="tool-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight size={18} /></article>)}
            <div className="toolbox-note handwritten">always adding new tools <span>✎</span></div>
          </div>
          <span className="panel-number">03 / 06</span>
        </section>

        <section className="panel projects-panel" id="projects" data-nav="projects">
          <div className="projects-heading">
            <SectionTag>SELECTED BUILDS · 2025—26</SectionTag>
            <h2>Ideas that made<br />it <em>out of my head.</em></h2>
            <p>A few things I've built with curiosity, persistence and a lot of debugging.</p>
            <img src={celebrate} alt="Aishu celebrating a successful build" />
            <span className="handwritten project-doodle">ship it! <Heart size={15} /></span>
          </div>
          <div className="project-list">
            {projects.map((project) => <article className="project-sheet" key={project.name}>
              <div className="project-top"><span>{project.number} / 03</span><span>{project.type}</span></div>
              <h3>{project.name}<ArrowUpRight size={22} /></h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-bottom"><span className="handwritten">{project.note}</span><div><a href={project.live} target="_blank" rel="noreferrer">LIVE <ArrowUpRight size={13} /></a><a href={project.github} target="_blank" rel="noreferrer">SOURCE <Github size={13} /></a></div></div>
            </article>)}
          </div>
          <span className="panel-number">04 / 06</span>
        </section>

        <section className="panel journey-page journey-page-one" id="journey" data-nav="journey">
          <div className="journey-page-heading">
            <SectionTag>CHAPTER 01 · THE FOUNDATION</SectionTag>
            <h2>A journey made<br />of <em>tiny brave steps.</em></h2>
            <p>Not every milestone arrives with a trophy. Some look like a difficult concept finally making sense, a bug solved after midnight, or the courage to try something unfamiliar.</p>
            <div className="journey-learning-note handwritten">every line of code taught me something <span>♡</span></div>
            <img src={peeking} alt="Aishu peeking into her journey scrapbook" />
          </div>
          <div className="hanging-journey">
            <div className="journey-thread" />
            <article className="hanging-memory memory-high"><span className="memory-date">2024 — 2028</span><div className="memory-paper"><small>THE BEGINNING</small><h3>B.Tech · Computer Science</h3><p>Institute of Aeronautical Engineering, Hyderabad. Building my foundations in programming, algorithms, systems and the habit of learning how to learn.</p><b>LEARNING TO THINK LIKE A DEVELOPER</b></div></article>
            <article className="hanging-memory memory-low"><span className="memory-date">A DAILY PRACTICE</span><div className="memory-paper"><small>THE PROBLEM-SOLVING YEARS</small><h3>1000+ problems solved</h3><p>Practising DSA across LeetCode and GeeksforGeeks taught me to slow down, question assumptions, explore edge cases and keep going when the first idea fails.</p><b>CONSISTENCY OVER QUICK WINS</b></div></article>
            <article className="hanging-memory memory-high"><span className="memory-date">2026 — NOW</span><div className="memory-paper"><small>SHARING WHAT I KNOW</small><h3>Python Tutor · Preply</h3><p>50+ teaching and live-coding hours. Explaining concepts to learners has made me more patient, structured and thoughtful about the way I communicate technical ideas.</p><b>TEACHING IS ANOTHER WAY TO LEARN</b></div></article>
          </div>
          <span className="journey-page-count">01 / 03 · KEEP GOING →</span>
        </section>

        <section className="panel journey-page journey-page-two" data-nav="journey">
          <div className="journey-page-heading compact-heading">
            <SectionTag>CHAPTER 02 · OUT IN THE WORLD</SectionTag>
            <h2>Show up. Try.<br /><em>Learn. Repeat.</em></h2>
            <p>Competitions and collaborative challenges pushed me beyond familiar problems. They taught me to think under pressure, communicate clearly and turn an idea into something I can stand behind.</p>
            <img src={celebrate} alt="Aishu celebrating a milestone" />
          </div>
          <div className="hanging-journey competition-journey">
            <div className="journey-thread" />
            <article className="hanging-memory memory-low"><span className="memory-date">RECOGNITION</span><div className="memory-paper award-paper"><small>SCHOLARSHIP</small><h3>Infosys STEM Stars Scholar</h3><p>A meaningful recognition that encourages me to keep growing in STEM and make the most of every learning opportunity.</p><b>KEEP THE CURIOSITY ALIVE</b></div></article>
            <article className="hanging-memory memory-high"><span className="memory-date">NATIONAL LEVEL</span><div className="memory-paper award-paper"><small>HACKATHON</small><h3>National-level hackathon runner up</h3><p>Working through a time-bound challenge strengthened my ability to collaborate, prioritise and build with a real outcome in mind.</p><b>IDEAS BECOME REAL THROUGH TEAMWORK</b></div></article>
            <article className="hanging-memory memory-low"><span className="memory-date">INTER-COLLEGE</span><div className="memory-paper award-paper"><small>TECHNICAL PRESENTATION</small><h3>2nd Prize</h3><p>Presenting a technical idea helped me practise research, structure a clear story and explain the “why” behind the technology.</p><b>GOOD IDEAS DESERVE CLEAR STORIES</b></div></article>
            <article className="hanging-memory memory-high"><span className="memory-date">ALONG THE WAY</span><div className="memory-paper award-paper"><small>MORE TO COME</small><h3>Every attempt counts</h3><p>Each event, submission and conversation leaves me with something useful — even when the result is simply a better next attempt.</p><b>STILL LEARNING. STILL SHOWING UP.</b></div></article>
          </div>
          <span className="journey-page-count">02 / 03 · ONE MORE CHAPTER →</span>
        </section>

        <section className="panel journey-page journey-page-three" data-nav="journey">
          <div className="certificate-intro">
            <SectionTag>CHAPTER 03 · THE MEMORY WALL</SectionTag>
             <h2>Little papers.<br /><em>Milestones that matter.</em></h2>
  <p>A collection of moments that mark my journey so far — achievements, learning experiences, presentations, and memories I'm proud to have made along the way.</p>
            <div className="certificate-instructions handwritten">tap a board to take a closer look! <span>♡</span></div>
            <img src={peeking} alt="Aishu peeking at the scrapbook wall" />
          </div>
          <div className="journey-board-wall">
            <div className="board-thread" aria-hidden="true"><span>♡</span><span>✳</span></div>
            <button className="journey-board hanging-board board-first" onClick={() => setOpenJourneyBoard({src: earlyMilestonesBoard, title: "Early milestones & recognitions", note: "CodeStorm 2K25 · IGNITE 2K25 · SkillsUp learning certificates · programming certificates · AI for Techies"})}>
              <span className="board-pin">⌁</span>
              <img src={earlyMilestonesBoard} alt="Collage of early certificates, college event recognitions and learning milestones" />
              <span className="board-caption"><b>01 · Early milestones</b><small>College events, participation & first certificates</small></span>
            </button>
            <button className="journey-board hanging-board board-second" onClick={() => setOpenJourneyBoard({src: learningProjectsBoard, title: "Learning, building & semester memories", note: "Semester 3 results · Express.js · Git · MongoDB · JavaScript · TechnoSpark 2K25 · project snapshots"})}>
              <span className="board-pin">⌁</span>
              <img src={learningProjectsBoard} alt="Collage of semester results, course certificates, project screenshots and a TechnoSpark award" />
              <span className="board-caption"><b>02 · Learning & building</b><small>Course completions, project snapshots & academic progress</small></span>
            </button>
            <div className="wall-side-note handwritten">little by little, it all adds up <span>♡</span></div>
            <div className="bytey-wall-note"><img src={bytey} alt="Bytey" /><span>I'll keep these safe! ♡</span></div>
          </div>
          {openJourneyBoard && (
            <div className="journey-lightbox" role="dialog" aria-modal="true" aria-label={openJourneyBoard.title} onClick={() => setOpenJourneyBoard(null)}>
              <button className="journey-lightbox-close" aria-label="Close image" onClick={() => setOpenJourneyBoard(null)}>×</button>
              <div className="journey-lightbox-content" onClick={(event) => event.stopPropagation()}>
                <img src={openJourneyBoard.src} alt={openJourneyBoard.title} />
                <div><h3>{openJourneyBoard.title}</h3><p>{openJourneyBoard.note}</p><small>Original uploaded collage · tap outside or × to close</small></div>
              </div>
            </div>
          )}
          <span className="journey-page-count">03 / 03 · MORE CHAPTERS AHEAD ♡</span>
        </section>

        <section className="panel contact-panel" id="contact" data-nav="contact">
          <div className="contact-copy">
            <SectionTag>YOUR TURN!</SectionTag>
            <h2>Have a good<br /><em>idea?</em></h2>
            <p>Let's talk about building something meaningful, solving a tricky problem, or creating a little bit of internet magic.</p>
            <div className="social-links">
              <a href="mailto:keerthipriyamalyalas@gmail.com"><Mail size={17} /> Email</a>
              <a href="https://github.com/KeerthiPriyaMalyala" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/keerthipriyamalyala/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
            <img src={sleepy} alt="Sleepy Aishu after a long coding session" />
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="form-kicker handwritten">drop a little note <Heart size={14} /></p>
            <label>Your name<input name="name" placeholder="What should I call you?" required /></label>
            <label>Your email<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>Your message<textarea name="message" rows="4" placeholder="Tell me what's on your mind..." required /></label>
            <button className="button-red" type="submit" disabled={sending}>{sending ? "Sending..." : sent ? "Send another note" : "Send message"} <Send size={16} /></button>
            {sent && <p className="success-note">Your note is on its way. Thank you! ♡</p>}
          </form>
          <div className="contact-footer"><span>© {new Date().getFullYear()} KEERTHI PRIYA MALYALA</span><span>MADE WITH CODE, CARE & A LITTLE CHAOS <Heart size={12} fill="currentColor" /></span></div>
          <span className="panel-number">06 / 06</span>
        </section>
      </div>
      <div className="mobile-controls">
        <button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0}><ArrowLeft size={17} /></button>
        <span>0{active + 1} / 06</span>
        <button onClick={() => goTo(Math.min(5, active + 1))} disabled={active === 5}><ArrowRight size={17} /></button>
      </div>
    </main>
  );
}

export default App;
