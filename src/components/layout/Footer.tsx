import { Link } from 'react-router-dom';
import { SocialIcons } from '../ui/SocialIcons';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-warm-100">
      <div className="container-wide py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <Link to="/" className="text-3xl font-montserrat font-light tracking-wider">
              KEVIN BENDER
            </Link>
            <p className="mt-6 text-stone-400 max-w-sm leading-relaxed">
              Helping families find their perfect home in Southern California.
              Your trusted partner for buying, selling, and investing in
              Southern California real estate.
            </p>
            <SocialIcons variant="light" className="mt-6" iconClassName="w-5 h-5" />
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-overline text-stone-500 mb-6">Navigation</h4>
            <nav className="flex flex-col gap-4">
              <Link to="/listings" className="text-stone-300 hover:text-warm-50 transition-colors duration-300">
                Listings
              </Link>
              <Link to="/about" className="text-stone-300 hover:text-warm-50 transition-colors duration-300">
                About
              </Link>
              <Link to="/services" className="text-stone-300 hover:text-warm-50 transition-colors duration-300">
                Services
              </Link>
              <Link to="/contact" className="text-stone-300 hover:text-warm-50 transition-colors duration-300">
                Contact
              </Link>
            </nav>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-overline text-stone-500 mb-6">Contact</h4>
            <address className="not-italic text-stone-300 space-y-4">
              <p>Irvine, CA 92618</p>
              <p>
                <a href="tel:+19495550123" className="hover:text-warm-50 transition-colors duration-300">
                  (949) 555-0123
                </a>
              </p>
              <p>
                <a href="mailto:kevin@benderrealty.com" className="hover:text-warm-50 transition-colors duration-300">
                  kevin@benderrealty.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Kevin Bender, REALTOR. All rights reserved.
          </p>
          <p className="text-sm text-stone-500">
            eXp Realty | DRE# 01234567
          </p>
        </div>
      </div>
    </footer>
  );
}
