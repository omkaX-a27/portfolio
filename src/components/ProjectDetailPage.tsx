/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { getProjectBySlug, type ProjectSlug } from '../data/projects';

interface ProjectDetailPageProps {
  slug: ProjectSlug;
  onBackToProjects: () => void;
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function ProjectDetailPage({
  slug,
  onBackToProjects,
  onSelectProject,
}: ProjectDetailPageProps) {
  const project = getProjectBySlug(slug);
  const nextProject = getProjectBySlug(project.nextSlug);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [slug]);

  return (
    <main>
      <article className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:pt-16">
        {/* Top Back Navigation */}
        <div data-reveal-hero className="reveal mb-8">
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onBackToProjects();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span>← Back to Projects</span>
          </a>
        </div>

        {/* Eyebrow Pill Badge & Display Title */}
        <header className="mb-10 max-w-4xl">
          <div data-reveal-hero className="reveal mb-4">
            <span className="inline-block rounded-full border border-black px-3.5 py-1 text-xs font-medium text-black">
              {project.detailPill}
            </span>
          </div>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 text-4xl font-extrabold leading-[1.06] tracking-tight text-black md:text-6xl"
          >
            {project.title}
          </h1>
        </header>

        {/* Featured Full-Bleed Image Banner */}
        <div
          data-reveal-hero
          className="reveal reveal-delay-200 mb-14 aspect-[16/9] w-full overflow-hidden border-[1.5px] border-black bg-neutral-100"
        >
          {!imgFailed ? (
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="block h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-white p-8 text-center">
              <span className="rounded-full border border-black px-3.5 py-1 text-xs font-medium text-black">
                {project.detailPill}
              </span>
              <span className="mt-4 text-2xl font-extrabold tracking-tight text-black">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Structured Editorial Breakdown: Metadata Sidebar + Main Narrative Column */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Metadata Sidebar */}
          <aside
            data-reveal
            className="reveal lg:col-span-4"
            aria-label="Project metadata"
          >
            <div className="border-t border-black pt-4">
              <dl className="divide-y divide-neutral-200 text-sm">
                {project.metadata.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-semibold text-black">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* Main Narrative Column */}
          <div className="space-y-12 lg:col-span-8">
            <p
              data-reveal
              className="reveal text-xl font-medium leading-relaxed tracking-tight text-black md:text-2xl"
            >
              {project.leadIntro}
            </p>

            {project.sections.map((section, idx) => {
              const delayClass = idx === 0 ? '' : 'reveal-delay-100';
              return (
                <section
                  key={section.heading}
                  data-reveal
                  className={`reveal ${delayClass} border-t border-black pt-6`}
                >
                  <h2 className="text-xl font-extrabold tracking-tight text-black md:text-2xl">
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-neutral-800 md:text-lg">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet.title}
                          className="py-4 first:pt-4 last:pb-4"
                        >
                          <h3 className="text-base font-bold text-black">
                            {bullet.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#525252] md:text-base">
                            {bullet.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </div>

        {/* Bottom Next Project Bar */}
        <nav
          data-reveal
          aria-label="Project navigation"
          className="reveal mt-20 flex flex-col justify-between gap-4 border-t-[1.5px] border-black pt-8 sm:flex-row sm:items-center"
        >
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onBackToProjects();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#525252] underline-offset-4 hover:text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span>← All Projects</span>
          </a>

          <a
            href={`/projects/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(nextProject.slug);
            }}
            className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-black underline-offset-4 hover:underline md:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <span>Next Project: {nextProject.title} →</span>
          </a>
        </nav>
      </article>
    </main>
  );
}
