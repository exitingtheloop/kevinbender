import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState, useEffect } from 'react';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { SocialIcons } from '../components/ui/SocialIcons';

const EXPERTISE_TEXT_1 = "With over 15 years of experience in Southern California real estate, I've helped hundreds of families find their dream homes. From coastal properties in Newport Beach to family estates in Irvine, I understand the unique character and value of every neighborhood I serve.";

const EXPERTISE_TEXT_2 = "My deep roots in Southern California mean I know the local market trends, the best school districts, and the hidden gems that make each community special. Whether you're buying your first home or selling a luxury estate, my expertise ensures you get the best possible outcome.";

function HeroMagazine() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury home exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-50/80 via-stone-50/60 to-stone-50" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-end pb-20 md:pb-32">
        <div className="container-wide">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-10">
              <span
                className={`inline-block text-xs tracking-[0.3em] uppercase text-stone-600 mb-6 fade-in-element ${isVisible ? 'is-visible' : ''}`}
              >
                Your Trusted Real Estate Partner
              </span>
              <h1
                className={`text-[12vw] md:text-[10vw] lg:text-[8vw] font-serif font-medium leading-[0.9] tracking-tight text-stone-950 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
              >
                Finding
                <br />
                <span className="text-stone-400">Your Perfect</span>
                <br />
                Home
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 md:right-16 z-20">
        <div className="flex items-center gap-3 text-stone-500">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-stone-400/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function ManifestoSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-32 md:py-48 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 lg:gap-16">
          <div className="col-span-12 lg:col-span-2">
            <span
              className={`text-overline fade-in-element ${isVisible ? 'is-visible' : ''}`}
            >
              My Philosophy
            </span>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <h2
              className={`text-3xl md:text-4xl lg:text-5xl font-serif leading-[1.2] text-stone-900 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
            >
              I believe that finding a home is not merely about properties,
              but about the{' '}
              <span className="text-stone-400">dreams they hold</span> and
              the <span className="text-stone-400">futures they shape</span>.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpertiseSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-24 md:py-40 bg-stone-950 overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5">
            <span
              className={`text-xs tracking-[0.3em] uppercase text-stone-500 fade-in-element ${isVisible ? 'is-visible' : ''}`}
            >
              Southern California
            </span>
            <h2
              className={`mt-6 text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-[1.05] fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
            >
              Local Expertise,
              <br />
              <span className="text-stone-500">Global Standards</span>
            </h2>

            <div className={`mt-12 flex flex-wrap gap-x-12 gap-y-6 fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              <div>
                <span className="text-5xl md:text-6xl font-serif text-white">15+</span>
                <p className="mt-1 text-xs tracking-widest uppercase text-stone-500">Years Experience</p>
              </div>
              <div>
                <span className="text-5xl md:text-6xl font-serif text-white">500+</span>
                <p className="mt-1 text-xs tracking-widest uppercase text-stone-500">Homes Sold</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-8">
            <p className="text-lg md:text-xl text-white leading-relaxed">
              <ScrollRevealText
                text={EXPERTISE_TEXT_1}
                baseOpacity={0.1}
                staggerFactor={0.5}
              />
            </p>
            <p className="text-lg md:text-xl text-white leading-relaxed">
              <ScrollRevealText
                text={EXPERTISE_TEXT_2}
                baseOpacity={0.1}
                staggerFactor={0.5}
              />
            </p>
            <div className={`pt-8 fade-in-element stagger-4 ${isVisible ? 'is-visible' : ''}`}>
              <p className="text-sm text-stone-500 tracking-wide">
                Serving Newport Beach, Laguna Beach, Irvine, Costa Mesa, Huntington Beach,
                Dana Point, San Clemente, Tustin, and communities throughout SoCal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesGrid() {
  const { ref } = useScrollAnimation<HTMLElement>();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const values = [
    {
      number: '01',
      title: 'Client-First Approach',
      description:
        "Your goals drive every decision. I never push properties that don't fit your needs, but always guide you toward the best opportunities.",
    },
    {
      number: '02',
      title: 'Market Expertise',
      description:
        "Deep knowledge of local markets, pricing trends, and neighborhood dynamics. I provide insights that give you a competitive edge.",
    },
    {
      number: '03',
      title: 'Transparent Communication',
      description:
        'No surprises, no hidden agendas. I keep you informed at every step with honest, straightforward guidance.',
    },
    {
      number: '04',
      title: 'Results That Last',
      description:
        'I measure success by your satisfaction years after the sale. Building relationships, not just closing deals.',
    },
  ];

  return (
    <section ref={ref} className="py-32 md:py-48 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 lg:col-span-6">
            <span
              className={`text-overline transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              My Values
            </span>
            <h2
              className={`mt-4 text-4xl md:text-5xl font-serif text-stone-900 leading-tight transition-all duration-700 delay-100 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              What guides every interaction
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-200">
          {values.map((value, index) => (
            <div
              key={value.number}
              className={`bg-stone-50 p-8 md:p-12 lg:p-16 transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <span className="text-7xl md:text-8xl font-serif font-thin text-stone-200">
                {value.number}
              </span>
              <h3 className="mt-4 text-2xl md:text-3xl font-serif text-stone-900">
                {value.title}
              </h3>
              <p className="mt-4 text-stone-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { ref } = useScrollAnimation<HTMLElement>();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    { phase: 'Initial Consultation', description: 'Understanding your goals, timeline, and preferences.' },
    { phase: 'Market Analysis', description: 'Comprehensive research on properties and pricing.' },
    { phase: 'Property Tours', description: 'Curated viewings of homes that match your criteria.' },
    { phase: 'Negotiation', description: 'Expert representation to get you the best terms.' },
    { phase: 'Due Diligence', description: 'Thorough inspections and documentation review.' },
    { phase: 'Closing', description: 'Smooth transaction management to the finish line.' },
  ];

  return (
    <section ref={ref} className="py-32 md:py-48 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-20 md:mb-28">
          <div className="col-span-12 lg:col-span-5">
            <span
              className={`text-overline transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              My Process
            </span>
            <h2
              className={`mt-4 text-4xl md:text-5xl font-serif text-stone-900 leading-tight transition-all duration-700 delay-100 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              From first meeting to closing day
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 flex items-end">
            <p
              className={`text-lg text-stone-600 transition-all duration-700 delay-200 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Every successful transaction follows a proven path. My approach has been refined
              through hundreds of deals and countless happy clients.
            </p>
          </div>
        </div>

        <div
          className={`mb-6 transition-all duration-700 delay-200 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <span className="text-xs tracking-[0.2em] uppercase text-stone-400">The Journey</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone-200 mb-16">
          {steps.map((step, index) => {
            const isInverted = index === 0 || index === 2 || index === 4;
            return (
              <div
                key={step.phase}
                className={`p-5 md:p-8 transition-all duration-700 bg-stone-50 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${300 + index * 60}ms` }}
              >
                <div className="flex items-baseline gap-4 md:block">
                  <span className={`text-3xl md:text-4xl font-serif 'text-stone-400'`}>
                    {index + 1}
                  </span>
                  <h3 className={`text-lg md:text-xl font-serif md:mt-3 text-stone-900`}>
                    {step.phase}
                  </h3>
                </div>
                <p className={`mt-2 text-sm leading-relaxed text-stone-500`}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className={`bg-white border border-stone-300 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-16 transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '700ms' }}
        >
          <div>
            <span className="text-xs tracking-[0.25em] uppercase text-stone-500 block mb-2">
              Ready to Start?
            </span>
            <p className="text-stone-600 leading-relaxed">
              Whether you're buying, selling, or just exploring options, I'm here to help you navigate the market with confidence.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-stone-600 text-white px-6 py-3 text-xs uppercase tracking-widest font-medium hover:bg-stone-800 transition-colors duration-300 whitespace-nowrap group flex-shrink-0"
          >
            <span>Schedule Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <Link
          to="/contact"
          className={`w-full inline-flex items-center justify-center gap-2 bg-stone-950 text-white px-6 py-3 mt-10 text-xs uppercase tracking-widest font-medium hover:bg-stone-800 transition-colors duration-300 group ${isMounted ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: '900ms' }}
        >
          <span>Get In Touch</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}

function ClosingStatement() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="relative py-40 md:py-56 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"
          alt="Beautiful home interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/80" />
      </div>

      <div className="container-wide relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] fade-in-element ${isVisible ? 'is-visible' : ''}`}
          >
            Let's connect
          </h2>
          <p
            className={`mt-8 text-lg md:text-xl text-stone-300 max-w-2xl mx-auto fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
          >
            Every successful home journey begins with a conversation. Let's discuss
            your real estate goals.
          </p>
          <div
            className={`mt-12 flex flex-col sm:flex-row gap-4 justify-center fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}
          >
            <Link
              to="/contact"
              className="btn-primary bg-white text-stone-950 hover:bg-stone-100"
            >
              Contact Me
            </Link>
            <Link
              to="/listings"
              className="btn-outline border-white/30 text-white hover:bg-white hover:text-stone-950"
            >
              View Listings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <main>
      <HeroMagazine />
      <ManifestoSection />
      <ExpertiseSection />
      {/* <ValuesGrid />*/}
      <ProcessSection />
      <ClosingStatement />
    </main>
  );
}
