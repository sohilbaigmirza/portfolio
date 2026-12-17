import { useState } from "react";
import {
  credentials,
  education,
  extraProjects,
  featuredProject,
  profile,
  skills,
} from "./data/portfolio";

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-base font-bold tracking-tight text-[#1E3A8A]">
            {profile.name}
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#projects" className="hover:text-[#1E3A8A]">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#1E3A8A]">
              Skills
            </a>
            <a href="#education" className="hover:text-[#1E3A8A]">
              Education
            </a>
            <a href="#contact" className="hover:text-[#1E3A8A]">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-6 py-12 space-y-14">
        {/* Hero */}
        <section className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1E3A8A]">
            {profile.role}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {profile.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-gray-600">
            {profile.summary}
          </p>
          <p className="text-sm text-gray-500">{profile.location}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white hover:bg-blue-950"
            >
              View Projects
            </a>
            <a
              href={profile.resumeFile}
              download
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            >
              Download Resume (PDF)
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-[#1E3A8A]"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-[#1E3A8A]"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Featured & Additional Projects */}
        <section id="projects" className="space-y-6">
          <div className="border-b border-gray-200 pb-2">
            <h2 className="text-lg font-bold tracking-tight text-[#1E3A8A]">Projects</h2>
          </div>

          {/* MeetRa Case Study */}
          <article className="rounded-lg border border-gray-200 p-6 space-y-4">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-xl font-semibold text-gray-900">{featuredProject.title}</h3>
              <span className="text-sm text-gray-500">{featuredProject.period}</span>
            </div>

            <p className="text-sm leading-relaxed text-gray-700">
              {featuredProject.architectureNote}
            </p>

            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
              {featuredProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {featuredProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1E3A8A]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm font-medium">
              {featuredProject.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1E3A8A] underline underline-offset-4 hover:text-blue-950"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <p className="text-xs text-gray-500">{featuredProject.coldStartNote}</p>
          </article>

          {/* Other Projects */}
          <div className="grid gap-4 sm:grid-cols-2">
            {extraProjects.map((proj) => (
              <article
                key={proj.title}
                className="flex flex-col justify-between rounded-lg border border-gray-200 p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-gray-900">{proj.title}</h3>
                    <span className="text-xs text-gray-500">{proj.period}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-600">{proj.description}</p>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs text-gray-500">{proj.stack.join(" · ")}</p>
                  <div className="flex gap-4 text-xs font-medium">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1E3A8A] underline underline-offset-4"
                    >
                      GitHub
                    </a>
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#1E3A8A] underline underline-offset-4"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="space-y-4">
          <div className="border-b border-gray-200 pb-2">
            <h2 className="text-lg font-bold tracking-tight text-[#1E3A8A]">Technical Skills</h2>
          </div>

          <dl className="divide-y divide-gray-100 text-sm">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid gap-1 py-3 sm:grid-cols-4 sm:gap-4"
              >
                <dt className="font-semibold text-gray-900">{group.category}</dt>
                <dd className="text-gray-700 sm:col-span-3">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Education & Credentials */}
        <section id="education" className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-3">
            <div className="border-b border-gray-200 pb-2">
              <h2 className="text-lg font-bold tracking-tight text-[#1E3A8A]">Education</h2>
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-gray-900">{education.institution}</p>
              <p className="text-gray-700">{education.degree}</p>
              <p className="text-gray-500">{education.timeline}</p>
              <p className="pt-2 text-xs leading-relaxed text-gray-600">
                <span className="font-semibold text-gray-800">Coursework: </span>
                {education.coursework}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="border-b border-gray-200 pb-2">
              <h2 className="text-lg font-bold tracking-tight text-[#1E3A8A]">
                Certifications & Highlights
              </h2>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm text-gray-700">
              {credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="rounded-lg bg-gray-50 p-6 space-y-3">
          <h2 className="text-lg font-bold tracking-tight text-[#1E3A8A]">Get in Touch</h2>
          <p className="text-sm text-gray-600">
            Open to Software Engineering / Backend / Python internships for 2027–2028.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white hover:bg-blue-950"
            >
              Email Me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-[#1E3A8A]"
            >
              {copied ? "Copied!" : profile.email}
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-500">
        {profile.name} · Built with React, Vite & Tailwind CSS
      </footer>
    </div>
  );
}