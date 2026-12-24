import React from 'react';
import { ArrowUpRightIcon } from '../components/Icons';
import { InfoPanel } from '../components/InfoPanel';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import './About.css';

export function About() {
  const snapshotRows = [
    { label: 'Target Role', value: profile.positioning },
    { label: 'Degree', value: profile.education.degree },
    { label: 'University', value: profile.education.college },
    { label: 'Experience', value: profile.education.experienceLevel },
    { label: 'Location', value: profile.location },
  ];
  const verifiedLinks = profile.directLinks.filter((channel) => Boolean(channel.href));

  return (
    <section id="about" className="section section--alt" tabIndex={-1} aria-labelledby="about-heading">
      <div className="container about-layout">
        <div className="about-main">
          <SectionHeading
            id="about-heading"
            eyebrow="About Me"
            title={profile.bio.heading}
            accentWord="Practical"
            description={profile.bio.intro}
          />

          <div className="about-copy">
            {profile.bio.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="about-strengths">
            <h3 className="about-strengths__heading mono-label text-lime">
              Core Strengths &amp; Focus Areas
            </h3>
            <ul className="about-strengths__list" aria-label="Core strengths">
              {profile.strengths.map((item) => (
                <li key={item} className="about-strengths__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="about-sidebar" aria-label="Interviewer profile summary">
          <InfoPanel title="Interviewer Snapshot" accent="lime">
            <dl className="about-snapshot">
              {snapshotRows.map((row) => (
                <div key={row.label} className="about-snapshot__row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>

            {verifiedLinks.length > 0 ? (
              <div className="about-quick-links" aria-label="Verified profile links">
                {verifiedLinks.map((channel) => (
                  <a
                    key={channel.id}
                    className="about-quick-link touch-target mono-label"
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    download={channel.isDownload ? '' : undefined}
                  >
                    <span>{channel.id === 'resume' ? 'Download Resume' : channel.label}</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                ))}
              </div>
            ) : null}
          </InfoPanel>

          <InfoPanel title="Active Portfolio Scope" accent="purple">
            <ul className="about-project-list">
              {projects.map((project) => (
                <li key={project.id} className="about-project-list__item">
                  <div className="about-project-list__top">
                    <span className="about-project-list__name">{project.title}</span>
                    <span className="about-project-list__status mono-label">{project.status}</span>
                  </div>
                  {(project.liveUrl || project.sourceUrl) ? (
                    <div className="about-project-list__links">
                      {project.liveUrl ? (
                        <a
                          className="about-project-list__link mono-label"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Live Deployment</span>
                          <ArrowUpRightIcon size={13} />
                        </a>
                      ) : null}
                      {project.sourceUrl ? (
                        <a
                          className="about-project-list__link mono-label"
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>GitHub Repo</span>
                          <ArrowUpRightIcon size={13} />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </InfoPanel>
        </aside>
      </div>
    </section>
  );
}
