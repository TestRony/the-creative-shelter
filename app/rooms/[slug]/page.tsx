import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy } from '@/components/projects/CaseStudy';
import { getProject, projectPath, projects } from '@/content/projects';
import { absolutePageUrl, absoluteSiteUrl, site } from '@/content/site';

type RoomPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = site.url ? absolutePageUrl(projectPath(slug)) : undefined;
  const image = site.url ? absoluteSiteUrl(project.cover.src) : undefined;
  const title = `${project.title} | ${site.name}`;

  return {
    title: { absolute: title },
    description: project.description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description: project.description,
      siteName: site.name,
      type: 'article',
      url,
      images: image ? [{ url: image, alt: project.cover.alt }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description: project.description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    genre: project.category,
    about: project.sample ? 'Portfolio sample concept' : undefined,
    url: site.url ? absolutePageUrl(projectPath(slug)) : undefined,
    image: site.url ? absoluteSiteUrl(project.cover.src) : undefined,
    creator: site.designer.name !== 'Your Name' ? { '@type': 'Person', name: site.designer.name } : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <CaseStudy project={project} />
    </>
  );
}
