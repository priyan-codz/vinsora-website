import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DetailCta } from "@/components/project-detail/DetailCta";
import { DetailFeatures } from "@/components/project-detail/DetailFeatures";
import { DetailHero } from "@/components/project-detail/DetailHero";
import { DetailOverview } from "@/components/project-detail/DetailOverview";
import { DetailResults } from "@/components/project-detail/DetailResults";
import { DetailVideo } from "@/components/project-detail/DetailVideo";
import { company } from "@/lib/company";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }
  const title = `${project.title} | ${company.name}`;
  const description = project.detail.summary;

  return {
    title,
    description,
    openGraph: { title, description, siteName: company.name, type: "website" },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <>
      <Header anchorBase="/" />
      <main>
        <DetailHero project={project} />
        <DetailVideo project={project} />
        <DetailOverview project={project} />
        <DetailFeatures
          features={project.detail.features}
          isInProgress={project.status !== undefined}
        />
        <DetailResults project={project} />
        <DetailCta />
      </main>
      <Footer anchorBase="/" />
    </>
  );
}
