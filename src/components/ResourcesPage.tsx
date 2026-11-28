/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Hammer,
  Instagram,
  PenTool,
  Scissors,
  Sparkles,
  Triangle,
} from 'lucide-react';

const GUIDE_IMAGE_URL =
  '/src/assets/images/regenerated_image_1795859464983.png';
const GUIDE_LINK_URL =
  '/assets/aistudio/How_to_Create_Content___Field_Guide_by_Omkar_Dutta__Phenomenal_PABLO__3b22a08d.pdf';
const INSTAGRAM_URL = 'https://instagram.com/phenomena1pablo';
const SUBSTACK_PROFILE_URL = 'https://substack.com/@omkardutta';

interface ToolItem {
  id: string;
  name: string;
  subtitle: string;
  href: string;
  icon: 'sparkle' | 'code' | 'triangle' | 'scissors' | 'bookmark' | 'pen';
}

const TOOLS: ToolItem[] = [
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    subtitle: 'Codes my apps.',
    href: 'https://aistudio.google.com',
    icon: 'sparkle',
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    subtitle: 'Where I read the code.',
    href: 'https://code.visualstudio.com',
    icon: 'code',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    subtitle: 'Hosts my sites.',
    href: 'https://vercel.com',
    icon: 'triangle',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    subtitle: 'Edits my videos.',
    href: 'https://www.capcut.com',
    icon: 'scissors',
  },
  {
    id: 'substack',
    name: 'Substack',
    subtitle: 'Where I document.',
    href: 'https://substack.com/@omkardutta',
    icon: 'bookmark',
  },
  {
    id: 'medium',
    name: 'Medium',
    subtitle: 'Where I write.',
    href: 'https://medium.com',
    icon: 'pen',
  },
];

function ToolIcon({ icon }: { icon: ToolItem['icon'] }) {
  const cls = 'h-5 w-5 text-black';
  switch (icon) {
    case 'sparkle':
      return <Sparkles className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'triangle':
      return <Triangle className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'bookmark':
      return <Bookmark className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

function SubstackMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 4h14" />
      <path d="M5 8.5h14" />
      <path d="M5 13h14v7l-7-3.5L5 20v-7Z" />
    </svg>
  );
}

export default function ResourcesPage() {
  const [guideImageFailed, setGuideImageFailed] = useState(false);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        {/* 2. PAGE HEADER */}
        <div>
          <p
            data-reveal-hero
            className="reveal mb-2 text-xs font-bold uppercase tracking-widest text-black"
          >
            CONTENT
          </p>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 mb-4 text-6xl font-black tracking-tight text-black md:text-7xl"
          >
            Resources
          </h1>
          <p
            data-reveal-hero
            className="reveal reveal-delay-200 mb-12 max-w-2xl text-xl font-medium leading-snug text-black md:text-2xl"
          >
            Free guides and tools I use to build, write, and create.
          </p>
        </div>

        {/* 3. FEATURED FREE GUIDE CARD (Horizontal 2-Column Split Box) */}
        <article
          data-reveal
          className="reveal mb-20 grid grid-cols-1 border-[1.5px] border-black bg-white md:grid-cols-12"
        >
          {/* Left Preview Image Column */}
          {/* REPLACE WITH COVER / PREVIEW IMAGE OF YOUR CONTENT GUIDE PDF */}
          <div className="overflow-hidden border-b-[1.5px] border-black bg-neutral-100 p-0 md:col-span-5 md:border-r-[1.5px] md:border-b-0">
            {!guideImageFailed ? (
              <img
                src={GUIDE_IMAGE_URL}
                alt="How to Create Content & Build a Community PDF guide preview"
                referrerPolicy="no-referrer"
                onError={() => setGuideImageFailed(true)}
                className="block h-full min-h-[340px] w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-neutral-100 p-8 text-center">
                <span className="rounded-full bg-black px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  FREE GUIDE
                </span>
                <span className="mt-4 text-xl font-black tracking-tight text-black">
                  How to Create Content &amp; Build a Community
                </span>
              </div>
            )}
          </div>

          {/* Right Details Column */}
          <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-12">
            <div>
              <span className="mb-5 inline-block w-fit rounded-full bg-black px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                FREE GUIDE
              </span>

              <h2 className="mb-4 text-3xl font-black leading-tight tracking-tight text-black md:text-5xl">
                How to Create Content &amp; Build a Community
              </h2>

              <p className="mb-4 text-base font-medium leading-relaxed text-neutral-800 md:text-lg">
                The exact frameworks, hooks, and systems I used to build a 25K+
                community — and how I&apos;m rebuilding from scratch.
              </p>

              <p className="mb-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-neutral-600">
                <FileText className="h-4 w-4 shrink-0 text-neutral-600" strokeWidth={1.9} aria-hidden="true" />
                <span>
                  PDF Guide • Practical workflows • Actionable checklists
                </span>
              </p>

              <ul className="mb-8 space-y-3 text-base font-medium text-black">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-black"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>Research &amp; hook structures that hold attention</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-black"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>
                    Repeatable scripting, filming, and editing workflows
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-black"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>
                    Rebuilding momentum from zero on a fresh account
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <a
                href={GUIDE_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Get the guide free ↗
              </a>
            </div>
          </div>
        </article>

        {/* 4. "TOOLS I USE" SECTION (3-Column Grid) */}
        <div data-reveal className="reveal mb-8 flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-black bg-white">
            <Hammer className="h-5 w-5 text-black" strokeWidth={1.9} aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-black md:text-4xl">
            Tools I use
          </h2>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool, idx) => {
            const delayClass =
              idx % 3 === 1
                ? 'reveal-delay-100'
                : idx % 3 === 2
                  ? 'reveal-delay-200'
                  : '';
            return (
              <a
                key={tool.id}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className={`reveal ${delayClass} group flex min-h-[155px] flex-col justify-between border-[1.5px] border-black bg-white p-6 transition-all duration-200 hover:border-b-[5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black`}
              >
                <div className="flex items-start justify-between gap-4">
                  <ToolIcon icon={tool.icon} />
                  <span
                    aria-hidden="true"
                    className="text-sm font-bold text-black transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </div>

                <div>
                  <h3 className="mb-1 text-xl font-extrabold text-black">
                    {tool.name}
                  </h3>
                  <p className="text-sm font-medium text-neutral-600">
                    {tool.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* 5. DASHED UPCOMING RESOURCE CARD */}
        <div className="mb-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div
            data-reveal
            className="reveal border-[1.5px] border-dashed border-black bg-white p-6"
          >
            <Clock className="mb-3 h-5 w-5 text-black" strokeWidth={1.9} aria-hidden="true" />
            <h3 className="mb-1 text-base font-extrabold text-black">
              More guides coming soon
            </h3>
            <p className="text-sm font-medium text-neutral-600">
              My content process: how I script, film, and edit.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH HORIZONTAL DIVIDER + BOTTOM CTA BOX */}
      <section className="w-full border-t border-black pt-14 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div
            data-reveal
            className="reveal border-[1.5px] border-black bg-white p-8 md:p-12"
          >
            <h2 className="mb-6 text-3xl font-black tracking-tight text-black md:text-5xl">
              Want more free stuff?
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <Instagram className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Follow on Instagram ↗</span>
              </a>

              <a
                href={SUBSTACK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[1.5px] border-black bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <SubstackMark />
                <span>Read on Substack ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
