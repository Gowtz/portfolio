import React from "react";
import { Hero } from "@/components/hero/Hero";
import { SelectedWork } from "@/components/projects/SelectedWork";
import { About } from "@/components/about/About";
import { Capabilities } from "@/components/capabilities/Capabilities";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { TechnologyGrid } from "@/components/technology/TechnologyGrid";
import { BeyondCode } from "@/components/beyond-code/BeyondCode";
import { CurrentlyExploring } from "@/components/exploring/CurrentlyExploring";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { getAllProjects } from "@/content/projects";

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <main className="w-full overflow-x-clip">
      {/* 01. Full-screen dramatic Hero */}
      <Hero />

      {/* 02. Signature Anveril-inspired Selected Work */}
      <SelectedWork projects={projects} />

      {/* 03. Engineering Philosophy & About */}
      <About />

      {/* 04. Technical Capabilities & Disciplines */}
      <Capabilities />

      {/* 05. Experience Timeline */}
      <ExperienceTimeline />

      {/* 06. Technology Matrix */}
      <TechnologyGrid />

      {/* 07. Beyond Code Visual Chapters (AI, Hardware, Racing) */}
      <BeyondCode />

      {/* 08. Currently Exploring */}
      <CurrentlyExploring />

      {/* 09. Formal Resume Section */}
      <ResumeSection />

      {/* 10. Dramatic Contact Ending */}
      <ContactSection />
    </main>
  );
}
