import type { JSX } from 'react';
import {
  ecaGroups,
  educationGroup,
  experienceGroups,
  honorsGroup,
  resumeIntro,
  skillGroups,
  teachingIntro,
  teachingPartners,
  teachingTracks,
} from '../data/resume';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';
import { Timeline } from '../components/Timeline';

export function Resume(): JSX.Element {
  return (
    <article className="page-body">
      <SectionTitle as="h1" title="Résumé" id="page-title" />

      <Reveal className="resume-intro">
        <p className="resume-intro__identity">{resumeIntro.identity}</p>
        <p className="resume-intro__tagline">{resumeIntro.tagline}</p>
        {resumeIntro.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="resume-intro__paragraph">
            {paragraph}
          </p>
        ))}
      </Reveal>

      <section aria-labelledby="education-heading">
        <SectionTitle title="Education" id="education-heading" />
        <Timeline groups={[educationGroup]} showGroupHeadings={false} />
      </section>

      <section aria-labelledby="experience-heading">
        <SectionTitle title="Experience / Research" id="experience-heading" />
        <Timeline groups={experienceGroups} />
      </section>

      <section aria-labelledby="eca-heading">
        <SectionTitle
          title="ECA"
          id="eca-heading"
          lead="Extracurricular activity — sustained roles outside formal study and employment."
        />
        <Timeline groups={ecaGroups} />
      </section>

      <section aria-labelledby="honors-heading">
        <SectionTitle title="Honors" id="honors-heading" lead="Awards and recognition." />
        <Timeline groups={[honorsGroup]} showGroupHeadings={false} />
      </section>

      <section aria-labelledby="teaching-heading">
        <SectionTitle title="Teaching & Mentorship" id="teaching-heading" lead={teachingIntro} />
        <Reveal>
          <ul className="tag-row">
            {teachingPartners.map((partner) => (
              <li key={partner} className="tag tag--accent">
                {partner}
              </li>
            ))}
          </ul>
        </Reveal>
        <ul className="card-grid card-grid--three">
          {teachingTracks.map((track, index) => (
            <Reveal as="li" key={track.id} delay={index * 60}>
              <div className="teach-card">
                <span className="teach-card__step" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{track.level}</h3>
                <p>{track.summary}</p>
                <ul className="tag-row tag-row--tight">
                  {track.topics.map((topic) => (
                    <li key={topic} className="tag">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <SectionTitle
          title="Skills & Methods"
          id="skills-heading"
          lead="Grouped competencies drawn from the work above."
        />
        <ul className="card-grid">
          {skillGroups.map((group, index) => (
            <Reveal as="li" key={group.id} delay={Math.min(index * 55, 220)}>
              <div className="skill-card">
                <h3>
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon name={group.icon} size={18} />
                  </span>
                  {group.title}
                </h3>
                <ul className="tag-row tag-row--tight">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </article>
  );
}
