import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Target, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Lomrah's story, mission, and the team behind our secure web, AI, and automation solutions.",
};

const values = [
  {
    icon: Shield,
    title: "Security as a Core Value",
    description:
      "We don't add security as an afterthought. Every architecture decision, every line of code, every deployment is reviewed through a security lens first.",
    accent: "#3B82F6",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "We measure success by your outcomes — faster load times, fewer vulnerabilities, more conversions. We're not done until the metrics prove it.",
    accent: "#2563EB",
  },
  {
    icon: Heart,
    title: "Client Partnership",
    description:
      "We work as an extension of your team. Transparent communication, no surprises, and a genuine investment in your long-term success.",
    accent: "#60A5FA",
  },
];

const team = [
  {
    name: "Abdullah Al-Rashid",
    role: "Founder & Lead Engineer",
    bio: "Full-stack engineer with 8+ years building scalable web applications. OSCP-certified security researcher.",
  },
  {
    name: "Nour Hassan",
    role: "AI & Automation Specialist",
    bio: "ML engineer with expertise in LLM integration, computer vision, and enterprise automation workflows.",
  },
  {
    name: "Yusuf Al-Farsi",
    role: "Security Engineer",
    bio: "Offensive security specialist focused on web application penetration testing and OWASP compliance.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-lomrah-dark py-24" aria-labelledby="about-heading">
        {/* Dot-grid */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="adots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#3B82F6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#adots)" />
        </svg>

        {/* Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] animate-blob animate-glow-pulse opacity-20 rounded-full" aria-hidden="true"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-[380px] w-[380px] animate-blob opacity-15 rounded-full" aria-hidden="true"
          style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)", animationDelay: "4s" }} />

        {/* Orbit rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-end pr-0" aria-hidden="true">
          <svg className="animate-spin-slow opacity-[0.07]" width="500" height="500" viewBox="0 0 500 500" fill="none">
            <circle cx="250" cy="250" r="220" stroke="#3B82F6" strokeWidth="1" strokeDasharray="8 16" />
            <circle cx="250" cy="250" r="150" stroke="#60A5FA" strokeWidth="0.5" strokeDasharray="4 12" />
          </svg>
        </div>

        {/* Floating dots */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { top: "18%", left: "7%",  size: 5, delay: "0s",   dur: "6s"  },
            { top: "75%", left: "5%",  size: 3, delay: "1.5s", dur: "8s"  },
            { top: "22%", right: "7%", size: 6, delay: "0.8s", dur: "7s"  },
            { top: "68%", right: "4%", size: 4, delay: "2.2s", dur: "9s"  },
          ].map((d, i) => (
            <div key={i} className="absolute rounded-full bg-lomrah-blue"
              style={{ top: d.top, left: "left" in d ? d.left : undefined, right: "right" in d ? d.right : undefined,
                width: d.size, height: d.size, opacity: 0.5,
                animation: `float ${d.dur} ease-in-out infinite`, animationDelay: d.delay }} />
          ))}
        </div>

        <div className="container relative mx-auto px-4 md:px-6 max-w-3xl">
          <p className="animate-fade-in-up inline-block rounded-full border border-lomrah-blue/30 bg-lomrah-blue/10 px-4 py-1 text-sm text-lomrah-blue mb-6">
            Who We Are
          </p>
          <h1 id="about-heading"
            className="animate-fade-in-up delay-200 text-4xl md:text-5xl font-bold text-white tracking-tight">
            About{" "}
            <span className="animate-gradient-x" style={{
              background: "linear-gradient(90deg,#3B82F6,#60A5FA,#93C5FD,#3B82F6)",
              backgroundSize: "200% auto", WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Lomrah</span>
          </h1>
          <p className="animate-fade-in-up delay-400 mt-5 text-slate-300 text-lg leading-relaxed">
            Lomrah was founded with a single conviction: that businesses deserve digital solutions
            that are not only functional and beautiful, but genuinely secure and intelligent.
          </p>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-12 md:h-16">
            <path d="M0,40 C240,0 480,60 720,30 C960,0 1200,50 1440,20 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Story ─────────────────────────────────────────── */}
      <section className="relative py-16 bg-white overflow-hidden">
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.025]" aria-hidden="true">
          <defs>
            <pattern id="adiag" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="32" stroke="#0F172A" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#adiag)" />
        </svg>
        <div className="container relative mx-auto px-4 md:px-6 max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-lomrah-dark mb-5">Our Story</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                We started Lomrah after seeing too many businesses launch products with critical
                security flaws, brittle architectures, and no clear path to scale. The web had become
                more dangerous, more complex, and more reliant on AI — yet most agencies were still
                building the same way they had five years ago.
              </p>
              <p>
                We set out to build a different kind of studio: one that treats security as a
                foundation, embraces AI and automation as core capabilities, and holds itself
                accountable to measurable outcomes. Every project we take on is treated as if we
                were building it for ourselves.
              </p>
              <p>
                Today, Lomrah works with startups and growing companies across the MENA region and
                beyond — helping them launch faster, stay secure, and leverage intelligent automation
                to do more with less.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────── */}
      <section className="relative py-16 bg-slate-50 overflow-hidden" aria-labelledby="values-heading">
        {/* Hex grid */}
        <svg className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.04]" aria-hidden="true" viewBox="0 0 300 500" fill="none">
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 4 }).map((_, col) => {
              const cx = col * 70 + (row % 2 === 0 ? 0 : 35);
              const cy = row * 60 + 40;
              return (
                <polygon key={`${row}-${col}`}
                  points={`${cx},${cy - 24} ${cx + 21},${cy - 12} ${cx + 21},${cy + 12} ${cx},${cy + 24} ${cx - 21},${cy + 12} ${cx - 21},${cy - 12}`}
                  stroke="#0F172A" strokeWidth="1" fill="none" />
              );
            })
          )}
        </svg>
        {/* Gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1 animate-gradient-x" aria-hidden="true"
          style={{ background: "linear-gradient(90deg,#0F172A,#3B82F6,#60A5FA,#3B82F6,#0F172A)", backgroundSize: "300% auto" }} />

        <div className="container relative mx-auto px-4 md:px-6 max-w-4xl">
          <ScrollReveal className="text-center mb-10">
            <h2 id="values-heading" className="text-2xl font-bold text-lomrah-dark">Our Values</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, description, accent }, i) => (
              <ScrollReveal key={title} delay={i * 120}>
                <div className="group flex flex-col items-center text-center px-4 py-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lomrah-dark text-lomrah-blue shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    style={{ boxShadow: `0 4px 16px ${accent}33` }}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="relative font-semibold text-lomrah-dark mb-2">
                    {title}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                      style={{ background: accent }} aria-hidden="true" />
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 48" fill="none" preserveAspectRatio="none" className="w-full h-10 md:h-12">
            <path d="M0,24 C360,48 1080,0 1440,24 L1440,48 L0,48 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────── */}
      <section className="relative py-16 bg-white overflow-hidden" aria-labelledby="team-heading">
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.025]" aria-hidden="true">
          <defs>
            <pattern id="ateam" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="32" stroke="#0F172A" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ateam)" />
        </svg>
        <div className="container relative mx-auto px-4 md:px-6 max-w-4xl">
          <ScrollReveal className="text-center mb-10">
            <h2 id="team-heading" className="text-2xl font-bold text-lomrah-dark">Meet the Team</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map(({ name, role, bio }, i) => (
              <ScrollReveal key={name} delay={i * 120}>
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 text-center hover:border-lomrah-blue/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden relative">
                  {/* Hover shine */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "linear-gradient(135deg,#3B82F608 0%,transparent 60%)" }} aria-hidden="true" />
                  {/* Avatar */}
                  <div className="relative mx-auto mb-4 h-20 w-20 rounded-full bg-lomrah-blue/10 flex items-center justify-center text-lomrah-blue font-bold text-2xl border-2 border-transparent group-hover:border-lomrah-blue/30 transition-all duration-300 group-hover:scale-105"
                    aria-hidden="true">
                    {name.charAt(0)}
                    {/* Ring */}
                    <div className="absolute inset-0 rounded-full border border-lomrah-blue/20 scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                  <h3 className="font-semibold text-lomrah-dark">{name}</h3>
                  <p className="text-sm text-lomrah-blue mb-3 font-medium">{role}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden text-center"
        style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)" }}>
        {/* Animated sweep */}
        <div className="pointer-events-none absolute inset-0 animate-gradient-x opacity-30" aria-hidden="true"
          style={{ background: "linear-gradient(90deg, transparent, #3B82F620, transparent)", backgroundSize: "300% 100%" }} />
        {/* Circuit SVG right side */}
        <svg className="pointer-events-none absolute right-0 top-0 h-full w-48 opacity-[0.06]" aria-hidden="true" viewBox="0 0 150 400" fill="none">
          <path d="M150,0 L150,80 L100,130 L100,220 L50,270 L50,360 L0,400" stroke="#3B82F6" strokeWidth="1.5" />
          <circle cx="150" cy="80"  r="4" fill="#3B82F6" />
          <circle cx="100" cy="130" r="4" fill="#3B82F6" />
          <circle cx="100" cy="220" r="4" fill="#3B82F6" />
          <circle cx="50"  cy="270" r="4" fill="#3B82F6" />
        </svg>
        {/* Floating shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg className="absolute -top-4 -left-4 animate-float opacity-[0.08]" width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ animationDelay: "1s" }}>
            <rect x="40" y="4" width="50" height="50" rx="4" transform="rotate(45 40 4)" stroke="#3B82F6" strokeWidth="1" />
          </svg>
          <svg className="absolute -bottom-4 -right-4 animate-spin-slow opacity-10" width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="52" stroke="#60A5FA" strokeWidth="1" strokeDasharray="5 10" />
          </svg>
        </div>
        {/* Top line */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-px animate-gradient-x" aria-hidden="true"
          style={{ background: "linear-gradient(90deg, transparent, #3B82F6, transparent)", backgroundSize: "300% auto" }} />

        <div className="container relative mx-auto px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to work together?
            </h2>
            <p className="text-slate-300 mb-8 max-w-md mx-auto">
              Let&apos;s build something secure, intelligent, and worth being proud of.
            </p>
            <Button asChild size="lg" className="group shadow-lg shadow-lomrah-blue/20 hover:shadow-lomrah-blue/40 transition-shadow">
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
