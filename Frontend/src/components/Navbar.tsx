import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const [userCount, setUserCount] = useState<number | null>(null);
  const [repoCount, setRepoCount] = useState<number | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  useEffect(() => {
    // fetch metrics
    (async () => {
      try {
        const m = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/metrics/summary`).then((r) => r.json());
        setUserCount(m?.users ?? null);
      } catch (e) {
        // ignore
      }

      try {
        const repos = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/repositories`).then((r) => r.json());
        if (Array.isArray(repos)) setRepoCount(repos.length);
        else if (typeof repos?.total === 'number') setRepoCount(repos.total);
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  return (
      <nav className="w-full bg-gray-900 border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* left: logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 rounded flex items-center justify-center text-white font-bold">CH</div>
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-white">ContriHub</div>
              </div>
            </Link>
          </div>

          {/* center: nav links */}
          <div className="hidden md:flex items-center gap-8 font-mono text-sm text-gray-200">
            <div className="flex items-center gap-2">Stars <span className="text-indigo-400 font-semibold">{repoCount ?? '-'}</span></div>
            <Link to="#faq" className="hover:text-white">FAQ</Link>
            <Link to="/repositories" className="hover:text-white">Repositories</Link>
          </div>

          {/* right: account / sign in */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 text-sm text-gray-400">
              <div>👥 <span className="ml-1 font-semibold text-gray-200">{userCount ?? '-'}</span></div>
            </div>

            {!isAuthenticated ? (
              <button onClick={() => window.location.href = '/'} className="bg-indigo-500 text-white px-4 py-2 rounded">Sign in</button>
            ) : (
              <div className="relative" ref={ref}>
                <button onClick={() => setOpen((s) => !s)} className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded hover:bg-gray-700">
                  <span className="text-sm text-gray-200">Account</span>
                  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.584l3.71-4.354a.75.75 0 111.14.976l-4.25 5a.75.75 0 01-1.14 0l-4.25-5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
                </button>
                {open && (
                  <div className="absolute right-0 mt-2 w-44 bg-gray-800 rounded shadow-lg border border-gray-700 py-2">
                    <Link to="/dashboard" className="block px-3 py-2 text-sm text-gray-200 hover:bg-gray-700">Dashboard</Link>
                    <Link to="/profile" className="block px-3 py-2 text-sm text-gray-200 hover:bg-gray-700">Profile</Link>
                    <button onClick={() => { logout(); navigate('/'); }} className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-gray-700">Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
      );
    };

export default Navbar;
