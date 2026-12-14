import React, { useState } from "react";
import { Title } from "../components/AllExportedComponent";
import {
  PROFILE,
  SOCIAL_LINKS,
  EDUCATION,
  CERTIFICATIONS,
  SKILLS,
  WORK_EXPERIENCE,
  PROJECTS,
} from "../data/siteData";
import { GoMarkGithub } from "react-icons/go";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTelegramPlane,
  FaPrint,
  FaColumns,
  FaFileAlt,
} from "react-icons/fa";

function getCvProjects(group) {
  return PROJECTS.filter((p) => p.cvGroup === group)
    .sort((a, b) => (a.cvOrder ?? a.id) - (b.cvOrder ?? b.id))
    .map((p) => ({
      title: p.cvTitle || p.title,
      meta: p.cvMeta,
      description: p.cvDescription || p.description,
      bullets: p.bullets,
      footer: p.footer,
    }));
}

const PROJECTS_PAGE_1_RIGHT = getCvProjects("page1");
const PROJECTS_PAGE_2_LEFT = getCvProjects("page2Left");
const PROJECTS_PAGE_2_RIGHT = getCvProjects("page2Right");

function SectionHeading({ children, className = "" }) {
  return (
    <h2
      className={`text-base md:text-lg tracking-[0.14em] font-normal uppercase text-[#333333] ${className}`}
    >
      {children}
    </h2>
  );
}

function ProjectList({ items }) {
  return (
    <div className="space-y-4">
      {items.map((proj, idx) => (
        <div key={idx} className="break-inside-avoid">
          <div className="font-bold text-[#1a1a1a]">{proj.title}</div>
          <div className="text-[#444444] mb-1">{proj.meta}</div>
          <p className="text-[#333333] text-left">{proj.description}</p>
          {proj.bullets && (
            <ul className="mt-1 space-y-0.5 text-[#333333]">
              {proj.bullets.map((b, bIdx) => (
                <li key={bIdx}>{b}</li>
              ))}
            </ul>
          )}
          {proj.footer && (
            <p className="mt-1 text-[#333333]">{proj.footer}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function A4Sheet({ children, pageBreak = false }) {
  return (
    <div
      className={`w-full max-w-[210mm] md:min-h-[297mm] bg-white text-[#222222] shadow-2xl border border-slate-200 dark:border-transparent px-6 py-8 sm:px-10 sm:py-10 md:px-[14mm] md:py-[14mm] flex flex-col justify-between print:shadow-none print:border-none print:w-[210mm] print:max-w-[210mm] print:min-h-[297mm] print:h-[297mm] print:px-[14mm] print:py-[14mm] print:overflow-hidden ${
        pageBreak ? "print:break-after-page" : ""
      }`}
    >
      {children}
    </div>
  );
}

function EasyReadCV() {
  return (
    <div className="flex flex-col items-center gap-8 print:gap-0">
      {/* ================= A4 PAGE 1 ================= */}
      <A4Sheet pageBreak>
        <div className="flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#1a1a1a] text-white flex flex-col items-center justify-center text-sm sm:text-base font-bold tracking-[0.2em] leading-[1.25] shrink-0">
              <span>{PROFILE.initials[0]}</span>
              <span>{PROFILE.initials[1]}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold tracking-wide leading-[1.2] text-[#1a1a1a] uppercase">
              <div>BAGUS SONARANGGA</div>
              <div>RAMADHAN</div>
            </div>
          </div>

          {/* Page 1: Left Top->Bottom, then Right Top->Bottom */}
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-8 md:gap-10 print:gap-10 text-[12.5px] leading-[1.58] print:text-[11.5px] print:leading-[1.5] text-[#333333] flex-1">
            {/* Left Column */}
            <div className="flex flex-col justify-between">
              <div>
                {/* TENTANG */}
                <section>
                  <SectionHeading className="mb-3">TENTANG</SectionHeading>
                  <div className="text-lg font-bold text-[#1a1a1a]">
                    {PROFILE.role}
                  </div>
                  <div className="text-[13px] text-[#444444] mb-3">
                    {PROFILE.subtitle}
                  </div>
                  <p className="text-left text-[#333333]">
                    Saya{" "}
                    <span className="font-semibold underline">
                      {PROFILE.shortName}
                    </span>
                    , seorang {PROFILE.summary}
                  </p>
                </section>

                {/* PENDIDIKAN */}
                <section className="mt-6">
                  <SectionHeading className="mb-2.5">PENDIDIKAN</SectionHeading>
                  <div className="space-y-2.5">
                    {EDUCATION.map((edu, idx) => (
                      <div key={idx}>
                        <div className="font-bold text-[#1a1a1a]">
                          {edu.school}
                        </div>
                        <div className="text-[#444444]">{edu.detail}</div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SERTIFIKASI / PELATIHAN */}
                <section className="mt-6">
                  <SectionHeading className="mb-2.5">
                    SERTIFIKASI / PELATIHAN
                  </SectionHeading>
                  <div className="space-y-2.5">
                    {CERTIFICATIONS.map((cert, idx) => (
                      <div key={idx}>
                        <div className="font-bold text-[#1a1a1a]">
                          {cert.title}
                        </div>
                        <div className="text-[#444444]">{cert.detail}</div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* KEMAMPUAN (Bottom of Left Column) */}
              <section className="mt-6">
                <SectionHeading className="mb-2.5">KEMAMPUAN</SectionHeading>
                <div className="space-y-2.5">
                  {SKILLS.map((skill, idx) => (
                    <div key={idx}>
                      <div className="font-bold text-[#1a1a1a]">
                        {skill.category}
                      </div>
                      <div className="text-[#444444]">{skill.items}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="flex flex-col">
              {/* PENGALAMAN KERJA */}
              <section>
                <SectionHeading className="mb-3">
                  PENGALAMAN KERJA
                </SectionHeading>
                <div className="space-y-2.5">
                  {WORK_EXPERIENCE.map((exp, idx) => (
                    <div key={idx}>
                      <div className="font-bold text-[#1a1a1a]">
                        {exp.company}
                      </div>
                      <div className="text-[#333333]">{exp.role}</div>
                      <div className="text-[#444444]">{exp.period}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* PROYEK (Part 1) */}
              <section className="mt-6">
                <SectionHeading className="mb-3">PROYEK</SectionHeading>
                <ProjectList items={PROJECTS_PAGE_1_RIGHT} />
              </section>
            </div>
          </div>
        </div>
      </A4Sheet>

      {/* ================= A4 PAGE 2 ================= */}
      <A4Sheet>
        <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6 md:gap-x-10 md:gap-y-4 print:gap-x-10 print:gap-y-4 text-[12.5px] leading-[1.58] print:text-[11.5px] print:leading-[1.5] text-[#333333] flex-1">
          {/* Projects Part 2 (Desktop: Top-Left, Mobile: 1st) */}
          <section className="order-1 md:order-none md:col-start-1 md:row-start-1 print:col-start-1 print:row-start-1">
            <ProjectList items={PROJECTS_PAGE_2_LEFT} />
          </section>

          {/* Projects Part 3 (Desktop: Right Column, Mobile: 2nd) */}
          <section className="order-2 md:order-none md:col-start-2 md:row-start-1 md:row-span-2 print:col-start-2 print:row-start-1 print:row-span-2">
            <ProjectList items={PROJECTS_PAGE_2_RIGHT} />
          </section>

          {/* KONTAK SAYA (Desktop: Bottom-Left, Mobile: 3rd / Last) */}
          <section className="order-3 md:order-none md:col-start-1 md:row-start-2 md:self-end print:col-start-1 print:row-start-2 print:self-end mt-4 md:mt-0 pt-2">
            <SectionHeading className="mb-3">KONTAK SAYA</SectionHeading>
            <div className="space-y-2 text-[12.5px] print:text-[11.5px]">
              <a
                href={SOCIAL_LINKS.github.url}
                className="flex items-center gap-2.5 text-[#222222] hover:text-orange-600"
              >
                <span className="w-5 h-5 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-[11px] shrink-0">
                  <GoMarkGithub />
                </span>
                <span className="underline">{SOCIAL_LINKS.github.label}</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin.url}
                className="flex items-center gap-2.5 text-[#222222] hover:text-orange-600"
              >
                <span className="w-5 h-5 rounded-[3px] bg-[#1a1a1a] text-white flex items-center justify-center text-[11px] shrink-0">
                  <FaLinkedinIn />
                </span>
                <span className="underline">{SOCIAL_LINKS.linkedin.label}</span>
              </a>
              <a
                href={SOCIAL_LINKS.facebook.url}
                className="flex items-center gap-2.5 text-[#222222] hover:text-orange-600"
              >
                <span className="w-5 h-5 rounded-[3px] bg-[#1a1a1a] text-white flex items-center justify-center text-[11px] shrink-0">
                  <FaFacebookF />
                </span>
                <span className="underline">{SOCIAL_LINKS.facebook.label}</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagram.url}
                className="flex items-center gap-2.5 text-[#222222] hover:text-orange-600"
              >
                <span className="w-5 h-5 rounded-[3px] bg-[#1a1a1a] text-white flex items-center justify-center text-[11px] shrink-0">
                  <FaInstagram />
                </span>
                <span className="underline">
                  {SOCIAL_LINKS.instagram.label}
                </span>
              </a>
              <a
                href={SOCIAL_LINKS.telegram.url}
                className="flex items-center gap-2.5 text-[#222222] hover:text-orange-600"
              >
                <span className="w-5 h-5 rounded-[3px] bg-[#1a1a1a] text-white flex items-center justify-center text-[11px] shrink-0">
                  <FaTelegramPlane />
                </span>
                <span className="underline">{SOCIAL_LINKS.telegram.label}</span>
              </a>
              <div className="pt-1">
                <a
                  href={`mailto:${PROFILE.emails.secondary}`}
                  className="underline hover:text-orange-600"
                >
                  {PROFILE.emails.secondary}
                </a>{" "}
                /{" "}
                <a
                  href={`mailto:${PROFILE.emails.primary}`}
                  className="underline hover:text-orange-600"
                >
                  {PROFILE.emails.primary}
                </a>
              </div>
              <div>{PROFILE.location}</div>
              <div>
                <a href={PROFILE.phones.waHref} className="hover:underline">
                  WA Only - {PROFILE.phones.waDisplay}
                </a>
              </div>
            </div>
          </section>
        </div>
      </A4Sheet>
    </div>
  );
}

function AtsSectionHeading({ children }) {
  return (
    <h2 className="text-sm font-bold uppercase tracking-wider text-[#111111] border-b border-[#222222] pb-1 mb-2.5">
      {children}
    </h2>
  );
}

function AtsFriendlyCV() {
  const atsProjectsPage1 = [...PROJECTS_PAGE_1_RIGHT, PROJECTS_PAGE_2_LEFT[0]];
  const atsProjectsPage2 = [
    ...PROJECTS_PAGE_2_LEFT.slice(1),
    ...PROJECTS_PAGE_2_RIGHT,
  ];

  return (
    <div className="flex flex-col items-center gap-8 print:gap-0 text-[12px] leading-[1.52] print:text-[11px] print:leading-[1.45] text-[#111111]">
      {/* ================= ATS A4 PAGE 1 ================= */}
      <A4Sheet pageBreak>
        <div className="flex flex-col flex-1">
          {/* Header */}
          <header className="mb-4">
            <h1 className="text-2xl font-bold uppercase tracking-wide text-[#111111]">
              {PROFILE.fullName}
            </h1>
            <div className="text-sm font-semibold text-[#222222] mt-0.5">
              {PROFILE.role} | {PROFILE.subtitle}
            </div>
            <div className="text-xs text-[#333333] mt-1.5 space-y-0.5">
              <div>
                {PROFILE.location} | WA Only: {PROFILE.phones.waDisplay}
              </div>
              <div>
                Email: {PROFILE.emails.secondary} / {PROFILE.emails.primary}
              </div>
              <div>
                GitHub: {SOCIAL_LINKS.github.label} | LinkedIn:{" "}
                {SOCIAL_LINKS.linkedin.label}
              </div>
            </div>
          </header>

          {/* Ringkasan Profesional */}
          <section className="mb-4">
            <AtsSectionHeading>RINGKASAN PROFESIONAL</AtsSectionHeading>
            <p className="text-left text-[#222222]">
              Saya {PROFILE.shortName}, seorang {PROFILE.summary}
            </p>
          </section>

          {/* Pengalaman Kerja */}
          <section className="mb-4">
            <AtsSectionHeading>PENGALAMAN KERJA</AtsSectionHeading>
            <div className="space-y-2">
              {WORK_EXPERIENCE.map((exp, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline break-inside-avoid"
                >
                  <div>
                    <span className="font-bold text-[#111111]">{exp.role}</span>
                    {" — "}
                    <span className="text-[#222222]">{exp.company}</span>
                  </div>
                  <div className="text-xs text-[#444444] shrink-0">
                    {exp.period}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Proyek (Bagian 1) */}
          <section>
            <AtsSectionHeading>PROYEK</AtsSectionHeading>
            <div className="space-y-2.5">
              {atsProjectsPage1.map((proj, idx) => (
                <div key={idx} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <span className="font-bold text-[#111111]">
                      {proj.title}
                    </span>
                    <span className="text-xs text-[#444444] shrink-0">
                      {proj.meta}
                    </span>
                  </div>
                  <p className="text-left text-[#222222] mt-0.5">
                    {proj.description}
                  </p>
                  {proj.bullets && (
                    <ul className="mt-1 space-y-0.5 text-[#222222] pl-3">
                      {proj.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </A4Sheet>

      {/* ================= ATS A4 PAGE 2 ================= */}
      <A4Sheet>
        <div className="flex flex-col flex-1">
          {/* Proyek (Lanjutan) */}
          <section className="mb-4">
            <AtsSectionHeading>PROYEK (LANJUTAN)</AtsSectionHeading>
            <div className="space-y-2.5">
              {atsProjectsPage2.map((proj, idx) => (
                <div key={idx} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <span className="font-bold text-[#111111]">
                      {proj.title}
                    </span>
                    <span className="text-xs text-[#444444] shrink-0">
                      {proj.meta}
                    </span>
                  </div>
                  <p className="text-left text-[#222222] mt-0.5">
                    {proj.description}
                  </p>
                  {proj.bullets && (
                    <ul className="mt-1 space-y-0.5 text-[#222222] pl-3">
                      {proj.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Pendidikan */}
          <section className="mb-4 break-inside-avoid">
            <AtsSectionHeading>PENDIDIKAN</AtsSectionHeading>
            <div className="space-y-1.5">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline"
                >
                  <span className="font-bold text-[#111111]">{edu.school}</span>
                  <span className="text-xs text-[#444444]">{edu.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Sertifikasi & Pelatihan */}
          <section className="mb-4 break-inside-avoid">
            <AtsSectionHeading>SERTIFIKASI &amp; PELATIHAN</AtsSectionHeading>
            <div className="space-y-1.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline"
                >
                  <span className="font-bold text-[#111111]">{cert.title}</span>
                  <span className="text-xs text-[#444444]">{cert.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Kemampuan */}
          <section className="break-inside-avoid">
            <AtsSectionHeading>KEMAMPUAN</AtsSectionHeading>
            <div className="space-y-1.5">
              {SKILLS.map((skill, idx) => (
                <div key={idx}>
                  <span className="font-bold text-[#111111]">
                    {skill.category}:{" "}
                  </span>
                  <span className="text-[#222222]">{skill.items}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </A4Sheet>
    </div>
  );
}

function MyCV() {
  const [mode, setMode] = useState("easy");

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full px-2 sm:px-6 lg:px-8 print:px-0">
      <div className="w-full flex flex-col mt-12 mb-6 print:hidden">
        <Title title="Curriculum" subtitle="Vitae" />
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-col items-center mb-8 print:hidden">
        <div className="inline-flex rounded-lg bg-slate-200 dark:bg-gray-900 p-1 shadow-inner">
          <button
            type="button"
            onClick={() => setMode("easy")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
              mode === "easy"
                ? "bg-orange-500 text-white shadow"
                : "text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <FaColumns />
            <span>Easy Read</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("ats")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
              mode === "ats"
                ? "bg-orange-500 text-white shadow"
                : "text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <FaFileAlt />
            <span>ATS-Friendly</span>
          </button>
        </div>
      </div>

      {mode === "easy" ? <EasyReadCV /> : <AtsFriendlyCV />}

      {/* Print / Save as PDF Button */}
      <div className="flex flex-col justify-center items-center mt-8 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center gap-2 transition ease-in-out py-2 px-4 rounded-md bg-blue-500 text-white hover:-translate-y-1 hover:scale-105 hover:bg-indigo-600 duration-300"
        >
          <FaPrint />
          <span>
            CETAK / SAVE PDF (
            {mode === "easy" ? "EASY READ" : "ATS-FRIENDLY"})
          </span>
        </button>
      </div>
    </div>
  );
}

export default MyCV;
