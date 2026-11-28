/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, Mail } from 'lucide-react';

const SUBSTACK_NOTE_URL =
  'https://substack.com/@omkardutta/note/p-202995770?utm_source=notes-share-action&r=6d3wy8';
const SUBSTACK_PROFILE_URL = 'https://substack.com/@omkardutta';
const MIRO_CANVAS_IMAGE_URL =
  '/src/assets/images/regenerated_image_1795857754887.jpg';

export default function WritingPage() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-8 md:pt-20">
        {/* 2. PAGE HEADER */}
        <div>
          <p
            data-reveal-hero
            className="reveal mb-3 text-xs font-bold uppercase tracking-widest text-black"
          >
            CONTENT
          </p>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 mb-5 text-6xl font-black tracking-tight text-black md:text-7xl"
          >
            Writing
          </h1>
          <p
            data-reveal-hero
            className="reveal reveal-delay-200 mb-12 max-w-2xl text-xl font-medium leading-snug text-black md:text-2xl"
          >
            Essays, notes, and observations on building, psychology, philosophy,
            and personal growth.
          </p>
        </div>

        {/* 3. FEATURED SUBSTACK ARTICLE CARD (Horizontal 2-Column Split Box) */}
        <a
          href={SUBSTACK_NOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="reveal group grid grid-cols-1 border-[1.5px] border-black bg-white transition-all duration-200 hover:border-b-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:grid-cols-12"
        >
          {/* Left Media Column */}
          {/* REPLACE WITH COVER IMAGE FOR MIRO CANVAS 2026 */}
          <div className="overflow-hidden border-b-[1.5px] border-black bg-neutral-100 md:col-span-5 md:border-r-[1.5px] md:border-b-0">
            {!imageFailed ? (
              <img
                src={MIRO_CANVAS_IMAGE_URL}
                alt="MIRO CANVAS 2026 Substack note cover"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="block h-full min-h-[260px] w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-neutral-100 p-8 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Substack Note · June 22, 2026
                </span>
                <span className="mt-2 text-2xl font-black tracking-tight text-black">
                  MIRO CANVAS 2026
                </span>
              </div>
            )}
          </div>

          {/* Right Content Column */}
          <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-10">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-neutral-700">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>June 22, 2026</span>
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Substack Note</span>
                </span>
              </div>

              <h2 className="mb-4 text-3xl font-black leading-tight tracking-tight text-black md:text-4xl">
                MIRO CANVAS 2026
              </h2>

              <p className="mb-8 text-base font-medium leading-relaxed text-neutral-800 md:text-lg">
                Notes and reflections published on Substack.
              </p>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 text-base font-extrabold text-black underline-offset-4 group-hover:underline">
                Read on Substack →
              </span>
            </div>
          </div>
        </a>

        {/* 4. DASHED NEWSLETTER CALLOUT BOX */}
        <div
          data-reveal
          className="reveal reveal-delay-100 mt-10 border-[1.5px] border-dashed border-black bg-white p-10 md:p-14"
        >
          <Mail className="mb-5 h-8 w-8 text-black" strokeWidth={2} aria-hidden="true" />
          <h2 className="mb-2 text-3xl font-black leading-tight tracking-tight text-black md:text-4xl">
            Eternal Wisdom, Modern Voice
          </h2>
          <p className="text-base font-medium text-neutral-700 md:text-lg">
            My newsletter. Coming soon.
          </p>
        </div>

        {/* 5. SUBSTACK PROFILE LINK */}
        <div data-reveal className="reveal reveal-delay-200 mt-10 mb-24">
          <a
            href={SUBSTACK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-base font-extrabold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Read everything on Substack ↗
          </a>
        </div>
      </section>
    </main>
  );
}
