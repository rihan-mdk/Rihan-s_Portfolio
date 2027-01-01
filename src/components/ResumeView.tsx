"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, AlertCircle } from "lucide-react";
import DownloadButton from "@/components/ui/button-download";
import { resumeData } from "@/data/resume";
import { generateResumePdf } from "@/lib/generateResumePdf";
import { playClickSound } from "@/lib/sound";
import { RevealText } from "@/components/RevealText";
import { RevealElement } from "@/components/RevealElement";

export function ResumeView() {
  const [downloadStatus, setDownloadStatus] = useState<
    "idle" | "downloading" | "downloaded" | "complete"
  >("idle");
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleDownloadPdf = () => {
    if (downloadStatus !== "idle") return;
    playClickSound();
    setErrorMsg(null);
    setDownloadStatus("downloading");
    setProgress(0);

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 10, 100);
        if (next >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          try {
            generateResumePdf(resumeData);
            setDownloadStatus("downloaded");
            setTimeout(() => {
              setDownloadStatus("complete");
              setTimeout(() => {
                setDownloadStatus("idle");
                setProgress(0);
              }, 150);
            }, 1500);
          } catch (err) {
            console.error("PDF generation failed:", err);
            setDownloadStatus("idle");
            setProgress(0);
            setErrorMsg("Unable to generate PDF in this browser. Please try again.");
          }
          return 100;
        }
        return next;
      });
    }, 100);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-24">
      {/* =====================================================================
          PAGE HEADER & DOWNLOAD CTA
      ===================================================================== */}
      <div className="mb-14 sm:mb-18 border-b border-white/25 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <RevealText
            lines={["RESUME"]}
            as="h1"
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-editorial text-white leading-[0.95]"
          />

          <RevealElement delay={0.2}>
            <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
              <DownloadButton
                downloadStatus={downloadStatus}
                progress={progress}
                onClick={handleDownloadPdf}
                className="font-mono text-xs uppercase tracking-widest font-semibold hover:shadow-xl transition-shadow duration-300"
              />

              {errorMsg && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-red-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          </RevealElement>
        </div>
      </div>

      {/* =====================================================================
          RESUME DOCUMENT BODY (Clean Editorial Single-Flow Layout)
      ===================================================================== */}
      <article className="bg-white border border-white/40 p-6 sm:p-10 md:p-12 space-y-12 shadow-[0_12px_40px_rgba(0,0,0,0.18)] text-[#1c1c1c]">
        {/* 1. NAME & CONTACT HEADER */}
        <header className="border-b border-[#1c1c1c]/15 pb-8">
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[#1c1c1c] uppercase">
            {resumeData.name}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#444444]">
            <span>{resumeData.location}</span>
            <span className="text-[#1c1c1c]/35">/</span>
            <a
              href={`tel:${resumeData.phone.replace(/\s+/g, "")}`}
              onClick={playClickSound}
              className="hover:text-black transition-colors"
            >
              {resumeData.phone}
            </a>
            <span className="text-[#1c1c1c]/35">/</span>
            <a
              href={`mailto:${resumeData.email}`}
              onClick={playClickSound}
              className="hover:text-black transition-colors"
            >
              {resumeData.email}
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-wider text-[#1c1c1c]">
            <a
              href={resumeData.links.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={resumeData.links.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={resumeData.links.portfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* 2. PROFESSIONAL SUMMARY */}
        <section className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Professional Summary
          </h3>
          <p className="text-sm sm:text-base font-light text-[#1c1c1c] leading-relaxed">
            {resumeData.summary}
          </p>
        </section>

        {/* 3. EDUCATION */}
        <section className="space-y-4 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Education
          </h3>
          {resumeData.education.map((edu, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h4 className="text-base sm:text-lg font-normal text-[#1c1c1c]">
                  {edu.institution}
                </h4>
                <span className="text-xs font-mono text-[#444444]">
                  {edu.location} · {edu.period}
                </span>
              </div>
              <p className="text-sm font-light text-[#444444]">
                {edu.degree} ({edu.status})
              </p>
              <ul className="space-y-1.5 pt-1 text-sm font-light text-[#1c1c1c]/90">
                {edu.highlights.map((hl, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <span className="text-[#1c1c1c] select-none">•</span>
                    <span>{hl}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5">
                  <span className="text-[#1c1c1c] select-none">•</span>
                  <span>
                    <strong className="font-medium text-[#1c1c1c]">
                      Relevant Coursework:
                    </strong>{" "}
                    {edu.coursework.join(", ")}
                  </span>
                </li>
              </ul>
            </div>
          ))}
        </section>

        {/* 4. TECHNICAL SKILLS */}
        <section className="space-y-4 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Technical Skills
          </h3>
          <div className="space-y-2.5 text-sm font-light text-[#1c1c1c]">
            {resumeData.skills.map((group) => (
              <div key={group.category} className="leading-relaxed">
                <span className="font-mono text-xs uppercase tracking-wider text-[#1c1c1c] font-medium mr-2">
                  {group.category}:
                </span>
                <span className="text-[#444444]">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PROJECTS */}
        <section className="space-y-6 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Projects
          </h3>
          <div className="space-y-6">
            {resumeData.projects.map((project) => (
              <div key={project.name} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="text-base font-normal text-[#1c1c1c]">
                      {project.name}
                    </h4>
                    <span className="text-xs font-mono text-[#444444]">
                      — {project.type}
                    </span>
                  </div>

                  {project.links && project.links.length > 0 && (
                    <div className="flex items-center gap-3 text-xs font-mono">
                      {project.links.map((lnk) => (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playClickSound}
                          className="inline-flex items-center gap-0.5 text-[#1c1c1c] hover:opacity-70 transition-opacity"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <p className="text-xs font-mono text-[#444444]">
                  {project.technologies.join(" · ")}
                </p>

                <ul className="space-y-1.5 pt-1 text-sm font-light text-[#1c1c1c]/90">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[#1c1c1c] select-none">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 6. EXPERIENCE & LEADERSHIP */}
        <section className="space-y-6 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Experience &amp; Leadership
          </h3>
          <div className="space-y-5">
            {resumeData.experience.map((exp, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="text-base font-normal text-[#1c1c1c]">
                      {exp.role}
                    </h4>
                    <span className="text-xs font-mono text-[#444444]">
                      — {exp.organization}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#444444]">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 pt-1 text-sm font-light text-[#1c1c1c]/90">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[#1c1c1c] select-none">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 7. CERTIFICATIONS & ACHIEVEMENTS */}
        <section className="space-y-4 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Certifications &amp; Achievements
          </h3>
          <ul className="space-y-1.5 text-sm font-light text-[#1c1c1c]/90">
            {resumeData.certificationsAndAchievements.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-[#1c1c1c] select-none">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 8. LANGUAGES */}
        <section className="space-y-3 border-t border-[#1c1c1c]/15 pt-8">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#1c1c1c] font-semibold">
            Languages
          </h3>
          <p className="text-sm font-light text-[#1c1c1c]">
            {resumeData.languages.join(" · ")}
          </p>
        </section>
      </article>
    </div>
  );
}
