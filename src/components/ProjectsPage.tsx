/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROJECTS, type ProjectSlug } from '../data/projects';

interface ProjectsPageProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function ProjectsPage({ onSelectProject }: ProjectsPageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-24 md:pt-20">
        {/* 2. PAGE HEADER */}
        <div className="mb-12">
          <p
            data-reveal-hero
            className="reveal mb-2 text-xs font-bold uppercase tracking-widest text-black"
          >
            PROJECTS
          </p>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 mb-3 text-5xl font-extrabold tracking-tight text-black md:text-6xl"
          >
            Things I&apos;ve built.
          </h1>
          <p
            data-reveal-hero
            className="reveal reveal-delay-200 text-base text-neutral-600 md:text-lg"
          >
            Books, experiments, and things I&apos;m building.
          </p>
        </div>

        {/* 3. PROJECTS GRID (2-Column Framed Card Layout) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const delayClass = idx % 2 === 1 ? 'reveal-delay-100' : '';
            const isHeroVisible = idx < 2;
            const imgFailed = Boolean(failedImages[project.slug]);
            const href = `/projects/${project.slug}`;

            return (
              <article
                key={project.slug}
                id={project.slug}
                {...(isHeroVisible
                  ? { 'data-reveal-hero': true }
                  : { 'data-reveal': true })}
                className={`reveal ${delayClass} scroll-mt-24 flex flex-col`}
              >
                <div className="group relative flex flex-1 flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5">
                  {/* Top Visual Box */}
                  {/* REPLACE WITH DEFAULT / REAL PROJECT IMAGE */}
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }}
                    className="block aspect-[16/11] w-full overflow-hidden border-[1.5px] border-black bg-neutral-100 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    {!imgFailed ? (
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.slug]: true,
                          }))
                        }
                        className="block h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-white p-6 text-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#525252]">
                          {project.cardBadge}
                        </span>
                        <span className="mt-2 text-lg font-extrabold tracking-tight text-black">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </a>

                  {/* Bottom Info Box */}
                  <div className="flex flex-1 flex-col justify-between border-x-[1.5px] border-b-[1.5px] border-black bg-white p-6 md:p-7">
                    <div>
                      <span className="mb-4 inline-block rounded-full border border-black px-3.5 py-1 text-xs font-medium text-black">
                        {project.cardBadge}
                      </span>
                      <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-black md:text-3xl">
                        <a
                          href={href}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectProject(project.slug);
                          }}
                          className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                        >
                          {project.title}
                        </a>
                      </h2>
                      <p className="mb-6 text-sm leading-relaxed text-[#525252] md:text-base">
                        {project.cardDescription}
                      </p>
                    </div>

                    <div>
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProject(project.slug);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                      >
                        <span>{project.cardActionLabel}</span>
                      </a>
                    </div>
                  </div>

                  {/* Solid black bottom accent revealed on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[6px] origin-bottom scale-y-0 bg-black opacity-0 transition-all duration-200 ease-out group-hover:scale-y-100 group-hover:opacity-100"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
