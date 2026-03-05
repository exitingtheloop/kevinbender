import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Listings', path: '/listings' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact', isButton: true },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isListingDetailPage = location.pathname.startsWith('/listings/') && location.pathname !== '/listings/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 50);

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-warm-50/95 backdrop-blur-sm py-4'
            : isListingDetailPage
              ? 'bg-warm-50/60 backdrop-blur-sm py-6 md:py-8'
              : 'bg-transparent py-6 md:py-8'
        } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="container-wide flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl md:text-3xl font-montserrat font-light tracking-wider text-stone-900"
          >
            KEVIN BENDER
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={
                  link.isButton
                    ? 'text-sm tracking-wide bg-stone-900 text-white px-5 py-2.5 hover:bg-stone-800 transition-colors duration-300'
                    : `text-sm tracking-wide transition-colors duration-300 ${
                        location.pathname === link.path
                          ? 'text-stone-900'
                          : 'text-stone-900 hover:text-stone-500'
                      }`
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -mr-2"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-stone-900" />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-warm-50 transition-transform duration-500 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container-wide py-6">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl font-montserrat font-light tracking-wider text-stone-900"
            >
              KEVIN BENDER
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 -mr-2"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-stone-900" />
            </button>
          </div>

          <nav className="mt-20 flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={
                  link.isButton
                    ? 'inline-block text-center text-lg tracking-wide bg-stone-900 text-white px-8 py-4 mt-4'
                    : 'text-3xl font-serif text-stone-900'
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
