import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, ArrowLeft, ExternalLink } from 'lucide-react';

const adminNavLinks = [
  { label: 'Listings', path: '/admin' },
  { label: 'Contacts', path: '/admin/contacts' },
];

export function AdminLayout() {
  const { user, loading, signOut } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-warm-50 flex items-center justify-center">
        <div className="text-stone-500 text-sm tracking-wide">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Top navigation */}
      <header className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-10">
              <Link to="/admin" className="font-montserrat font-light tracking-widest text-lg">
                KB ADMIN
              </Link>
              <div className="hidden sm:block w-px h-5 bg-stone-700" />
              <nav className="hidden sm:flex items-center gap-2">
                {adminNavLinks.map((link) => {
                  const isActive = link.path === '/admin'
                    ? location.pathname === '/admin' || location.pathname.startsWith('/admin/listings')
                    : location.pathname.startsWith(link.path);

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-4 py-1.5 text-[13px] tracking-wide font-medium rounded-md transition-all duration-200 ${
                        isActive
                          ? 'bg-white/[0.12] text-white'
                          : 'text-stone-400 hover:text-white hover:bg-white/[0.06]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex items-center gap-5">
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-1.5 text-stone-400 hover:text-white text-[13px] tracking-wide transition-colors duration-200"
              >
                View Site
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <div className="hidden sm:block w-px h-4 bg-stone-700" />
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1.5 text-stone-400 hover:text-white text-[13px] tracking-wide transition-colors duration-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div className="sm:hidden bg-stone-800 border-t border-stone-700/60">
        <div className="flex">
          {adminNavLinks.map((link) => {
            const isActive = link.path === '/admin'
              ? location.pathname === '/admin' || location.pathname.startsWith('/admin/listings')
              : location.pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex-1 text-center py-3 text-xs tracking-wide font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-stone-400'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Page content */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8">
        {/* Back button for nested pages */}
        {location.pathname !== '/admin' && location.pathname !== '/admin/contacts' && (
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-1.5 text-stone-500 hover:text-stone-800 text-sm mb-5 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}
        <Outlet />
      </main>
    </div>
  );
}
