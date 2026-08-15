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
  /**
   * Path to a real artwork file in /public (e.g. '/art/mural.jpg').
   * Leave undefined and the card renders an empty, clearly-labelled slot —
   * never a generated stand-in presented as Sanjida's work.
   */
  image?: string;
  /** Alt text used when `image` is supplied. */
  alt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  icon: IconName;
  outcome: string;
  tags: string[];
}
