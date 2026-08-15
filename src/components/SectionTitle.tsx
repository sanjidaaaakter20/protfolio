import type { JSX } from 'react';

interface SectionTitleProps {
  title: string;
  /** Optional short line under the rule, for context. */
  lead?: string;
  id?: string;
  as?: 'h1' | 'h2';
}

export function SectionTitle({ title, lead, id, as = 'h2' }: SectionTitleProps): JSX.Element {
  const Heading = as;
  return (
    <header className="section-title">
      <Heading id={id}>{title}</Heading>
      <span className="section-title__rule" aria-hidden="true" />
      {lead ? <p className="section-title__lead">{lead}</p> : null}
    </header>
  );
}
