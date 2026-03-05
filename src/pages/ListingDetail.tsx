import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useListing, useListings } from '../hooks/useListings';
import { getCoverImage, getListingImages, formatPrice, formatAddress, submitContactRequest } from '../services/listings';

function useCountAnimation(end: number, duration: number = 2000, startOnVisible: boolean = false, isVisible: boolean = true) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (startOnVisible && !isVisible) return;
    if (hasAnimated.current) return;

    hasAnimated.current = true;
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, startOnVisible, isVisible]);

  return count;
}

function AnimatedNumber({ value, suffix = '', isVisible }: { value: number | string; suffix?: string; isVisible: boolean }) {
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : value;
  const animatedValue = useCountAnimation(numericValue, 2000, true, isVisible);

  if (isNaN(numericValue)) {
    return <span>{value}</span>;
  }

  return <span>{animatedValue.toLocaleString()}{suffix}</span>;
}

function ListingOverview({ listing }: { listing: {
  price: number;
  bedrooms?: number | null;
  bathrooms?: number | null;
  square_feet?: number | null;
  year_built?: number | null;
  lot_size?: string | null;
  property_type?: string | null;
  status: string;
  sold_date?: string | null;
} }) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const specs = [
    { label: 'Bedrooms', value: listing.bedrooms, isNumeric: true },
    { label: 'Bathrooms', value: listing.bathrooms, isNumeric: true },
    { label: 'Square Feet', value: listing.square_feet?.toLocaleString(), rawValue: listing.square_feet, isNumeric: true },
    { label: 'Year Built', value: listing.year_built, isNumeric: true },
    { label: 'Lot Size', value: listing.lot_size, isNumeric: false },
    { label: 'Type', value: listing.property_type, isNumeric: false },
  ].filter(spec => spec.value);

  const priceValue = listing.price;

  return (
    <section ref={ref} className="bg-white text-stone-900 border-b border-stone-200">
      <div className="container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <span className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              {listing.status === 'sold' ? 'Sold' : 'Offered at'}
            </span>
            <p className={`mt-3 text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              $<AnimatedNumber value={priceValue} isVisible={isVisible} />
            </p>
            {listing.sold_date && (
              <p className={`mt-4 text-stone-500 fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
                Closed {new Date(listing.sold_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-6 fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              {specs.map((spec, index) => (
                <div key={spec.label} style={{ transitionDelay: `${(index + 2) * 100}ms` }}>
                  <span className="text-xs tracking-[0.2em] uppercase text-stone-400">{spec.label}</span>
                  <p className="mt-1 text-2xl md:text-3xl font-serif text-stone-900">
                    {spec.isNumeric && spec.rawValue ? (
                      <AnimatedNumber value={spec.rawValue} isVisible={isVisible} />
                    ) : spec.isNumeric && typeof spec.value === 'number' ? (
                      <AnimatedNumber value={spec.value} isVisible={isVisible} />
                    ) : (
                      spec.value
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListingDescription({ listing }: { listing: {
  description?: string | null;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  neighborhood?: string | null;
} }) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 md:py-32 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-7">
            <span className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              About the Property
            </span>
            <div className={`mt-8 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              {listing.description ? (
                <p className="text-lg md:text-xl text-stone-600 leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              ) : (
                <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
                  A distinctive property in {listing.city}, offering refined living in one of the area's most desirable locations.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              <div className="flex items-start gap-4 mb-8">
                <MapPin className="w-5 h-5 text-stone-400 mt-1 flex-shrink-0" />
                <div>
                  <span className="text-xs tracking-[0.3em] uppercase text-stone-400 block mb-3">Location</span>
                  <p className="text-xl md:text-2xl font-serif text-stone-900 leading-snug">
                    {listing.address}
                  </p>
                  <p className="mt-2 text-stone-500">
                    {listing.city}, {listing.state} {listing.zip_code}
                  </p>
                  {listing.neighborhood && (
                    <p className="mt-4 text-sm text-stone-400">
                      {listing.neighborhood} neighborhood
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-stone-200 pt-8">
                <span className="text-xs tracking-[0.3em] uppercase text-stone-400 block mb-4">Inquire</span>
                <p className="text-stone-600 leading-relaxed">
                  For private showings and additional information about this property, please get in touch.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-4 text-stone-900 text-sm tracking-widest uppercase border-b border-stone-300 pb-1 hover:border-stone-900 transition-colors duration-300 group"
                >
                  <span>Schedule a Showing</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoGallery({ images }: { images: string[] }) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  if (images.length === 0) return null;

  const getGridClass = (index: number, total: number) => {
    if (total === 1) return 'col-span-12';
    if (total === 2) return 'col-span-12 md:col-span-6';
    if (total === 3) {
      if (index === 0) return 'col-span-12 md:col-span-8 row-span-2';
      return 'col-span-12 md:col-span-4';
    }
    if (total === 4) {
      if (index === 0) return 'col-span-12 md:col-span-7';
      if (index === 1) return 'col-span-12 md:col-span-5';
      if (index === 2) return 'col-span-12 md:col-span-5';
      return 'col-span-12 md:col-span-7';
    }
    if (total >= 5) {
      if (index === 0) return 'col-span-12 md:col-span-8 row-span-2';
      if (index === 1) return 'col-span-12 md:col-span-4';
      if (index === 2) return 'col-span-12 md:col-span-4';
      if (index === 3) return 'col-span-12 md:col-span-6';
      if (index === 4) return 'col-span-12 md:col-span-6';
      return 'col-span-12 md:col-span-4';
    }
    return 'col-span-12 md:col-span-6';
  };

  return (
    <section ref={ref} className="py-20 md:py-28 bg-stone-100">
      <div className="container-wide">
        <div className="mb-12">
          <span className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
            Gallery
          </span>
        </div>
        <div
          className={`grid grid-cols-12 gap-3 md:gap-4 auto-rows-auto transition-opacity duration-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className={`${getGridClass(index, images.length)} overflow-hidden group`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative w-full h-full overflow-hidden bg-stone-200 aspect-[4/3]">
                <img
                  src={image}
                  alt={`Property view ${index + 1}`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA({ listingId, listingAddress }: { listingId: string; listingAddress: string }) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `I'm interested in ${listingAddress}`,
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const success = await submitContactRequest({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      message: formData.message || undefined,
      listing_id: listingId,
    });

    setIsSubmitting(false);
    if (success) {
      setIsSubmitted(true);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-20 md:py-28 bg-stone-900 text-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className={`text-xs tracking-[0.3em] uppercase text-stone-500 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              Interested?
            </span>
            <h2 className={`mt-4 text-3xl md:text-4xl lg:text-5xl font-serif text-white fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              Schedule a Showing
            </h2>
            <p className={`mt-6 text-lg text-stone-400 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              I'd love to show you this property in person. Fill out the form
              and I'll get back to you within 24 hours to schedule a time that works for you.
            </p>
          </div>

          <div className={`fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
            {isSubmitted ? (
              <div className="text-center py-12">
                <h3 className="text-2xl font-serif text-white mb-4">Thank You</h3>
                <p className="text-stone-400">I'll be in touch soon to schedule your showing.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'name' || formData.name
                        ? '-top-6 text-xs text-stone-500'
                        : 'top-4 text-stone-500'
                    }`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                  />
                </div>
                <div className="relative">
                  <label
                    htmlFor="email"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'email' || formData.email
                        ? '-top-6 text-xs text-stone-500'
                        : 'top-4 text-stone-500'
                    }`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                  />
                </div>
                <div className="relative">
                  <label
                    htmlFor="phone"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'phone' || formData.phone
                        ? '-top-6 text-xs text-stone-500'
                        : 'top-4 text-stone-500'
                    }`}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                  />
                </div>
                <div className="relative">
                  <label
                    htmlFor="message"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'message' || formData.message
                        ? '-top-6 text-xs text-stone-500'
                        : 'top-4 text-stone-500'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full justify-center disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Request Showing'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function NextPropertySection({ nextListing, coverImage }: {
  nextListing: { slug: string; address: string };
  coverImage: string;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="bg-stone-50 border-t border-stone-200">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[400px] overflow-hidden fade-in-element ${isVisible ? 'is-visible' : ''}`}>
          <img
            src={coverImage}
            alt={nextListing.address}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className={`flex items-center py-16 lg:py-20 px-8 lg:px-16 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
          <Link
            to={`/listings/${nextListing.slug}`}
            className="group flex items-center justify-between w-full"
          >
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-stone-400">Next Property</span>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif mt-3 group-hover:text-stone-500 transition-colors duration-300">
                {nextListing.address}
              </h3>
              <span className="inline-flex items-center gap-2 mt-6 text-stone-900 text-sm tracking-widest uppercase">
                <span>View Property</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ListingDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { listing, loading, error } = useListing(slug || '');
  const { listings } = useListings();
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (listing) {
      document.title = `${listing.address} | Kevin Bender REALTOR`;
    }
  }, [listing]);

  useEffect(() => {
    if (videoRef.current && listing?.video_url) {
      videoRef.current.play().catch(() => {});
    }
  }, [listing?.video_url]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-warm-50">
        <div className="spinner" />
      </main>
    );
  }

  if (error || !listing) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif mb-4">Property Not Found</h1>
          <Link to="/listings" className="btn-primary">
            View All Listings
          </Link>
        </div>
      </main>
    );
  }

  const coverImage = getCoverImage(listing);
  const galleryImages = getListingImages(listing).slice(1);

  const currentIndex = listings.findIndex((l) => l.slug === listing.slug);
  const nextListing = currentIndex >= 0 && currentIndex < listings.length - 1
    ? listings[currentIndex + 1]
    : null;

  const nextListingCoverImage = nextListing ? getCoverImage(nextListing) : '';

  return (
    <main>
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end">
        {listing.video_url ? (
          <div className="absolute inset-0 overflow-hidden">
            <video
              ref={videoRef}
              src={listing.video_url}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/60" />
          </div>
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            <div className="absolute inset-0 bg-white/60" />
          </div>
        )}

        <div className="absolute top-32 left-0 right-0">
          <div className="container-wide">
            <button
              onClick={() => navigate('/listings')}
              className={`inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors duration-300 ${
                isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Listings
            </button>
          </div>
        </div>

        <div className="container-wide relative z-10 pb-16 md:pb-24">
          <div className={`transition-all duration-700 delay-100 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className={`inline-block px-3 py-1 text-xs uppercase tracking-widest font-medium mb-6 ${
              listing.status === 'sold' ? 'bg-stone-900 text-white' : 'bg-stone-900 text-white'
            }`}>
              {listing.status}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-stone-900">
              {listing.address}
            </h1>
            <p className="mt-4 text-xl text-stone-600">
              {listing.city}, {listing.state} {listing.zip_code}
            </p>
          </div>
        </div>
      </section>

      <ListingOverview listing={listing} />
      <ListingDescription listing={listing} />

      {galleryImages.length > 0 && <BentoGallery images={galleryImages} />}

      <ContactCTA listingId={listing.id} listingAddress={formatAddress(listing)} />

      {nextListing && (
        <NextPropertySection nextListing={nextListing} coverImage={nextListingCoverImage} />
      )}
    </main>
  );
}
