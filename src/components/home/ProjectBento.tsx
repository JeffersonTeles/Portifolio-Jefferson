'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { portfolioProjects } from '@/config/projects';
import { MagneticTiltCard } from '@/components/ui/MagneticTiltCard';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { HudLabel } from '@/components/ui/HudLabel';
import { Reveal } from '@/components/ui/Reveal';

function ProjectMedia({
  image,
  imageAlt,
  video,
}: {
  image: string;
  imageAlt: string;
  video?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => video && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#090807]"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {video && hovered && (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          aria-label={imageAlt}
          className="absolute inset-0 z-10 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export function ProjectBento() {
  return (
    <section id="projetos" className="px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col gap-3">
          <HudLabel>Projetos</HudLabel>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Trabalho em produção</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {portfolioProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.1}>
            <Link href={`/projetos/${project.slug}`} className="group block">
              <SpotlightCard className="rounded-xl">
                <MagneticTiltCard className="glass overflow-hidden rounded-xl">
                  <ProjectMedia
                    image={project.image}
                    imageAlt={project.imageAlt}
                    video={project.video}
                  />
                <div className="flex flex-col gap-2 p-5">
                  <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm text-muted">{project.description}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.65rem] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </MagneticTiltCard>
              </SpotlightCard>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
