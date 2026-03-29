'use client'

import { useState } from 'react'
import { Download, Mail, Phone, MapPin, Linkedin, Globe, FileText } from 'lucide-react'

const GITHUB_AVATAR = 'https://avatars.githubusercontent.com/u/115709245?v=4'

export default function CVPage() {
  const [, forceUpdate] = useState(0) // keep for future state needs

  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      {/* Floating download button */}
      <button
        onClick={() => window.print()}
        className="print-hidden fixed bottom-8 right-8 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label="Descargar CV como PDF"
      >
        <Download className="size-4" aria-hidden="true" />
        Descargar PDF
      </button>

      {/* CV container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-14">
        <article className="flex flex-col gap-10" aria-label="Curriculum Vitae de Agustín Jalil León">

          {/* ── HEADER ─────────────────────────────────────────── */}
          <header className="flex flex-col items-center text-center md:flex-row md:items-center md:text-left gap-6 pb-8 border-b border-border">

            {/* Avatar — fixed GitHub photo */}
            <div className="flex-shrink-0">
              <img
                src={GITHUB_AVATAR}
                alt="Agustín Jalil León"
                width={112}
                height={112}
                crossOrigin="anonymous"
                className="size-28 rounded-full object-cover ring-2 ring-primary/30"
              />
            </div>

            {/* Name, role & contact */}
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
                Agustín Jalil León
              </h1>
              <p className="mt-1 text-sm font-mono text-primary tracking-widest uppercase">
                Lead Full Stack Developer
              </p>

              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <a
                  href="mailto:agustinjalilleon@gmail.com"
                  className="flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Mail className="size-3.5" />
                  agustinjalilleon@gmail.com
                </a>
                <a
                  href="tel:+543835117701"
                  className="flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Phone className="size-3.5" />
                  +54 3835 117701
                </a>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  Argentina
                </span>
                <a
                  href="https://www.linkedin.com/in/agustin-jalil-leon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Linkedin className="size-3.5" />
                  LinkedIn
                </a>
                {/* <a
                  href="https://agustin-jalil.github.io/Agustin-Portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Globe className="size-3.5" />
                  Portfolio
                </a>
              </div> */}
            </div>
          </header>

          {/* ── SUMMARY ────────────────────────────────────────── */}
          <section>
            <SectionTitle icon={<FileText className="size-5" />}>Perfil Profesional</SectionTitle>
            <p className="text-base leading-relaxed text-muted-foreground">
              Lead Full Stack Developer con más de 3 años de experiencia construyendo aplicaciones
              escalables en producción y liderando iniciativas de desarrollo en el sector público.
              Especializado en Next.js, React, TypeScript, NestJS y Prisma. Experiencia comprobada
              diseñando sistemas end-to-end, desde frontend hasta infraestructura, incluyendo{' '}
              <strong className="text-foreground">
                sistemas basados en blockchain desplegados en mainnet
              </strong>
              .
            </p>
          </section>

          {/* ── EXPERIENCE ─────────────────────────────────────── */}
          <section>
            <SectionTitle>Experiencia Profesional</SectionTitle>
            <div className="space-y-7">
              <TimelineItem
                title="Lead Full Stack Developer – Área de Software"
                company="Nodo Tecnológico"
                date="Noviembre 2025 – Presente"
                active
                items={[
                  'Lidero el área de desarrollo de software, definiendo arquitectura y dirección técnica.',
                  'Diseño y construyo sistemas escalables con NestJS, Prisma y frameworks modernos.',
                  'Mentoreo desarrolladores y aplico buenas prácticas mediante revisiones de código.',
                  'Gestiono pipelines CI/CD y deployments con Docker, GitHub Actions y Nginx.',
                  'Desarrollé y desplegué smart contracts en Solidity para certificación de diplomas (mainnet).',
                ]}
              />
              <TimelineItem
                title="Full Stack Developer"
                company="Dirección de Gabinete y Modernización"
                date="Mayo 2023 – Noviembre 2025"
                items={[
                  'Construí aplicaciones full stack para iniciativas de transformación digital gubernamental.',
                  'Desarrollé aplicaciones frontend con React, Next.js y TypeScript.',
                  'Diseñé servicios backend con NestJS y Express.',
                  'Trabajé con PostgreSQL, MongoDB y Redis para manejo escalable de datos.',
                  'Contribuí en diseño de sistemas, decisiones arquitectónicas y pipelines de deployment.',
                ]}
              />
            </div>
          </section>

          {/* ── SKILLS + EDUCATION ─────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <section>
              <SectionTitle>Habilidades Técnicas</SectionTitle>
              <div className="space-y-4">
                <SkillGroup label="Frontend" skills={['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Astro', 'Svelte', 'Tailwind CSS']} starred={['React', 'Next.js', 'TypeScript']} />
                <SkillGroup label="Backend" skills={['Node.js', 'NestJS', 'Express', 'Prisma ORM']} starred={['NestJS']} />
                <SkillGroup label="Bases de Datos" skills={['PostgreSQL', 'MongoDB', 'Redis']} />
                <SkillGroup label="DevOps & Infra" skills={['Docker', 'GitHub Actions', 'Nginx', 'Git']} />
                <SkillGroup label="Blockchain" skills={['Solidity', 'Smart Contracts', 'Ignition']} />
                <SkillGroup label="Otros" skills={['Ruby on Rails', 'Ruby', 'SQL']} />
              </div>
            </section>

            <section className="flex flex-col gap-6">
              <div>
                <SectionTitle>Educación y Certificaciones</SectionTitle>
                <div className="space-y-3">
                  <EduCard title="Diploma Full Stack JavaScript" sub="2025 · 1 año" />
                  <EduCard title="Certified Ruby on Rails Developer" sub="Le Wagon" />
                  <EduCard title="Educación Secundaria" sub="Colegio Padre Ramón de la Quintana" />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Idiomas</h3>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Español</span>
                    <span className="font-medium text-foreground">Nativo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Inglés</span>
                    <span className="font-medium text-foreground">Avanzado</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── PROJECTS ───────────────────────────────────────── */}
          <section>
            <SectionTitle>Proyectos Destacados</SectionTitle>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <ProjectCard
                title="Certificación de Diplomas en Blockchain"
                desc="Smart contracts en Solidity desplegados en mainnet para validar credenciales académicas, integrados en flujos institucionales."
                tags={['Solidity', 'Smart Contracts', 'Mainnet']}
              />
              <ProjectCard
                title="Plataformas Gubernamentales"
                desc="Aplicaciones web escalables para servicios del sector público con mejoras significativas de rendimiento y UX."
                tags={['Next.js', 'NestJS', 'PostgreSQL']}
              />
              <ProjectCard
                title="Clon de Airbnb (Rails)"
                desc="Aplicación full stack con Ruby on Rails: autenticación, reservas y gestión de listados."
                tags={['Ruby on Rails', 'PostgreSQL']}
              />
            </div>
          </section>

          {/* ── FOOTER ─────────────────────────────────────────── */}
          <footer className="pt-4 border-t border-border text-center">
            <p className="text-xs font-mono text-[var(--cv-dim)]">
              agustinjalilleon@gmail.com &nbsp;·&nbsp; +54 3835 117701 &nbsp;·&nbsp; Argentina
            </p>
          </footer>

        </article>
      </div>
    </main>
  )
}

/* ── Sub-components ──────────────────────────────────────────── */

function SectionTitle({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
      {icon}
      {children}
    </h2>
  )
}

function TimelineItem({
  title,
  company,
  date,
  items,
  active,
}: {
  title: string
  company: string
  date: string
  items: string[]
  active?: boolean
}) {
  return (
    <div className="relative pl-5 border-l-2 border-[var(--cv-surface)]">
      <div
        className={`absolute -left-[9px] top-0 size-4 rounded-full ring-4 ring-background ${active ? 'bg-primary' : 'bg-[var(--cv-surface)]'}`}
      />
      <div className="mb-2">
        <h3 className="text-base font-semibold text-foreground leading-snug">{title}</h3>
        <p className="text-sm font-medium text-primary">{company}</p>
        <p className="text-xs text-[var(--cv-dim)] mt-0.5">{date}</p>
      </div>
      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside marker:text-primary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function SkillGroup({
  label,
  skills,
  starred = [],
}: {
  label: string
  skills: string[]
  starred?: string[]
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-foreground mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className={`px-2 py-0.5 text-xs font-mono rounded ${
              starred.includes(skill)
                ? 'bg-primary/15 text-primary ring-1 ring-primary/30'
                : 'bg-[var(--cv-tag-bg)] text-[var(--cv-tag-text)]'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function EduCard({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="px-4 py-3 rounded-lg bg-[var(--cv-surface)] border border-border">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="text-xs text-[var(--cv-dim)] mt-0.5">{sub}</p>
    </div>
  )
}

function ProjectCard({ title, desc, tags }: { title: string; desc: string; tags: string[] }) {
  return (
    <div className="p-4 rounded-lg bg-[var(--cv-surface)] border border-border flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-foreground leading-snug">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1">{desc}</p>
      <div className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <span key={tag} className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-primary/10 text-primary">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
