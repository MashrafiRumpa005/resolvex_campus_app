import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <div className="flex-grow relative">
        <header className="absolute inset-x-0 top-0 z-50">
          <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
            <div className="flex lg:flex-1">
              <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-2">
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=blue&shade=600"
                  alt="ResolveX logo"
                  className="h-8 w-auto"
                />
                <span className="text-2xl font-bold text-blue-950 font-['Montserrat']">ResolveX</span>
              </Link>
            </div>
            <div className="hidden lg:flex lg:gap-x-12">
              <Link to="/" className="text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">Overview</Link>
              <Link to="/complaint" className="text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">Reports</Link>
              <Link to="/noticeboard" className="text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">Notice</Link>
              <Link to="/about" className="text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">About</Link>
            </div>
            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              <Link to="/login" className="text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">
                Log in →
              </Link>
            </div>
          </nav>
        </header>

        <div className="relative isolate px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <h1 className="text-5xl font-bold tracking-tight text-blue-950 sm:text-7xl font-['Montserrat']">
                Smart Campus Issue Reporting System
              </h1>
              <p className="mt-8 text-lg font-medium text-blue-900/80 sm:text-xl/8">
                Empowering students to build a better campus. Report issues, track progress, and see change in real-time.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  to="/complaint"
                  className="rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-xl hover:bg-blue-800 transform hover:-translate-y-1 transition-all"
                >
                  Report an Issue
                </Link>
                <Link to="/about" className="text-sm font-bold text-blue-900 hover:text-blue-700">
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="w-full bg-white/50 backdrop-blur-md border-t border-white/20">
        <div className="w-full max-w-screen-xl mx-auto px-6 py-8 md:py-12">
          <div className="sm:flex sm:items-center sm:justify-between">
            <Link to="/" className="flex items-center mb-6 sm:mb-0 space-x-3 group">
              <span className="self-center text-2xl font-bold text-blue-950">ResolveX</span>
            </Link>
            <ul className="flex flex-wrap items-center gap-y-2 text-sm font-semibold text-blue-900/70">
              <li>
                <Link to="/about" className="hover:text-blue-900 me-6 transition-colors">About</Link>
              </li>
              <li>
                <a href="#" className="hover:text-blue-900 me-6 transition-colors">Privacy</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-900 transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-8 border-t border-blue-900/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-widest text-blue-900/50">
              © 2026 RUET. Built for Excellence.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;

