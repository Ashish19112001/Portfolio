import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/site/PageTransition";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Skills - Ashish Gangwar" },
      { name: "description", content: "About Ashish Gangwar - technical & professional skills including React, JavaScript, Python, CSS and more." },
      { property: "og:title", content: "About & Skills - Ashish Gangwar" },
      { property: "og:description", content: "Skills and journey of frontend developer Ashish Gangwar." },
    ],
  }),
  component: About,
});

const TECH = [
  { name: "HTML", level: 90, color: "from-orange-500 to-amber-400" },
  { name: "CSS", level: 85, color: "from-blue-500 to-cyan-400" },
  { name: "JavaScript", level: 80, color: "from-yellow-400 to-amber-500" },
  { name: "React", level: 75, color: "from-cyan-400 to-teal-400" },
  { name: "Python", level: 70, color: "from-indigo-500 to-blue-400" },
];

const RADIAL = [
  { name: "Creativity", value: 90 },
  { name: "Communication", value: 70 },
  { name: "Problem Solving", value: 90 },
  { name: "TeamWork", value: 80 },
];

function Radial({ value, name }: { value: number; name: string }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="relative flex flex-col items-center"
    >
      <svg viewBox="0 0 200 200" className="h-44 w-44 -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="oklch(1 0 0 / 0.08)" strokeWidth="10" />
        <motion.circle
          cx="100" cy="100" r={r} fill="none"
          stroke="url(#grad)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (c * value) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 8px oklch(0.72 0.22 310 / 0.7))" }}
        />
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.22 310)" />
            <stop offset="100%" stopColor="oklch(0.78 0.18 195)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-2xl font-bold text-gradient">{value}%</div>
      </div>
      <div className="mt-2 text-sm font-medium text-foreground/80">{name}</div>
    </motion.div>
  );
}

function About() {
  return (
    <PageTransition>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-display text-5xl font-bold md:text-6xl">
          About <span className="text-gradient text-glow">Me</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A frontend developer who loves blending clean code with bold,
          motion-rich design. Always learning, always shipping.
        </p>
      </motion.div>

      {/* Technical Skills */}
      <section className="mt-16">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <div className="mx-auto mt-10 grid max-w-3xl gap-5">
          {TECH.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border-gradient rounded-2xl p-5"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display font-semibold">{s.name}</span>
                <span className="font-mono text-sm text-foreground/70">{s.level}%</span>
              </div>
              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${s.color} relative`}
                >
                  <span className="absolute inset-0 shimmer" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Professional / Radial */}
      <section className="mt-20">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
          Professional <span className="text-gradient">Skills</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {RADIAL.map((r) => (
            <Radial key={r.name} {...r} />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
