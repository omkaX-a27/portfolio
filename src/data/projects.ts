/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectSlug = 'phenomenalpablo' | 'vibelink' | 'd0xa';

export interface ProjectMetadataItem {
  label: string;
  value: string;
}

export interface ProjectNarrativeSection {
  heading: string;
  paragraphs?: string[];
  bullets?: {
    title: string;
    detail: string;
  }[];
}

export interface ProjectEntry {
  slug: ProjectSlug;
  cardBadge: string;
  detailPill: string;
  title: string;
  cardDescription: string;
  cardActionLabel: string;
  dropdownTitle: string;
  dropdownSubtitle: string;
  imageSrc: string;
  imageAlt: string;
  leadIntro: string;
  metadata: ProjectMetadataItem[];
  sections: ProjectNarrativeSection[];
  nextSlug: ProjectSlug;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'phenomenalpablo',
    cardBadge: 'Author / Publishing',
    detailPill: 'Author / Publishing',
    title: 'Phenomenal PABLO: My Journey, My Lessons',
    cardDescription:
      'My first published book, reflecting my experiences, personal growth, observations, and lessons.',
    cardActionLabel: 'Read the notes →',
    dropdownTitle: 'Phenomenal PABLO',
    dropdownSubtitle: 'My Journey, My Lessons (Book)',
    imageSrc: '/src/assets/images/regenerated_image_1795793778732.png',
    imageAlt: 'Phenomenal PABLO: My Journey, My Lessons independent book cover',
    leadIntro:
      'My first published book, Phenomenal PABLO: My Journey, My Lessons, reflects my experiences, personal growth, observations, and lessons. It marked my journey into independent writing, publishing, and sharing ideas with readers.',
    metadata: [
      { label: 'Category', value: 'Author / Publishing' },
      { label: 'Status', value: 'Published (30.09.25)' },
      { label: 'Role', value: 'Independent Author' },
      { label: 'Key Focus', value: 'Personal Growth, Observations & Life Lessons' },
    ],
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Published independently on September 30, 2025, Phenomenal PABLO: My Journey, My Lessons brings together early reflections on self-development, discipline, and everyday decision-making.',
          'Rather than writing abstract theory, the book captures honest notes from personal experience — turning observations about growth, focus, and mindset into clear ideas readers can apply.',
        ],
      },
      {
        heading: 'Core Themes',
        bullets: [
          {
            title: 'Personal Growth',
            detail:
              'Building consistency, taking ownership of daily habits, and developing resilience over time.',
          },
          {
            title: 'Self-Awareness',
            detail:
              'Understanding thought patterns, emotional clarity, and how internal habits shape external action.',
          },
          {
            title: 'Observations',
            detail:
              'Reflections on human behaviour, modern distractions, and learning directly through action.',
          },
          {
            title: 'Life Lessons',
            detail:
              'Practical takeaways gathered from early experiments, creative work, and navigating setbacks.',
          },
        ],
      },
      {
        heading: 'Reflection',
        paragraphs: [
          'Going from scattered notes to a finished independent book required clarity and patience. Publishing this first book established long-form writing as a core part of how I test ideas and communicate with readers.',
        ],
      },
    ],
    nextSlug: 'vibelink',
  },
  {
    slug: 'vibelink',
    cardBadge: 'Startup Experiment / Technology • 10+ early users',
    detailPill: 'Startup Experiment / Technology',
    title: 'VibeLink',
    cardDescription:
      'An early social platform startup experiment initiated around age 13, reaching 10+ early users before being discontinued due to limited resources.',
    cardActionLabel: 'Read the story →',
    dropdownTitle: 'VibeLink',
    dropdownSubtitle: 'Social platform experiment (10+ early users)',
    imageSrc: '/src/assets/images/regenerated_image_1795793786131.png',
    imageAlt: 'VibeLink early social platform startup experiment interface preview',
    leadIntro:
      'VibeLink was an early social platform startup experiment I initiated around age 13. I managed to bring together 10+ early users but eventually discontinued development due to limited resources and sustainability challenges.',
    metadata: [
      { label: 'Category', value: 'Startup Experiment / Technology' },
      { label: 'Status', value: 'Discontinued' },
      { label: 'Reach', value: '10+ early users' },
      { label: 'Key Focus', value: 'Early Product Building & User Onboarding' },
    ],
    sections: [
      {
        heading: 'The Experiment',
        paragraphs: [
          'Initiated around age 13, VibeLink started as an ambitious hands-on attempt to design and launch a social platform from the ground up.',
          'The goal was straightforward: turn an early product idea into something tangible that real users could sign up for and explore.',
        ],
      },
      {
        heading: 'What Happened',
        paragraphs: [
          'Through direct outreach and iteration, VibeLink brought together 10+ early users. Seeing real people test an early build highlighted the gap between having an idea and operating a live platform.',
          'Over time, limited technical and financial resources made ongoing maintenance and scaling unsustainable, leading to the decision to discontinue development.',
        ],
      },
      {
        heading: 'Key Lessons Learned',
        bullets: [
          {
            title: 'Building Early',
            detail:
              'Shipping an actual product early on teaches far more about execution, edge cases, and user expectations than staying in planning mode.',
          },
          {
            title: 'Resource Constraints',
            detail:
              'Operating with limited infrastructure and tools forces clarity on what matters most for a first version.',
          },
          {
            title: 'Sustainability',
            detail:
              'Lasting products require both initial momentum and a practical foundation to support maintenance and growth over time.',
          },
        ],
      },
    ],
    nextSlug: 'd0xa',
  },
  {
    slug: 'd0xa',
    cardBadge: 'Entrepreneurship / Product Development / Technology',
    detailPill: 'Entrepreneurship / Product Development / Technology',
    title: 'D0XA',
    cardDescription:
      'An emerging startup exploring gamified learning experiences inspired by Duolingo to make entrepreneurship and content creation interactive and accessible.',
    cardActionLabel: 'Explore D0XA →',
    dropdownTitle: 'D0XA',
    dropdownSubtitle: 'Gamified learning startup (In development)',
    imageSrc: '/src/assets/images/regenerated_image_1795795964116.png',
    imageAlt: 'D0XA gamified entrepreneurship and content creation learning concept',
    leadIntro:
      'D0XA is an emerging startup exploring gamified learning experiences inspired by platforms like Duolingo. Its evolving vision is to make learning entrepreneurship and content creation more interactive, engaging, and accessible.',
    metadata: [
      { label: 'Category', value: 'Entrepreneurship / Product Development / Technology' },
      { label: 'Status', value: 'In Development (Started 12.06.26)' },
      { label: 'Role', value: 'Founder & Builder' },
      { label: 'Key Focus', value: 'Gamified Learning for Builders & Creators' },
    ],
    sections: [
      {
        heading: 'The Vision',
        paragraphs: [
          'D0XA explores how structured, game-inspired learning mechanics — similar in spirit to Duolingo — can transform how people learn practical entrepreneurship and content creation.',
          'Rather than passive lectures or scattered advice, the vision centres on bite-sized, interactive progression that encourages daily practice and curiosity.',
        ],
      },
      {
        heading: 'Problem & Approach',
        paragraphs: [
          'Starting out as an entrepreneur or independent creator often feels intimidating because learning resources are unstructured and overly theoretical.',
          'D0XA approaches this by breaking core concepts into approachable, interactive steps designed to make experimentation and skill-building feel natural and engaging.',
        ],
      },
      {
        heading: 'Current Direction',
        paragraphs: [
          'Initiated on June 12, 2026, D0XA is an evolving, in-progress product concept. Current work is focused on refining the core product direction, structuring interactive learning flows, and exploring how technology can support aspiring builders and creators without premature launch claims.',
        ],
      },
    ],
    nextSlug: 'phenomenalpablo',
  },
];

export function getProjectBySlug(slug: ProjectSlug): ProjectEntry {
  return PROJECTS.find((project) => project.slug === slug) ?? PROJECTS[0];
}
