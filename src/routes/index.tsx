import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Sparkles, Code2, Palette, Rocket, Coffee, Quote, MapPin, Briefcase, GraduationCap, Heart } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import ashu from "@/assets/ashu.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashish Gangwar - Frontend Developer" },
      { name: "description", content: "Hi, I'm Ashish - a passionate frontend developer crafting modern, animated web experiences with React, JavaScript and Python." },
      { property: "og:title", content: "Ashish Gangwar - Frontend Developer" },
      { property: "og:description", content: "Modern animated portfolio of Ashish Gangwar." },
    ],
  }),
  component: Home,
});

const ROLES = ["Frontend Developer", "Web Developer", "Photo Editor", "Video Editor"];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i % ROLES.length];
    const speed = del ? 40 : 70;
    const t = setTimeout(() => {
      if (!del) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDel(true), 1200);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((x) => x + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-gradient text-glow">
      {text}
      <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-[var(--neon)] animate-pulse" />
    </span>
  );
}

function Home() {
  return (
    <PageTransition>
      <section className="relative grid items-center gap-12 py-8 md:grid-cols-2 md:py-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/80">
            <Sparkles size={14} className="text-[var(--neon)]" />
            Available for freelance
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
            Hi, I'm{" "}
            <span className="text-gradient text-glow">Ashish</span>
          </h1>
          <p className="text-xl text-foreground/80 md:text-2xl">
            and I am a passionate
          </p>
          <div className="text-2xl font-semibold md:text-4xl min-h-[2.5rem]">
            <Typewriter />
          </div>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">
            I craft modern, performant, and visually striking web experiences -
            blending clean code with bold design.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://drive.google.com/file/d/1YfCaZovtLc336HCiQHq5_eeHBN3HbTdh/view"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-6 py-3 text-sm font-semibold text-background animate-pulse-glow transition-transform hover:scale-105"
            >
              <Download size={16} /> Download Resume
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
            </a>
            <a
              href="https://github.com/Ashish19112001"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-[var(--neon)]/60 hover:bg-white/10 hover:shadow-[0_0_25px_var(--neon)]"
            >
              <Github size={16} /> Visit Github
            </a>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-foreground/80 hover:text-foreground"
            >
              See projects <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto"
        >
          <div className="relative h-[300px] w-[300px] md:h-[420px] md:w-[420px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--neon)] via-fuchsia-500 to-[var(--neon-2)] blur-2xl opacity-60 animate-pulse-glow" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[var(--neon)] to-[var(--neon-2)] animate-spin-slow [mask:radial-gradient(circle,transparent_60%,black_61%)]" />
            <div className="absolute inset-4 overflow-hidden rounded-full ring-2 ring-white/20 animate-float">
              <img src={ashu} alt="Ashish Gangwar" className="h-full w-full object-cover" />
            </div>
            {/* floating chips */}
            {[
              { label: "React", top: "10%", left: "-8%" },
              { label: "JS", top: "70%", left: "-6%" },
              { label: "Python", top: "5%", right: "-10%" },
              { label: "CSS", top: "75%", right: "-4%" },
            ].map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.15, type: "spring" }}
                style={c as React.CSSProperties}
                className="absolute glass rounded-full px-3 py-1.5 text-xs font-mono font-semibold text-gradient animate-float"
              >
                {c.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats strip */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {[
          { k: "7+", v: "Projects Shipped" },
          { k: "3+", v: "Years Coding" },
          { k: "10+", v: "Happy Clients" },
          { k: "∞", v: "Cups of Chai" },
        ].map((s, i) => (
          <motion.div
            key={s.v}
            whileHover={{ y: -4 }}
            transition={{ delay: i * 0.05 }}
            className="border-gradient relative rounded-2xl p-5 text-center"
          >
            <div className="text-3xl font-display font-bold text-gradient">{s.k}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* What I Do */}
      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--neon)]">What I Do</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Crafting <span className="text-gradient text-glow">digital magic</span>
          </h2>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { Icon: Code2, title: "Web Development", desc: "Building responsive, fast and accessible websites with React & modern JavaScript." },
            { Icon: Palette, title: "Photo & Video Editing", desc: "Crafting visuals that tell stories - from color grading to cinematic edits." },
            { Icon: Rocket, title: "Creative Projects", desc: "Shipping passion projects like Jan Sevak, UK Portal & Aawara Safar." },
          ].map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass relative overflow-hidden rounded-2xl p-6 transition-all hover:shadow-[0_0_40px_var(--neon)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--neon)] opacity-0 blur-3xl transition-opacity group-hover:opacity-30" />
              <div className="relative">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--neon-2)]/20 p-3">
                  <Icon className="text-[var(--neon)]" size={24} />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About me strip */}
      <section className="mt-24 grid gap-10 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--neon-2)]">A Little About Me</p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Code, <span className="text-gradient">chai</span> & creativity.
          </h2>
          <p className="text-muted-foreground md:text-lg">
            I'm Ashish - a self-taught developer from India who fell in love with the web because
            it lets you build anything you can imagine. When I'm not writing code, you'll find me
            editing reels, exploring new tools, or sipping endless cups of chai while sketching
            out my next idea.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { Icon: MapPin, label: "Based in", value: "India" },
              { Icon: Briefcase, label: "Focus", value: "Frontend & Web" },
              { Icon: GraduationCap, label: "Learning", value: "Always" },
              { Icon: Heart, label: "Loves", value: "Clean UI" },
            ].map(({ Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass flex items-center gap-3 rounded-xl p-3"
              >
                <Icon size={18} className="text-[var(--neon)]" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
                  <div className="text-sm font-semibold">{value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="border-gradient relative overflow-hidden rounded-3xl p-8">
            <Quote className="absolute -right-4 -top-4 text-[var(--neon)] opacity-20" size={120} />
            <p className="relative font-display text-xl italic leading-relaxed md:text-2xl">
              "I don't just build websites - I craft <span className="text-gradient">experiences</span> that
              feel alive, look bold, and make people stop scrolling."
            </p>
            <div className="relative mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)] glow" />
              <div>
                <div className="font-semibold">Ashish Gangwar</div>
                <div className="text-xs text-muted-foreground">Frontend Developer & Creator</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Journey timeline */}
      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--neon)]">My Journey</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            From curious kid to <span className="text-gradient text-glow">creator</span>
          </h2>
        </motion.div>
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--neon)] via-[var(--neon-2)] to-transparent" />
          {[
            { year: "2021", title: "Started Coding", desc: "Wrote my first HTML page and got hooked instantly." },
            { year: "2022", title: "Dived into React", desc: "Discovered components, hooks and the joy of modern frontend." },
            { year: "2023", title: "First Real Projects", desc: "Built Ashu Store (e-commerce), Weather App and Parallax Web using HTML, CSS & JavaScript." },
            { year: "2024", title: "Sharpening the Craft", desc: "Kept shipping web experiments - refining JavaScript, Node.js and responsive UI work." },
            { year: "2025", title: "Going Full Creative", desc: "Built Aawara Safar and started exploring Python alongside deeper frontend work." },
            { year: "2026", title: "Anirat Contracts Pvt Ltd", desc: "Joined Anirat Contracts Pvt Ltd - designed project-proposal interfaces: Jan Sevak, Sevak Abhiyaan & UK Portal." },
          ].map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-6 flex items-start gap-4 pl-10"
            >
              <div className="absolute left-4 top-2 -translate-x-1/2">
                <div className="h-3 w-3 rounded-full bg-[var(--neon)] shadow-[0_0_15px_var(--neon)]" />
              </div>
              <div className="glass flex-1 rounded-xl p-4">
                <div className="font-mono text-xs text-[var(--neon-2)]">{item.year}</div>
                <div className="mt-1 font-display text-lg font-semibold">{item.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24"
      >
        <div className="border-gradient relative overflow-hidden rounded-3xl p-10 text-center md:p-14">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon)]/10 via-transparent to-[var(--neon-2)]/10" />
          <div className="relative">
            <Coffee className="mx-auto mb-4 text-[var(--neon)]" size={32} />
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Got an idea? <span className="text-gradient text-glow">Let's build it.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Whether it's a portfolio, a startup landing page, or a wild creative experiment -
              I'm always down to collaborate over a cup of chai.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-7 py-3.5 text-sm font-semibold text-background animate-pulse-glow transition-transform hover:scale-105"
            >
              Start a Conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.section>
    </PageTransition>
  );
}
