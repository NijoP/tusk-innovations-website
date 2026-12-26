import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/Blocks';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <PageHead
      refTag="ERC / 404"
      sheet="Not found"
      title="Unconnected net."
      aside={
        <div className="cta-row">
          <Link href="/" className="btn">
            Back to home <span className="arr" aria-hidden="true">→</span>
          </Link>
          <Link href="/contact" className="btn btn--ghost">
            Contact us
          </Link>
        </div>
      }
    >
      <p>This page doesn’t exist, or it has moved.</p>
    </PageHead>
  );
}
