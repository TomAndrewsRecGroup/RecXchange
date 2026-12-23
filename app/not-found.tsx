import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rx2 min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg mx-auto">
        <p className="text-rx-petrol text-base font-semibold mb-4">Page not found</p>
        <h1 className="text-5xl sm:text-7xl font-extrabold text-rx-ink mb-6">404</h1>
        <p className="text-rx-soft text-base sm:text-lg mb-10 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Link
            href="/"
            className="rx2-btn"
          >
            Back to Home
          </Link>
          <Link
            href="/recruiter"
            className="rx2-btn rx2-btn-quiet"
          >
            For Recruiters
          </Link>
          <Link
            href="/hiring-manager-home"
            className="rx2-btn rx2-btn-quiet"
          >
            For Hiring Managers
          </Link>
        </div>

        <div className="text-rx-soft text-sm space-y-1">
          <p>Looking for something specific?</p>
          <div className="flex flex-wrap gap-4 justify-center mt-2">
            <Link href="/pricing" className="py-1.5 text-rx-petrol underline underline-offset-2">Pricing</Link>
            <Link href="/roles" className="py-1.5 text-rx-petrol underline underline-offset-2">Live Roles</Link>
            <Link href="/faq" className="py-1.5 text-rx-petrol underline underline-offset-2">FAQ</Link>
            <Link href="/contact" className="py-1.5 text-rx-petrol underline underline-offset-2">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
