import React, { useId, useState } from 'react';
import { ArrowUpRightIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import './Contact.css';

const INQUIRY_TYPES = [
  'Full-Stack Role',
  'AI Developer Role',
  'Project Collaboration',
  'General Question',
];

export function Contact() {
  const nameId = useId();
  const topicId = useId();
  const notesId = useId();

  const [visitorName, setVisitorName] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const emailChannel = profile.directLinks.find((channel) => channel.id === 'email');
  const hasEmailHref = Boolean(emailChannel?.href);

  const formattedMessage = [
    `Hi ${profile.name.split(' ')[0]},`,
    visitorName.trim() ? `I'm ${visitorName.trim()}.` : null,
    `Topic: ${topic}`,
    notes.trim() ? `Details: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const copyToClipboard = async (text, successMessage) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        setStatusMessage(successMessage);
      } else {
        setStatusMessage('Clipboard API unavailable in this browser. Copy the text manually.');
      }
    } catch {
      setStatusMessage('Could not access clipboard automatically. Copy the text manually.');
    }
  };

  return (
    <section
      id="contact"
      className="section section--alt"
      tabIndex={-1}
      aria-labelledby="contact-heading"
    >
      <div className="container contact-layout">
        <div className="contact-info">
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's Build Something Useful"
            accentWord="Useful"
            description="Open to Full-Stack Developer and AI Application Developer roles. Connect directly via email, GitHub, LinkedIn, or download my resume."
          />

          <div className="contact-meta surface-card">
            <div className="contact-meta__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              <span className="mono-label">{profile.availability}</span>
            </div>
            <p className="contact-meta__location text-muted">
              Location: <strong className="text-main">{profile.location}</strong>
            </p>
          </div>

          <ul className="contact-channels" aria-label="Contact channels">
            {profile.directLinks.map((channel) => (
              <li key={channel.id} className="contact-channel surface-card">
                <span className="contact-channel__label mono-label">{channel.label}</span>
                {channel.href ? (
                  <div className="contact-channel__actions">
                    <a
                      className="contact-channel__link"
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      download={channel.isDownload ? '' : undefined}
                    >
                      <span>{channel.value || channel.label}</span>
                      <ArrowUpRightIcon />
                    </a>

                    {channel.id === 'email' && channel.value ? (
                      <button
                        type="button"
                        className="contact-channel__copy touch-target mono-label"
                        onClick={() =>
                          copyToClipboard(
                            channel.value,
                            `Email copied (${channel.value}).`
                          )
                        }
                      >
                        Copy Email
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <span className="contact-channel__pending">{channel.pendingText}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-composer surface-card">
          <div className="contact-composer__header">
            <h3 className="contact-composer__title">Quick Inquiry Note</h3>
            <p className="contact-composer__subtitle">
              Draft a quick message for an interview or engineering role—copy it or open directly in
              your email app.
            </p>
          </div>

          <div className="contact-composer__fields">
            <div className="form-field">
              <label htmlFor={nameId} className="form-field__label">
                Your Name
              </label>
              <input
                id={nameId}
                type="text"
                className="form-field__control"
                value={visitorName}
                onChange={(event) => setVisitorName(event.target.value)}
                autoComplete="name"
                placeholder="Alex Morgan"
              />
            </div>

            <div className="form-field">
              <label htmlFor={topicId} className="form-field__label">
                Inquiry Type
              </label>
              <select
                id={topicId}
                className="form-field__control"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
              >
                {INQUIRY_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor={notesId} className="form-field__label">
                Message Details
              </label>
              <textarea
                id={notesId}
                rows={4}
                className="form-field__control form-field__textarea"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Share role details, interview schedule, or questions..."
              />
            </div>
          </div>

          <div className="contact-composer__actions">
            <button
              type="button"
              className="btn btn--primary btn--md"
              onClick={() =>
                copyToClipboard(
                  formattedMessage,
                  'Message copied to clipboard. Paste it into your email or message.'
                )
              }
            >
              Copy Message
            </button>

            {hasEmailHref ? (
              <a
                className="btn btn--secondary btn--md"
                href={`${emailChannel.href}?subject=${encodeURIComponent(
                  `Portfolio Inquiry: ${topic}`
                )}&body=${encodeURIComponent(formattedMessage)}`}
              >
                <span>Open Mail App</span>
                <ArrowUpRightIcon />
              </a>
            ) : null}
          </div>

          <p className="contact-composer__status" role="status" aria-live="polite">
            {statusMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
