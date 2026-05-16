import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, Send, Facebook, Twitter, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - Ashish Gangwar" },
      { name: "description", content: "Get in touch with Ashish Gangwar - let's work together on your next web project." },
      { property: "og:title", content: "Contact - Ashish Gangwar" },
      { property: "og:description", content: "Reach out to Ashish for freelance & collaboration." },
    ],
  }),
  component: Contact,
});

const SOCIALS = [
  { Icon: Facebook, href: "https://www.facebook.com/ashish.gangwar.16547", label: "Facebook" },
  { Icon: Twitter, href: "https://x.com/Ashishg87181491", label: "Twitter" },
  { Icon: Instagram, href: "https://www.instagram.com/derek_ashu", label: "Instagram" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/ashish-gangwar-94b0a4256", label: "LinkedIn" },
  { Icon: MessageCircle, href: "https://api.whatsapp.com/send?phone=9412575764", label: "WhatsApp" },
];

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    const loadingId = toast.loading("Sending your message...");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Failed to send");
      }
      if (data?.emailDelivered === false) {
        toast.warning("Message saved, but email delivery is delayed", {
          id: loadingId,
          description: "I'll still receive it - thanks for reaching out!",
        });
      } else {
        toast.success("Message delivered to my inbox!", {
          id: loadingId,
          description: "Thanks - I'll get back to you soon.",
        });
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setStatus("error");
      setErrorMsg(msg);
      toast.error("Couldn't send your message", {
        id: loadingId,
        description: msg,
      });
    }
  };

  return (
    <PageTransition>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-display text-5xl font-bold md:text-6xl">
          Contact <span className="text-gradient text-glow">Me</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Let's work together - I'm open to freelance, collaboration, and full-time roles.
        </p>
      </motion.div>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="border-gradient rounded-3xl p-8"
        >
          <h2 className="font-display text-3xl font-bold">Ashish <span className="text-gradient">Gangwar</span></h2>
          <h3 className="mt-1 text-foreground/70">Frontend Developer & Creator</h3>

          <ul className="mt-6 space-y-4">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)] text-background">
                <Mail size={18} />
              </span>
              <a href="mailto:jacksonashish1122@gmail.com" className="text-sm hover:text-gradient break-all">
                jacksonashish1122@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)] text-background">
                <Phone size={18} />
              </span>
              <a href="tel:+919412575764" className="text-sm hover:text-gradient">+91 94125 75764</a>
            </li>
          </ul>

          <div className="mt-8">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Find me on</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-foreground/80 transition-all hover:-translate-y-1 hover:border-[var(--neon)] hover:text-foreground hover:shadow-[0_0_20px_var(--neon)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={onSubmit}
          className="border-gradient flex flex-col gap-4 rounded-3xl p-8"
        >
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--neon)] focus:shadow-[0_0_20px_var(--neon)]"
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--neon)] focus:shadow-[0_0_20px_var(--neon)]"
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
              className="mt-1 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--neon)] focus:shadow-[0_0_20px_var(--neon)]"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-6 py-3 text-sm font-semibold text-background animate-pulse-glow transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            <Send size={16} />
            {status === "sending" ? "Sending…" : status === "sent" ? "Message Sent ✓" : "Send Message"}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
          </button>
          {status === "sent" && (
            <p className="text-center text-sm text-[var(--neon-2)]">Thanks! I'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-red-400">{errorMsg}</p>
          )}
        </motion.form>
      </section>
    </PageTransition>
  );
}
