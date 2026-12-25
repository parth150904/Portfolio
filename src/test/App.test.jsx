import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';
import { profile, toDirectDownloadUrl } from '../data/profile';

function mockMatchMedia(matchesReducedMotion) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: query === '(prefers-reduced-motion: reduce)' ? matchesReducedMotion : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('Parth Patel Portfolio', () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  it('renders header navigation, hero content, and all main sections from profile data', () => {
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: /primary/i });
    const navLinks = within(primaryNav).getAllByRole('link');
    expect(navLinks.map((link) => link.textContent)).toEqual([
      'About',
      'Work',
      'Stack',
      'Process',
      'Contact',
    ]);
    expect(within(primaryNav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(within(primaryNav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
    expect(within(primaryNav).getByRole('link', { name: 'Stack' })).toHaveAttribute('href', '#stack');
    expect(within(primaryNav).getByRole('link', { name: 'Process' })).toHaveAttribute(
      'href',
      '#how-i-build'
    );
    expect(within(primaryNav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '#contact'
    );
    expect(
      screen.queryByRole('heading', { level: 2, name: /Services I Offer/i })
    ).not.toBeInTheDocument();

    const mainSections = Array.from(document.querySelectorAll('main > section'));
    expect(mainSections.map((section) => section.id)).toEqual([
      'hero',
      'about',
      'work',
      'stack',
      'how-i-build',
      'contact',
    ]);
    expect(document.getElementById('about')).toHaveClass('section--alt');
    expect(document.getElementById('work')).not.toHaveClass('section--alt');
    expect(document.getElementById('stack')).toHaveClass('section--alt');
    expect(document.getElementById('how-i-build')).not.toHaveClass('section--alt');
    expect(document.getElementById('contact')).toHaveClass('section--alt');

    expect(screen.getByText(profile.heroBadge)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: /I build useful digital products\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get in Touch/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /View Projects/i })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /About & Bio/i })).toHaveAttribute('href', '#about');

    expect(screen.getByRole('heading', { level: 2, name: /Things I've Built/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Tools I Build With/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /How I Build/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Computer Engineering & Practical Building/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Let's Build Something Useful/i })
    ).toBeInTheDocument();
  });

  it('renders interviewer-ready education, bio, strengths, and location from centralized profile.js', () => {
    render(<App />);

    const aboutSection = document.getElementById('about');
    expect(within(aboutSection).getByText(profile.positioning)).toBeInTheDocument();
    expect(within(aboutSection).getByText(profile.education.college)).toBeInTheDocument();
    expect(within(aboutSection).getByText(profile.education.degree)).toBeInTheDocument();
    expect(within(aboutSection).getByText(profile.education.experienceLevel)).toBeInTheDocument();
    expect(within(aboutSection).getByText(profile.location)).toBeInTheDocument();

    profile.strengths.forEach((strength) => {
      expect(within(aboutSection).getByText(strength)).toBeInTheDocument();
    });
  });

  it('renders interactive 3D hero scene by default and switches to static fallback on toggle', () => {
    const { container } = render(<App />);

    const interactiveScene = container.querySelector('[data-scene-mode="interactive-3d"]');
    expect(interactiveScene).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: /Static View/i });
    fireEvent.click(toggleButton);

    expect(container.querySelector('[data-scene-mode="fallback"]')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Enable 3D Scene/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('automatically uses static fallback when prefers-reduced-motion is reduce', () => {
    mockMatchMedia(true);
    const { container } = render(<App />);

    const fallbackScene = container.querySelector('[data-scene-mode="fallback"]');
    expect(fallbackScene).toBeInTheDocument();
    expect(fallbackScene).toHaveAttribute('data-fallback-reason', 'prefers-reduced-motion');
  });

  it('renders all four verified project cards, excludes AI Voiceover Concept, and opens full case studies', () => {
    render(<App />);

    expect(screen.queryByText(/AI Voiceover Concept/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/AI prompt/i)).not.toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: 'QR Restaurant Ordering System' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'CarShare — AI-Powered Ride-Sharing Platform',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Smart City Web Portal' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Smart Auction India' })
    ).toBeInTheDocument();

    const workSection = document.getElementById('work');
    expect(within(workSection).getByText('Academic Project')).toBeInTheDocument();
    expect(
      within(workSection).getAllByText('In Development')
    ).toHaveLength(2);
    const liveDemoHrefs = within(workSection)
      .getAllByRole('link', { name: /Live Demo/i })
      .map((link) => link.getAttribute('href'));
    expect(liveDemoHrefs).toEqual([
      'https://whats-on-the-menu.vercel.app/',
      'https://ai-sharing-platform-production-ebdf3029.up.railway.app/',
    ]);

    const githubHrefs = within(workSection)
      .getAllByRole('link', { name: /GitHub/i })
      .map((link) => link.getAttribute('href'));
    expect(githubHrefs).toEqual([
      'https://github.com/codifires/WhatTheMenu',
      'https://github.com/parth150904/AI-Sharing-Platform',
      'https://github.com/parth150904/smart_city',
      'https://github.com/parth150904/SAI',
    ]);

    const aboutSection = document.getElementById('about');
    expect(
      within(aboutSection)
        .getAllByRole('link', { name: /GitHub Repo/i })
        .map((link) => link.getAttribute('href'))
    ).toEqual([
      'https://github.com/codifires/WhatTheMenu',
      'https://github.com/parth150904/AI-Sharing-Platform',
      'https://github.com/parth150904/smart_city',
      'https://github.com/parth150904/SAI',
    ]);

    const detailButtons = screen.getAllByRole('button', { name: /View Project Details/i });
    expect(detailButtons).toHaveLength(4);

    // 1. WhatTheMenu case study
    fireEvent.click(detailButtons[0]);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('open');
    expect(
      within(dialog).getByRole('heading', { level: 1, name: 'QR Restaurant Ordering System' })
    ).toBeInTheDocument();
    expect(within(dialog).getByText('01 / Overview')).toBeInTheDocument();
    expect(within(dialog).getByText('04 / How It Works')).toBeInTheDocument();
    expect(within(dialog).getByText('05 / Key Features')).toBeInTheDocument();
    expect(within(dialog).getByText('06 / Technical Architecture')).toBeInTheDocument();
    expect(within(dialog).getByText('07 / Technology Stack')).toBeInTheDocument();
    expect(within(dialog).getByText('08 / Development Challenges')).toBeInTheDocument();
    expect(within(dialog).getByText('09 / What I Learned')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Live Demo/i })).toHaveAttribute(
      'href',
      'https://whats-on-the-menu.vercel.app/'
    );
    expect(within(dialog).getByRole('link', { name: /GitHub Repository/i })).toHaveAttribute(
      'href',
      'https://github.com/codifires/WhatTheMenu'
    );
    fireEvent.click(within(dialog).getByRole('button', { name: /Close project details/i }));
    expect(dialog).not.toHaveAttribute('open');

    // 2. CarShare case study
    fireEvent.click(detailButtons[1]);
    expect(
      within(dialog).getByRole('heading', {
        level: 1,
        name: 'CarShare — AI-Powered Ride-Sharing Platform',
      })
    ).toBeInTheDocument();
    expect(within(dialog).getByText(/Multilingual Function-Calling AI Chatbot/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/AI Fair-Price Estimator/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Leaflet\.js & OpenStreetMap/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /GitHub Repository/i })).toHaveAttribute(
      'href',
      'https://github.com/parth150904/AI-Sharing-Platform'
    );
    expect(within(dialog).getByRole('link', { name: /Live Demo/i })).toHaveAttribute(
      'href',
      'https://ai-sharing-platform-production-ebdf3029.up.railway.app/'
    );
    fireEvent(dialog, new Event('close'));
    expect(dialog).not.toHaveAttribute('open');

    // 3. Smart City Web Portal case study
    fireEvent.click(detailButtons[2]);
    expect(
      within(dialog).getByRole('heading', { level: 1, name: 'Smart City Web Portal' })
    ).toBeInTheDocument();
    expect(within(dialog).getByText(/AdminLTE 3 & DataTables/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Citizen Showcase, Places & Events/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /GitHub Repository/i })).toHaveAttribute(
      'href',
      'https://github.com/parth150904/smart_city'
    );
    expect(within(dialog).queryByRole('link', { name: /Live Demo/i })).not.toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /Close project details/i }));
    expect(dialog).not.toHaveAttribute('open');

    // 4. Smart Auction India case study
    fireEvent.click(detailButtons[3]);
    expect(
      within(dialog).getByRole('heading', { level: 1, name: 'Smart Auction India' })
    ).toBeInTheDocument();
    expect(within(dialog).getByText('In Development')).toBeInTheDocument();
    expect(within(dialog).getByText(/₹100 Earnest Money Deposit \(EMD\)/i)).toBeInTheDocument();
    expect(within(dialog).getByText('Planned')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /GitHub Repository/i })).toHaveAttribute(
      'href',
      'https://github.com/parth150904/SAI'
    );
    expect(within(dialog).queryByRole('link', { name: /Live Demo/i })).not.toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /Close project details/i }));
    expect(dialog).not.toHaveAttribute('open');
  });

  it('opens and closes mobile navigation drawer', () => {
    render(<App />);

    const menuTrigger = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(menuTrigger);

    const mobileDialog = document.getElementById('mobile-nav-dialog');
    expect(mobileDialog).toHaveAttribute('open');

    const closeBtn = within(mobileDialog).getByRole('button', { name: /Close navigation menu/i });
    fireEvent.click(closeBtn);
    expect(mobileDialog).not.toHaveAttribute('open');
  });

  it('copies formatted inquiry note and email address in contact section', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const contactSection = document.getElementById('contact');
    const copyEmailBtn = within(contactSection).getByRole('button', { name: /Copy Email/i });
    fireEvent.click(copyEmailBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('patelparth15504@gmail.com');
    });
    expect(screen.getByRole('status')).toHaveTextContent(/Email copied/i);

    fireEvent.change(screen.getByLabelText(/Your Name/i), {
      target: { value: 'Jordan' },
    });
    fireEvent.change(screen.getByRole('combobox', { name: /Inquiry Type/i }), {
      target: { value: 'AI Developer Role' },
    });
    fireEvent.change(screen.getByLabelText(/Message Details/i), {
      target: { value: 'Sharing an interview invitation.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Copy Message/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        expect.stringContaining(
          "I'm Jordan.\nTopic: AI Developer Role\nDetails: Sharing an interview invitation."
        )
      );
    });

    expect(screen.getByRole('status')).toHaveTextContent(/Message copied to clipboard/i);
  });

  it('handles missing clipboard API gracefully and keeps Open Mail App valid with empty fields', () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    });

    render(<App />);

    const contactSection = document.getElementById('contact');
    expect(within(contactSection).getByRole('link', { name: /Open Mail App/i })).toHaveAttribute(
      'href',
      'mailto:patelparth15504@gmail.com?subject=Portfolio%20Inquiry%3A%20Full-Stack%20Role&body=Hi%20Parth%2C%0ATopic%3A%20Full-Stack%20Role'
    );

    fireEvent.click(within(contactSection).getByRole('button', { name: /Copy Email/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/Clipboard API unavailable/i);
  });

  it('renders verified email and GitHub links and converts Google Drive resume URLs to direct download', () => {
    render(<App />);

    const contactSection = document.getElementById('contact');
    expect(within(contactSection).getByRole('link', { name: /patelparth15504@gmail\.com/i })).toHaveAttribute(
      'href',
      'mailto:patelparth15504@gmail.com'
    );
    expect(within(contactSection).getByRole('link', { name: /github\.com\/parth150904/i })).toHaveAttribute(
      'href',
      'https://github.com/parth150904'
    );
    expect(
      within(contactSection).getByRole('link', { name: /linkedin\.com\/in\/patelparth1509/i })
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/patelparth1509/');
    expect(within(contactSection).getByRole('link', { name: /Download Resume/i })).toHaveAttribute(
      'href',
      'https://drive.google.com/uc?export=download&id=1ZsLm_LoiQDNB-DIJwLTSoJJKok_fz-vA'
    );
    expect(within(contactSection).getByRole('link', { name: /Open Mail App/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:patelparth15504@gmail.com')
    );

    expect(
      toDirectDownloadUrl('https://drive.google.com/file/d/1AbCDefGhIjkLmNoP/view?usp=sharing')
    ).toBe('https://drive.google.com/uc?export=download&id=1AbCDefGhIjkLmNoP');
    expect(toDirectDownloadUrl('https://drive.google.com/open?id=XYZ987')).toBe(
      'https://drive.google.com/uc?export=download&id=XYZ987'
    );
    expect(toDirectDownloadUrl('')).toBe('');
  });

  it('applies mobile touch-target class to inline action pills and copy controls and keeps index.html free of stale services copy', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /Static View/i })).toHaveClass('touch-target');
    expect(screen.getByRole('button', { name: /Copy Email/i })).toHaveClass('touch-target');

    const aboutSection = document.getElementById('about');
    const quickLinks = within(aboutSection)
      .getAllByRole('link')
      .filter((link) => link.classList.contains('about-quick-link'));
    expect(quickLinks.length).toBeGreaterThan(0);
    quickLinks.forEach((link) => {
      expect(link).toHaveClass('touch-target');
    });

    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).not.toMatch(/services by Parth Patel/i);
  });

  it('renders Featured Work as a 4-card sticky stack container and Tech Stack with a pause-on-hover marquee and scroll items', () => {
    render(<App />);

    const workSection = document.getElementById('work');
    const projectStack = workSection.querySelector('.projects-stack');
    expect(projectStack).toBeInTheDocument();
    expect(projectStack).toHaveAttribute('data-reduced-motion', 'false');

    const slots = Array.from(projectStack.querySelectorAll('.projects-stack__slot'));
    expect(slots).toHaveLength(4);
    slots.forEach((slot, index) => {
      expect(slot).toHaveAttribute('data-stack-index', String(index));
      expect(slot.style.getPropertyValue('--stack-index')).toBe(String(index));
    });

    const stackSection = document.getElementById('stack');
    const marquee = stackSection.querySelector('.stack-marquee');
    expect(marquee).toBeInTheDocument();
    expect(marquee).toHaveAttribute('data-reduced-motion', 'false');

    const primaryStrip = marquee.querySelector('.stack-marquee__group');
    const cloneStrip = marquee.querySelector('.stack-marquee__clone');
    expect(primaryStrip).toBeInTheDocument();
    expect(cloneStrip).toHaveAttribute('aria-hidden', 'true');
    expect(within(primaryStrip).getByText('React')).toBeInTheDocument();
    expect(within(primaryStrip).getByText('MongoDB')).toBeInTheDocument();
    expect(within(primaryStrip).getByText('AI Model APIs')).toBeInTheDocument();

    const stackGroups = stackSection.querySelectorAll('.stack-group[data-scroll-item="true"]');
    expect(stackGroups).toHaveLength(3);
  });

  it('marks scroll stack and tech marquee as reduced-motion when prefers-reduced-motion is reduce', () => {
    mockMatchMedia(true);
    render(<App />);

    expect(document.querySelector('.projects-stack')).toHaveAttribute('data-reduced-motion', 'true');
    expect(document.querySelector('.stack-marquee')).toHaveAttribute('data-reduced-motion', 'true');
  });
});
