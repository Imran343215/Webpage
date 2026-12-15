import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageEffects from "@/components/PageEffects";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ProjectDetail from "@/components/ProjectDetail";
import { PROJECTS, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — live site in detail | Webscape`,
    description: `${p.tagline}. ${p.sections.length} sections explained, key pages and a live preview.`,
  };
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const i = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <>
      <PageEffects />
      <Navbar />
      <ProjectDetail project={project} prev={prev} next={next} />
      <Footer />
      <Chatbot />
    </>
  );
}
