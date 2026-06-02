'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from './data';

// ─── Utility: Generate pseudo commit hash (deterministic per render) ──
function makeHash(seed: number): string {
  const chars = '0123456789abcdef';
  let hash = '';
  let s = seed;
  for (let i = 0; i < 7; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    hash += chars[s % 16];
  }
  return hash;
}

const experienceHashes = portfolioData.experience.map((_, i) => makeHash(i + 42));

// ─── Typewriter hook ────────────────────────────────────────────────
function useTypewriter(text: string, speed = 35, start = false) {
  const [displayed, setDisplayed] = useState('');
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start) return;
    if (startedRef.current) return;
    startedRef.current = true;

    let i = 0;
    setDisplayed(text.slice(0, 1));
    const id = setInterval(() => {
      i++;
      if (i >= text.length) {
        setDisplayed(text);
        clearInterval(id);
      } else {
        setDisplayed(text.slice(0, i + 1));
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, start]);

  return displayed;
}

// ─── Blinking cursor ────────────────────────────────────────────────
function Cursor() {
  return (
    <span
      className="inline-block w-[10px] h-[1.15em] align-middle ml-[2px] bg-[var(--term-accent)] animate-pulse rounded-sm"
      aria-hidden="true"
    />
  );
}

// ─── Horizontal rule made of dashes ─────────────────────────────────
function DashHR({ label }: { label?: string }) {
  const width = 48;
  if (label) {
    const remain = Math.max(0, width - label.length - 4);
    return (
      <div className="font-mono text-[var(--term-muted)] text-xs my-2 select-none overflow-hidden whitespace-nowrap">
        ── {label} {'─'.repeat(remain)}
      </div>
    );
  }
  return (
    <div className="font-mono text-[var(--term-muted)] text-xs my-2 select-none overflow-hidden whitespace-nowrap">
      {'─'.repeat(width)}
    </div>
  );
}

// ─── Terminal window chrome ─────────────────────────────────────────
function TerminalWindow({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`rounded-lg border border-[var(--term-border)] overflow-hidden shadow-lg ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--term-titlebar)] border-b border-[var(--term-border)]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57] shrink-0" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e] shrink-0" />
        <span className="w-3 h-3 rounded-full bg-[#28c840] shrink-0" />
        <span className="ml-3 text-xs font-mono text-[var(--term-muted)] truncate">
          {title}
        </span>
      </div>
      {/* Body */}
      <div className="p-4 sm:p-6 bg-[var(--term-bg)] text-[var(--term-fg)] font-mono text-sm leading-relaxed relative">
        {children}
      </div>
    </article>
  );
}

// ─── Command prefix ─────────────────────────────────────────────────
function Cmd({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2">
      <span className="text-[var(--term-accent2)] select-none shrink-0 font-bold">$</span>
      <span>{children}</span>
    </div>
  );
}

// ─── Section that animates in when scrolled into view ───────────────
function AnimatedSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

// ─── Typewriter line (animates when in view) ────────────────────────
function TypeLine({
  text,
  prefix,
  speed = 28,
  delayMs = 0,
  className = '',
}: {
  text: string;
  prefix?: string;
  speed?: number;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const t = setTimeout(() => setStarted(true), delayMs);
    return () => clearTimeout(t);
  }, [isInView, delayMs]);

  const displayed = useTypewriter(text, speed, started);

  return (
    <div ref={ref} className={className}>
      {prefix && (
        <span className="text-[var(--term-accent2)] select-none">{prefix}</span>
      )}
      <span>{displayed}</span>
      {started && displayed.length < text.length && <Cursor />}
    </div>
  );
}

// ─── Progress bar (for metrics) ─────────────────────────────────────
function StatBar({
  label,
  value,
  sub,
  pct,
}: {
  label: string;
  value: string;
  sub: string;
  pct: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-[var(--term-fg)]">{label}</span>
        <span className="text-[var(--term-accent2)] font-bold">{value}</span>
      </div>
      <div className="text-[10px] text-[var(--term-muted)] mb-1">{sub}</div>
      <div className="h-2 bg-[var(--term-border)] rounded-sm overflow-hidden">
        <motion.div
          className="h-full bg-[var(--term-accent)] rounded-sm"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// ─── Skills directory listing ───────────────────────────────────────
function SkillsListing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const categories = Object.entries(portfolioData.skills);

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">ls -la skills/</span>
      </Cmd>
      <div className="mt-3 space-y-4">
        {categories.map(([category, items], ci) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: ci * 0.12 }}
          >
            <div className="text-[var(--term-accent2)] mb-1">
              <span className="text-[var(--term-muted)]">drwxr-xr-x</span>{' '}
              <span className="text-[var(--term-fg)] font-bold">{category}/</span>
            </div>
            <div className="pl-4 flex flex-wrap gap-x-3 gap-y-1">
              {items.map((item) => (
                <span key={item} className="text-[var(--term-muted)] text-xs">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Git-log experience timeline ────────────────────────────────────
function GitLog() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">git log --oneline --graph</span>
      </Cmd>
      <div className="mt-3 space-y-5">
        {portfolioData.experience.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            {/* Commit line */}
            <div className="flex items-start gap-2">
              <span className="text-[var(--term-muted)] select-none shrink-0">* </span>
              <span className="text-[var(--term-accent2)] select-none shrink-0 font-bold">
                {experienceHashes[i]}
              </span>
              <div className="min-w-0">
                <span className="text-[var(--term-fg)] font-bold">{exp.title}</span>{' '}
                <span className="text-[var(--term-muted)]">@ {exp.company}</span>
                <div className="text-[10px] text-[var(--term-muted)] mt-0.5">
                  📅 {exp.period} · 📍 {exp.location}
                </div>
                <ul className="mt-2 space-y-1" role="list">
                  {exp.highlights.map((h, hi) => (
                    <motion.li
                      key={hi}
                      initial={{ opacity: 0, y: 6 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.3, delay: i * 0.1 + hi * 0.05 + 0.2 }}
                      className="text-[var(--term-fg)] text-xs leading-relaxed pl-3 border-l-2 border-[var(--term-border)]"
                    >
                      {h}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Projects as README ─────────────────────────────────────────────
function ProjectsReadme() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">cat projects/README.md</span>
      </Cmd>
      <div className="mt-3 space-y-4">
        {portfolioData.projects.map((proj, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.15 }}
          >
            <div className="text-[var(--term-accent2)] font-bold">
              ## {proj.name}
            </div>
            <p className="text-[var(--term-fg)] text-xs mt-1 leading-relaxed">
              {proj.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Education config ───────────────────────────────────────────────
function EducationConf() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">cat education.conf</span>
      </Cmd>
      <div className="mt-3 space-y-4">
        {portfolioData.education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.15 }}
            className="border border-[var(--term-border)] rounded p-3"
          >
            <div className="text-[var(--term-accent2)] text-xs">[{edu.period}]</div>
            <div className="text-[var(--term-fg)] font-bold">{edu.degree}</div>
            <div className="text-[var(--term-muted)] text-xs">{edu.school}</div>
            {edu.gpa && (
              <div className="text-[var(--term-muted)] text-[10px] mt-1">
                GPA: {edu.gpa}
              </div>
            )}
            {edu.coursework && (
              <div className="text-[var(--term-muted)] text-[10px] mt-1">
                Coursework: {edu.coursework}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Certificates ───────────────────────────────────────────────────
function CertsListing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">cat certs.pem</span>
      </Cmd>
      <div className="mt-3 space-y-1">
        {portfolioData.certifications.map((cert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            className="flex items-center gap-2 py-0.5"
          >
            <span className="text-[var(--term-accent2)]">✓</span>
            <span className="text-[var(--term-fg)] text-xs">{cert}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── System stats (metrics) ─────────────────────────────────────────
function SystemStats() {
  const metricPcts = [85, 70, 75, 92];

  return (
    <div>
      <Cmd>
        <span className="text-[var(--term-fg)]">systemstats --report</span>
      </Cmd>
      <div className="mt-3">
        <DashHR label="SYSTEM METRICS" />
        {portfolioData.metrics.map((m, i) => (
          <StatBar
            key={i}
            label={m.label}
            value={m.value}
            sub={m.sub}
            pct={metricPcts[i] ?? 70}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Connection endpoints (contact) ─────────────────────────────────
function ConnectionEndpoints() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const { email, phone, linkedin, github, location } = portfolioData;

  const endpoints = [
    { proto: 'smtp', addr: email, icon: '📧' },
    { proto: 'tel', addr: phone, icon: '📱' },
    { proto: 'https', addr: linkedin, icon: '🔗' },
    { proto: 'git', addr: github, icon: '🐙' },
    { proto: 'geo', addr: location, icon: '📍' },
  ];

  return (
    <div ref={ref}>
      <Cmd>
        <span className="text-[var(--term-fg)]">netstat -an | grep ESTABLISHED</span>
      </Cmd>
      <div className="mt-3 space-y-1.5">
        {endpoints.map((ep, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="flex items-center gap-2 text-xs"
          >
            <span className="text-[var(--term-muted)] select-none" aria-hidden="true">{ep.icon}</span>
            <span className="text-[var(--term-accent2)] w-16 shrink-0 font-bold">
              {ep.proto}://
            </span>
            <span className="text-[var(--term-fg)] break-all">{ep.addr}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════
export default function TerminalStyle() {
  // ── CSS custom properties for light/dark theming ──
  return (
    <section
      className="relative font-mono min-h-screen w-full"
      style={{ fontFamily: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace' }}
    >
      {/* ── Theme variables ── */}
      <style>{`
        :root {
          --term-bg: #faf9f6;
          --term-fg: #1a1a1a;
          --term-accent: #00875a;
          --term-accent2: #0077b6;
          --term-muted: #6b7280;
          --term-border: #d1d5db;
          --term-titlebar: #e5e7eb;
          --term-scanline-opacity: 0;
        }
        .dark {
          --term-bg: #0a0a0a;
          --term-fg: #00ff41;
          --term-accent: #00ff41;
          --term-accent2: #00d4ff;
          --term-muted: #6a9955;
          --term-border: #1f3a1f;
          --term-titlebar: #111827;
          --term-scanline-opacity: 0.03;
        }
      `}</style>

      {/* ── Scanline overlay (dark mode) ── */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,var(--term-scanline-opacity)) 2px, rgba(0,255,65,var(--term-scanline-opacity)) 4px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
        {/* ═══ HEADER TERMINAL ═══ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <TerminalWindow title="satej@portfolio:~">
            {/* whoami */}
            <div className="mb-4">
              <Cmd>
                <TypeLine
                  text="whoami"
                  speed={45}
                  className="text-[var(--term-fg)]"
                />
              </Cmd>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-3"
              >
                <h1 className="text-2xl sm:text-3xl font-bold text-[var(--term-accent)]">
                  {portfolioData.name}
                  <Cursor />
                </h1>
                <p className="text-[var(--term-accent2)] text-base sm:text-lg mt-1">
                  {portfolioData.role}
                </p>
              </motion.div>
            </div>

            <DashHR />

            {/* cat about.txt */}
            <div className="mt-3">
              <Cmd>
                <span className="text-[var(--term-fg)]">cat about.txt</span>
              </Cmd>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mt-2"
              >
                <pre className="whitespace-pre-wrap text-[var(--term-fg)] text-xs sm:text-sm leading-relaxed">
{portfolioData.summary}
                </pre>
              </motion.div>
            </div>
          </TerminalWindow>
        </motion.div>

        {/* ═══ SKILLS ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/skills">
            <SkillsListing />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ EXPERIENCE ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/experience">
            <GitLog />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ METRICS ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/metrics">
            <SystemStats />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ PROJECTS ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/projects">
            <ProjectsReadme />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ EDUCATION ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/education">
            <EducationConf />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ CERTIFICATIONS ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/certs">
            <CertsListing />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ CONTACT ═══ */}
        <AnimatedSection delay={0.05}>
          <TerminalWindow title="satej@portfolio:~/contact">
            <ConnectionEndpoints />
          </TerminalWindow>
        </AnimatedSection>

        {/* ═══ FOOTER ═══ */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-center py-6"
        >
          <div className="font-mono text-[var(--term-muted)] text-xs">
            <DashHR />
            <p className="mt-2">
              <span className="text-[var(--term-accent2)] font-bold">$</span>{' '}
              <span className="text-[var(--term-fg)]">
                echo &quot;Thanks for visiting!&quot;
              </span>
            </p>
            <p className="mt-1 text-[10px]" aria-label="Built with Next.js, TypeScript, and Framer Motion">
              ═══ Built with Next.js · TypeScript · Framer Motion ═══
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
