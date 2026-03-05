import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useListings } from '../hooks/useListings';
import { getCoverImage, formatPrice } from '../services/listings';
import type { ListingWithDetails } from '../lib/database.types';

function useScrollColorOnMobile(index: number) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [isColored, setIsColored] = useState(index === 0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const checkIfMobile = () => window.innerWidth < 768;

    const handleScroll = () => {
      if (!checkIfMobile()) return;

      const rect = element.getBoundingClientRect();
      const threshold = window.innerHeight * 0.75;
      const elementMiddle = rect.top + rect.height / 2;

      if (index === 0) {
        setIsColored(true);
      } else {
        setIsColored(elementMiddle <= threshold);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [index]);

  return { ref, isColored };
}

function ListingRow({ listing, index }: { listing: ListingWithDetails; index: number }) {
  const [isMounted, setIsMounted] = useState(false);
  const { ref, isColored } = useScrollColorOnMobile(index);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100 + index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Link
      ref={ref}
      to={`/listings/${listing.slug}`}
      className={`group block transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="relative aspect-[4/3] md:aspect-[21/6] overflow-hidden bg-stone-200">
        <img
          src={getCoverImage(listing)}
          alt={listing.address}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            isColored ? 'grayscale-0' : 'grayscale'
          } md:grayscale md:group-hover:grayscale-0`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-stone-950/20 md:from-stone-950/70 md:via-stone-950/20 md:to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 flex items-center justify-center md:items-end md:justify-start p-8 md:p-12 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500">
          <div className="text-center md:text-left md:flex md:items-end md:justify-between md:w-full">
            <div>
              <h3 className="text-2xl md:text-4xl font-serif text-white">
                {listing.address}
              </h3>
              <span className="text-xs tracking-widest uppercase text-white/70 font-light">
                {listing.city} | {formatPrice(listing.price)}
              </span>
            </div>
            <span className="text-sm text-warm-100/70 hidden md:block">
              View Property
            </span>
          </div>
        </div>
        <div className={`absolute top-4 right-4 px-3 py-1 text-xs uppercase tracking-widest font-medium ${
          listing.status === 'sold' ? 'bg-stone-900 text-white' : 'bg-white text-stone-900'
        }`}>
          {listing.status}
        </div>
      </div>
    </Link>
  );
}

export function Listings() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const { listings, loading } = useListings();
  const [filter, setFilter] = useState<'all' | 'active' | 'sold'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const listingsPerPage = 5;

  useEffect(() => {
    document.title = 'Property Listings | Kevin Bender REALTOR';
  }, []);

  const filteredListings = listings.filter((listing) => {
    if (filter === 'all') return true;
    return listing.status === filter;
  });

  const totalPages = Math.ceil(filteredListings.length / listingsPerPage);
  const paginatedListings = filteredListings.slice(
    (currentPage - 1) * listingsPerPage,
    currentPage * listingsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const filters = [
    { label: 'All', value: 'all' as const },
    { label: 'Active', value: 'active' as const },
    { label: 'Sold', value: 'sold' as const },
  ];

  return (
    <main>
      <section ref={ref} className="pt-32 pb-16 md:pt-40 md:pb-20 bg-warm-50">
        <div className="container-wide">
          <span className={`text-overline fade-in-element ${isVisible ? 'is-visible' : ''}`}>
            Properties
          </span>
          <h1 className={`heading-display text-5xl md:text-6xl lg:text-7xl mt-4 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
            Property Listings
          </h1>
          <p className={`mt-6 text-lg text-stone-600 max-w-2xl fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
            Explore my current listings and recent sales across Southern California.
            Each property represents a family's next chapter.
          </p>

          <div className={`mt-12 flex gap-4 fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                  filter === f.value
                    ? 'bg-stone-900 text-white'
                    : 'bg-transparent text-stone-600 hover:text-stone-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32 bg-warm-50">
        <div className="container-wide">
          {loading ? (
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-[4/3] md:aspect-[21/6] bg-stone-200 animate-pulse" />
              ))}
            </div>
          ) : paginatedListings.length === 0 ? (
            <p className="text-center text-stone-500 py-16">
              No listings found for this filter.
            </p>
          ) : (
            <div className="space-y-6">
              {paginatedListings.map((listing, index) => (
                <ListingRow key={listing.id} listing={listing} index={index} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-16 flex justify-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 text-sm transition-colors duration-300 ${
                    currentPage === i + 1
                      ? 'bg-stone-900 text-white'
                      : 'bg-transparent text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
