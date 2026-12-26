import Link from 'next/link';
import { COMPANY, NAV } from '@/lib/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="stack-gap">
            <p className="h3" style={{ maxWidth: '22ch' }}>
              Hardware design, embedded engineering and AI agents — from Thiruvananthapuram.
            </p>
            <Link href="/contact" className="btn btn--ivory">
              Start a project <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>

          <nav aria-label="Footer">
            <h2>Site</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2>Elsewhere</h2>
            <ul>
              <li>
                <a href={COMPANY.eakRepo} rel="noopener noreferrer" target="_blank">
                  EAK on GitHub ↗
                </a>
              </li>
              <li>
                <a href={COMPANY.ksumProfile} rel="noopener noreferrer" target="_blank">
                  KSUM startup profile ↗
                </a>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <address>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <br />
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              <br />
              {COMPANY.addressLines.map((l) => (
                <span key={l}>
                  {l}
                  <br />
                </span>
              ))}
            </address>
          </div>
        </div>

        <dl className="titleblock">
          <div>
            <dt>Company</dt>
            <dd>{COMPANY.displayLegal}</dd>
          </div>
          <div>
            <dt>CIN</dt>
            <dd>{COMPANY.cin}</dd>
          </div>
          <div>
            <dt>Recognition</dt>
            <dd>NVIDIA Inception · KSUM Idea Grant · DPIIT</dd>
          </div>
          <div>
            <dt>Drawn at</dt>
            <dd>Thiruvananthapuram, IN</dd>
          </div>
          <div>
            <dt>©</dt>
            <dd>{year}</dd>
          </div>
        </dl>
      </div>
      <div className="ftr-word" aria-hidden="true">
        TUSK
      </div>
    </footer>
  );
}
