import { Github, Linkedin, Instagram, Twitter, Mail, Heart } from "lucide-react";
import { motion } from "framer-motion";

const SOCIALS = [
  { Icon: Github, href: "https://github.com/Ashish19112001", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/ashish-gangwar-94b0a4256", label: "LinkedIn" },
  { Icon: Twitter, href: "https://x.com/Ashishg87181491", label: "Twitter" },
  { Icon: Instagram, href: "https://www.instagram.com/derek_ashu", label: "Instagram" },
  { Icon: Mail, href: "mailto:jacksonashish1122@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* glowing top divider */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon)] to-transparent" />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-[60%] -translate-x-1/2 rounded-full bg-[var(--neon)]/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-1.5 text-sm text-muted-foreground"
        >
          © {new Date().getFullYear()} <span className="text-gradient font-semibold">Ashish Gangwar</span>
          · Crafted with <Heart size={14} className="text-[var(--neon)] animate-pulse" fill="currentColor" />
        </motion.p>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3, scale: 1.08 }}
              className="glow-ring relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-colors hover:text-foreground"
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
