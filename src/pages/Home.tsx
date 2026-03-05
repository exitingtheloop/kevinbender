import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FitWidthHeading } from '../components/ui/FitWidthHeading';
import { SocialIcons } from '../components/ui/SocialIcons';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useFeaturedListings } from '../hooks/useListings';
import { getCoverImage, formatPrice } from '../services/listings';
import { submitContactRequest } from '../services/listings';

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

function HeroSection() {
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          src="https://s3.us-west-1.wasabisys.com/kevinbender/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-warm-50/80" />
      </div>
      <div className="container-wide relative z-10 pt-32 flex flex-col items-center text-center">
        <span
          className={`mt-3 text-sm md:text-base font-light tracking-[0.25em] uppercase text-stone-500 transition-all duration-700 delay-100 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          REALTOR | eXp Realty
        </span>
        {/*<h1
          className={`text-5xl md:text-7xl lg:text-8xl heading-display text-stone-900 transition-all duration-700 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          KEVIN BENDER
        </h1>*/}
        
        <div
          className={`mt-12 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-200 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link to="/listings" className="btn-primary">
            View Listings
          </Link>
          <Link to="/contact" className="btn-outline">
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

function AboutPreviewSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-24 md:py-32 bg-warm-50">
      <div className="container-wide">
        <FitWidthHeading text="KEVIN BENDER" className="mb-20 md:mb-28" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <span className={`text-overline fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              Southern California Realtor
            </span>
            <h2 className={`heading-section mt-4 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              Guide with expertise.<br />
              Deliver with integrity.
            </h2>
          </div>
          <div>
            <p className={`text-lg text-stone-600 leading-relaxed fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              Every real estate journey begins with a question: how can I help you
              find the perfect place to call home? As Southern California's dedicated
              realtor, I believe the answer lies at the intersection of market
              expertise, personalized service, and unwavering commitment to your goals.
            </p>
            <p className={`mt-6 text-lg text-stone-600 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              With over a decade of experience, I approach each transaction as a
              collaboration, listening carefully to understand your needs, your
              timeline, and where you want your next chapter to take you. From
              first-time buyers in Irvine to luxury homes in Newport Beach, I bring
              the same dedication to every client.
            </p>
            <Link
              to="/about"
              className={`mt-8 inline-flex items-center gap-2 text-stone-900 font-medium link-underline fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}
            >
              Learn about my approach
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedListingsSection() {
  const cardsSectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { listings, loading } = useFeaturedListings(5);

  useEffect(() => {
    if (loading || listings.length === 0) return;
    if (!window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    const cardsSection = cardsSectionRef.current;
    const cards = cardsRef.current.filter((card): card is HTMLDivElement => card !== null);

    if (!cardsSection || cards.length === 0) return;

    ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());

    const timeoutId = setTimeout(() => {
      ScrollTrigger.refresh();

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: cardsSection,
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          scrub: true,
        });

        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0,
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
    };
  }, [listings, loading]);

  if (loading) {
    return (
      <section className="relative">
        <div className="py-10 md:py-10 bg-stone-950">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="h-3 bg-stone-700 w-24 mb-4" />
              <div className="h-10 bg-stone-700 w-64" />
            </div>
          </div>
        </div>
        <div className="h-screen bg-stone-900 animate-pulse" />
      </section>
    );
  }

  return (
    <section className="relative">
      <div className="py-10 md:py-10 bg-stone-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-xs font-medium tracking-widest uppercase text-stone-400">
            Featured Properties
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-white mt-4">
            Latest Listings
          </h2>
        </div>
      </div>

      <div ref={cardsSectionRef} className="relative pb-32 bg-stone-900">
        {listings.map((listing, index) => (
          <div
            key={listing.id}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className="h-screen flex items-center justify-center relative bg-cover bg-center"
            style={{
              zIndex: index + 10,
              backgroundImage: `url('${getCoverImage(listing)}')`,
            }}
          >
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 px-6 text-center">
              <p className="text-sm tracking-widest text-white/70 uppercase mb-3">
                {listing.city} · {formatPrice(listing.price)}
              </p>

              <h3 className="text-4xl lg:text-5xl xl:text-6xl font-serif text-white mb-8">
                {listing.address}
              </h3>

              <Link
                to={`/listings/${listing.slug}`}
                className="inline-block px-8 py-3 border-2 border-white bg-transparent text-white hover:bg-white hover:text-stone-900 transition-all duration-300 text-sm tracking-wider uppercase"
              >
                View Property
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesPreviewSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const services = [
    {
      title: 'Buyer Representation',
      description: 'Navigate the competitive SoCal market with expert guidance, from home search and neighborhood analysis to offer strategy and closing.',
    },
    {
      title: 'Seller Representation',
      description: 'Maximize your property value with strategic pricing, professional staging, targeted marketing, and skilled negotiation to achieve the best outcome.',
    },
    {
      title: 'Investment Properties',
      description: 'Build long-term wealth through real estate with data-driven analysis, ROI projections, and access to off-market opportunities across Southern California.',
    },
    {
      title: 'Market Analysis',
      description: 'Make informed decisions with comprehensive market reports, neighborhood trends, and personalized insights tailored to your real estate goals.',
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-stone-950 text-warm-50">
      <div className="container-wide">
        <div className="mb-16 md:mb-20">
          <span className={`text-overline text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
            Real Estate Services
          </span>
          <h2 className={`heading-section mt-4 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
            What I Do
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 md:gap-y-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`pb-8 border-b border-stone-800 fade-in-element stagger-${index + 2} ${isVisible ? 'is-visible' : ''}`}
            >
              <h3 className="text-xl md:text-2xl font-serif mb-4">{service.title}</h3>
              <p className="text-stone-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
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
    });

    setIsSubmitting(false);
    if (success) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-stone-900/90" />
      </div>
      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className={`text-overline text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              Get Started
            </span>
            <h2 className={`heading-section text-white mt-4 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              Ready to Make Your Move?
            </h2>
            <p className={`mt-6 text-lg text-stone-300 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              Whether you're buying, selling, or just exploring your options,
              I'm here to help. Let's start a conversation about your real estate goals.
            </p>
          </div>

          <div className={`fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
            {isSubmitted ? (
              <div className="text-center py-12">
                <h3 className="text-2xl font-serif text-white mb-4">Thank You!</h3>
                <p className="text-stone-300">I'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'name' || formData.name
                        ? '-top-6 text-xs text-stone-400'
                        : 'top-4 text-stone-400'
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
                        ? '-top-6 text-xs text-stone-400'
                        : 'top-4 text-stone-400'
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
                        ? '-top-6 text-xs text-stone-400'
                        : 'top-4 text-stone-400'
                    }`}
                  >
                    Phone (optional)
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
                        ? '-top-6 text-xs text-stone-400'
                        : 'top-4 text-stone-400'
                    }`}
                  >
                    Message (optional)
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
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  useEffect(() => {
    document.title = 'Kevin Bender | REALTOR - Southern California Real Estate';
  }, []);

  return (
    <main>
      <HeroSection />
      <AboutPreviewSection />
      <ServicesPreviewSection />
      <FeaturedListingsSection />
      <CTASection />
    </main>
  );
}
