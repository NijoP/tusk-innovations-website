'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { COMPANY, NAV } from '@/lib/site';
import { Mark } from './Mark';
import { ScrollProgress } from './Motion';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    // The drawer only exists below the desktop breakpoint.
    const mq = window.matchMedia('(min-width: 62rem)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);

  return (
    <>
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link href="/" className="brand" aria-label="Tusk Innovations — home">
            <Mark />
            <b>TUSK</b>
            <small>
              Innovations
              <br />
              Global Pvt. Ltd.
            </small>
          </Link>

          <nav className="hdr-nav" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact" className="btn btn--sm hdr-cta">
            Start a project <span className="arr" aria-hidden="true">→</span>
          </Link>

          <button
            ref={btnRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i aria-hidden="true" />
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <ScrollProgress />
      </header>

      <div id="site-menu" className="menu" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)}>
                  {item.label}
                  <span aria-hidden="true">{item.ref}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <Link href="/contact" className="btn btn--ivory">
            Start a project <span className="arr" aria-hidden="true">→</span>
          </Link>
          <a href={`mailto:${COMPANY.email}`} className="mono">
            {COMPANY.email}
          </a>
        </div>
      </div>
    </>
  );
}
