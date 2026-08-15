import type { IconName } from '../components/Icon';

/** A single contact row in the profile sidebar. */
export interface ContactItem {
  id: string;
  label: string;
  value: string;
  icon: IconName;
  href?: string;
  /** Opens in a new tab with rel="noopener noreferrer" (e.g. the maps link). */
  external?: boolean;
  /**
   * True when the value has NOT been verified and is only standing in until
   * Sanjida supplies the real one. Placeholders are never linked out.
   */
  placeholder?: boolean;
}

/** External profile link. Only rendered when a real URL exists. */
export interface SocialLink {
  id: string;
  label: string;
  icon: IconName;
  url: string;
}

export interface Profile {
  name: string;
  identity: string[];
  tagline: string;
  initials: string;
  photo?: string;
  contact: ContactItem[];
  socials: SocialLink[];
}

export interface Highlight {
  id: string;
  title: string;
  icon: IconName;
  body: string;
}

export interface Stat {
  value: string;
  label: string;
  note?: string;
}

/**
 * One entry inside a resume timeline group. Education uses the same shape as
 * experience — `role` carries the credential and `org` the institution — so the
 * whole résumé reads as a single timeline.
 */
export interface TimelineEntry {
  id: string;
  role: string;
  /** Institution, employer or awarding body. Omitted where none is verified. */
  org?: string;
  meta?: string;
  period?: string;
  description?: string;
  results?: string[];
  /** Fields awaiting verified information, shown as structured placeholders. */
  pending?: string[];
}

export interface TimelineGroup {
  id: string;
  title: string;
  icon: IconName;
  entries: TimelineEntry[];
}

export interface TeachingTrack {
  id: string;
  level: string;
  summary: string;
  topics: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconName;
  skills: string[];
}

export type PortfolioCategory =
  | 'Research'
  | 'AI / ML'
  | 'Public Health'
  | 'Data Science'
  | 'Technology'
  | 'Education'
  | 'Leadership';

export interface PortfolioItem {
  id: string;
  title: string;
  org: string;
  categories: PortfolioCategory[];
  description: string;
  keyResult: string;
  methods?: string[];
  year?: string;
  status?: string;
  /** Only set when a real, public URL exists. */
  link?: string;
  icon: IconName;
  featured?: boolean;
}

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  org?: string;
  description: string;
  /** Only when verified. */
  year?: string;
  /** Verified recognition only — no invented awards. */
  achievement?: string;
}

/**
 * One image in the art gallery. Two renditions are emitted by
 * scripts/optimize-art.mjs: `thumb` for the grid, `full` for the lightbox.
 */
export interface GalleryArtwork {
  id: string;
  title: string;
  /** Short, written from what is visible in the image — never invented context. */
  description: string;
  /** Describes the artwork itself, never the filename. */
  alt: string;
  thumb: string;
  full: string;
  /** Intrinsic size of `full`, so the viewer reserves space before it loads. */
  width: number;
  height: number;
  /**
   * `object-position` for the uniform card crop, chosen per composition so the
   * subject survives. Defaults to centre when omitted.
   */
  focus?: string;
}

export interface ArtCategory {
  id: string;
  label: string;
  eyebrow: string;
  icon: IconName;
  /** One line on what holds the group together, shown under the heading. */
  blurb: string;
  works: GalleryArtwork[];
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  icon: IconName;
  outcome: string;
  tags: string[];
}
