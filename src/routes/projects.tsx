import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects - Ashish Gangwar" },
      { name: "description", content: "Selected projects by Ashish Gangwar including Jan Sevak, Sevak Abhiyaan, UK Portal, Aawara Safar, Ashu Store and more." },
      { property: "og:title", content: "Projects - Ashish Gangwar" },
      { property: "og:description", content: "Explore projects built by Ashish - web apps, e-commerce and creative experiences." },
    ],
  }),
  component: Projects,
});

type Project = {
  title: string;
  desc: string;
  url: string;
  tag: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    title: "Buildora Store",
    desc: "Cloudflare Workers powered storefront with auto-config - fast, edge-deployed shopping experience.",
    url: "https://buildora.jacksonashish1122.workers.dev/",
    tag: "E-commerce",
    accent: "from-rose-400 to-fuchsia-500",
  },
  {
    title: "Jan Sevak",
    desc: "A civic-tech platform connecting citizens with public service initiatives and grievance redressal.",
    url: "https://jan-sevak.jacksonashish1122.workers.dev/",
    tag: "Web App",
    accent: "from-fuchsia-500 to-violet-500",
  },
  {
    title: "Sevak Abhiyaan",
    desc: "Movement portal for community drives, volunteer onboarding and social campaigns.",
    url: "https://sevakabhiyaan.jacksonashish1122.workers.dev/",
    tag: "Platform",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "UK Portal",
    desc: "Information portal for Uttarakhand-focused services with a clean, accessible UI.",
    url: "https://uk-portal.jacksonashish1122.workers.dev/#",
    tag: "Portal",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    title: "Aawara Safar",
    desc: "A travel & journal experience celebrating wandering - stories, places and people.",
    url: "https://aawara-safar.pages.dev/",
    tag: "Travel",
    accent: "from-orange-400 to-pink-500",
  },
  {
    title: "Ashu Store",
    desc: "E-commerce website using HTML, CSS, JavaScript and Node.js - full storefront experience.",
    url: "https://ashu-ecom.netlify.app/",
    tag: "E-commerce",
    accent: "from-yellow-400 to-orange-500",
  },
  {
    title: "Weather App",
    desc: "A sleek weather forecast app with real-time data, location search and a clean responsive UI.",
    url: "https://weatherapp-rfq.pages.dev/",
    tag: "Web App",
    accent: "from-sky-400 to-blue-600",
  },
  {
    title: "Parallax Web",
    desc: "A parallax-scrolling showcase of my social presence built with HTML, CSS & Node.js.",
    url: "https://ashu-parallax.netlify.app/",
    tag: "Showcase",
    accent: "from-indigo-400 to-purple-500",
  },
];

function Projects() {
  return (
    <PageTransition>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-display text-5xl font-bold md:text-6xl">
          My <span className="text-gradient text-glow">Projects</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A selection of work - from civic platforms to e-commerce and creative experiments.
        </p>
      </motion.div>

      <section className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all hover:border-[var(--neon)]/60 hover:shadow-[0_0_40px_oklch(0.72_0.22_310_/_0.35)]"
          >
            {/* gradient blob */}
            <div className={`absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl transition-opacity group-hover:opacity-40`} />
            {/* corner arrow */}
            <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-foreground/70 transition-all group-hover:border-[var(--neon)] group-hover:text-foreground group-hover:rotate-12">
              <ArrowUpRight size={16} />
            </div>

            <div className="relative">
              <span className={`inline-flex rounded-full bg-gradient-to-r ${p.accent} bg-clip-text px-0 text-xs font-mono font-bold uppercase tracking-wider text-transparent`}>
                {p.tag}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-gradient">
                Visit
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>

            {/* shimmer line */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--neon)] to-transparent opacity-0 group-hover:opacity-100" />
          </motion.a>
        ))}
      </section>
    </PageTransition>
  );
}
