import React, { useEffect, useRef, useState } from 'react';
import { BrandMark, CloseIcon, MenuIcon } from './Icons';
import { Button } from './Button';
import { NAV_LINKS } from '../data/navigation';
import { profile } from '../data/profile';
import './Header.css';

export function Header({ activeSection }) {
  const dialogRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    setIsMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      setIsMobileMenuOpen(false);
    };

    // Outside-click fallback when closedby="any" is unsupported
    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        closeMobileMenu();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-brand" href="#hero" aria-label={`${profile.name} home`}>
          <BrandMark className="site-brand__mark" />
          <span className="site-brand__text">
            <span className="site-brand__name">{profile.name}</span>
            <span className="site-brand__role mono-label">{profile.shortRole}</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`site-nav__link ${isActive ? 'target-current' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button variant="outline" size="sm" href="#contact" className="site-header__cta">
            Get in Touch
          </Button>

          <button
            type="button"
            className="mobile-menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-dialog"
            onClick={openMobileMenu}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        className="mobile-nav-dialog"
        aria-labelledby="mobile-nav-title"
        closedby="any"
      >
        <div className="mobile-nav-dialog__header">
          <div className="site-brand">
            <BrandMark className="site-brand__mark" />
            <h1 id="mobile-nav-title" className="mobile-nav-dialog__title">
              {profile.name}
            </h1>
          </div>
          <button
            type="button"
            className="mobile-nav-dialog__close"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            autoFocus
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-nav-dialog__nav" aria-label="Mobile navigation">
          <ul className="mobile-nav-dialog__list">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mobile-nav-dialog__link nav-link-touch ${
                      isActive ? 'target-current' : ''
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={closeMobileMenu}
                  >
                    <span>{item.label}</span>
                    <span className="mono-label text-muted" aria-hidden="true">
                      #{item.id}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-nav-dialog__footer">
          <Button
            variant="primary"
            size="md"
            href="#contact"
            className="mobile-nav-dialog__cta"
            onClick={closeMobileMenu}
          >
            Get in Touch
          </Button>
        </div>
      </dialog>
    </header>
  );
}
