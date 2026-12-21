import React from 'react';
import { BrandMark } from './Icons';
import { NAV_LINKS } from '../data/navigation';
import { profile } from '../data/profile';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const confirmedLinks = profile.directLinks.filter((channel) => Boolean(channel.href));

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a className="site-brand" href="#hero" aria-label="Back to top">
            <BrandMark className="site-brand__mark" />
            <span className="site-brand__text">
              <span className="site-brand__name">{profile.name}</span>
              <span className="site-brand__role mono-label">{profile.positioning}</span>
            </span>
          </a>
          <p className="site-footer__tagline">
            {profile.education.degree} ({profile.education.college}) · {profile.location}.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <p className="site-footer__heading mono-label">Sections</p>
          <ul className="site-footer__links">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a className="site-footer__link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__connect">
          <p className="site-footer__heading mono-label">Status &amp; Links</p>
          {confirmedLinks.length > 0 ? (
            <ul className="site-footer__links">
              {confirmedLinks.map((channel) => (
                <li key={channel.id}>
                  <a
                    className="site-footer__link"
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="site-footer__note">
              Direct email, GitHub, LinkedIn, and resume links are pending verification in the
              Contact section.
            </p>
          )}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p className="site-footer__copy">
          &copy; {currentYear} {profile.name}. Built with React &amp; CSS3.
        </p>
        <a className="site-footer__top" href="#hero">
          Back to top
        </a>
      </div>
    </footer>
  );
}
