'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { THEME_PRESET_LIST, THEME_PRESETS } from '@/data/themes';
import './Navbar.css';

const NAV_ITEMS = [
  { href: '/', label: '⌂', ariaLabel: 'Home' },
  { href: '/about', label: 'About', ariaLabel: 'About' },
  { href: '/work', label: 'Work', ariaLabel: 'Work' },
  { href: '/contact', label: 'Contact', ariaLabel: 'Contact' },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { preset, isLight, mounted, toggleMode, setPreset } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setPaletteOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!paletteOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setPaletteOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPaletteOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [paletteOpen]);

  return (
    <nav ref={navRef} className="site-nav" aria-label="Main">
      {NAV_ITEMS.map((item) => {
        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className="site-nav__link"
            aria-label={item.ariaLabel}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
          </Link>
        );
      })}

      <span className="site-nav__divider" aria-hidden="true" />

      <button
        type="button"
        className="site-nav__btn"
        onClick={toggleMode}
        aria-label={mounted ? (isLight ? 'Switch to dark mode' : 'Switch to light mode') : 'Toggle color mode'}
        title={mounted ? (isLight ? 'Dark mode' : 'Light mode') : 'Toggle mode'}
      >
        {mounted ? (isLight ? '☾' : '☀') : '☀'}
      </button>

      <button
        type="button"
        className="site-nav__btn"
        onClick={() => setPaletteOpen((open) => !open)}
        aria-label="Change color theme"
        aria-expanded={paletteOpen}
        aria-haspopup="menu"
        title="Change theme colors"
      >
        <span
          className="site-nav__swatch"
          style={{ backgroundColor: THEME_PRESETS[preset].swatch }}
          aria-hidden="true"
        />
      </button>

      {paletteOpen && (
        <div className="theme-popover" role="menu" aria-label="Theme color presets">
          <div className="theme-popover__heading">Ray &amp; Accent Theme</div>
          {THEME_PRESET_LIST.map((item) => {
            const swatchColor = item.swatch;
            const selected = item.id === preset;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                className="theme-popover__option"
                onClick={() => {
                  setPreset(item.id);
                  setPaletteOpen(false);
                }}
              >
                <span
                  className="theme-popover__dot"
                  style={{ backgroundColor: swatchColor }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
                {selected && <span className="theme-popover__check" aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
