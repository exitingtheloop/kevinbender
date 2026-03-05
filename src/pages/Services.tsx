import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, TrendingUp, LineChart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function HeroSplit() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="relative flex items-center bg-stone-100 px-8 md:px-16 lg:px-20 py-32 lg:py-0">
        <div className="max-w-xl">
          <span
            className={`text-xs tracking-[0.3em] uppercase text-stone-500 fade-in-element ${isVisible ? 'is-visible' : ''}`}
          >
            Services
          </span>
          <h1
            className={`mt-6 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-[1.05] text-stone-900 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
          >
            Expertise
            <br />
            <span className="text-stone-400">that delivers</span>
            <br />
            results
          </h1>
          <p
            className={`mt-8 text-lg text-stone-600 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}
          >
            Whether buying, selling, or investing, you deserve guidance that's
            both strategic and personal. I bring market expertise and genuine
            care to every transaction.
          </p>
          <div className={`mt-10 fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center gap-2"
            >
              Let's Talk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative h-[50vh] lg:h-auto">
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Elegant home interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

function ServiceCards() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const services = [
    {
      icon: Home,
      label: 'Buyers',
      title: 'Find Your Home',
      description: 'From first showing to closing day, I guide you through every step of the home buying journey.',
      link: '#buyers',
    },
    {
      icon: TrendingUp,
      label: 'Sellers',
      title: 'Maximize Your Sale',
      description: 'Strategic pricing, professional marketing, and skilled negotiation to get you top dollar.',
      link: '#sellers',
    },
    {
      icon: LineChart,
      label: 'Investors',
      title: 'Grow Your Portfolio',
      description: 'Market analysis and investment strategy to help you build wealth through real estate.',
      link: '#investors',
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <a
              key={service.label}
              href={service.link}
              className={`group relative bg-white p-8 lg:p-10 border border-stone-200 hover:border-stone-400 transition-all duration-500 fade-in-element ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <service.icon className="w-8 h-8 text-stone-300 group-hover:text-stone-500 transition-colors duration-300" />
              <span className="block mt-6 text-xs tracking-[0.2em] uppercase text-stone-400">
                {service.label}
              </span>
              <h3 className="mt-2 text-2xl lg:text-3xl font-serif text-stone-900 group-hover:text-stone-700 transition-colors">
                {service.title}
              </h3>
              <p className="mt-4 text-stone-500 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-stone-400 group-hover:text-stone-600 transition-colors">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuyerServices() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const features = [
    'Personalized property search based on your criteria',
    'Access to MLS listings and off-market opportunities',
    'Comprehensive market analysis and pricing guidance',
    'Expert contract negotiation and terms review',
    'Coordination of inspections and appraisals',
    'Guidance through closing and beyond',
  ];

  return (
    <section id="buyers" ref={ref} className="py-24 md:py-40 bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className={`aspect-[4/3] relative fade-in-element ${isVisible ? 'is-visible' : ''}`}>
              <img
                src="https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Beautiful home exterior"
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-40 md:h-40 bg-stone-100 flex items-center justify-center">
                <span className="text-4xl md:text-5xl font-serif text-stone-300">01</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <span
              className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}
            >
              For Buyers
            </span>
            <h2
              className={`mt-4 text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-tight fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
            >
              Your home search, simplified
            </h2>
            <p
              className={`mt-6 text-lg text-stone-600 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}
            >
              Finding the right home takes more than scrolling listings. It requires
              understanding your lifestyle, anticipating your needs, and recognizing
              value in a competitive market.
            </p>

            <ul className={`mt-8 space-y-3 fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-stone-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 mt-2 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SellerServices() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const stats = [
    { value: '98%', label: 'List-to-sale ratio' },
    { value: '21', label: 'Average days on market' },
    { value: '100+', label: 'Homes sold' },
  ];

  return (
    <section id="sellers" ref={ref} className="py-24 md:py-40 bg-stone-950">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span
              className={`text-xs tracking-[0.3em] uppercase text-stone-500 fade-in-element ${isVisible ? 'is-visible' : ''}`}
            >
              For Sellers
            </span>
            <h2
              className={`mt-4 text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
            >
              Sell with strategy, not stress
            </h2>
            <p
              className={`mt-6 text-lg text-stone-400 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}
            >
              Your home deserves more than a sign in the yard. I combine data-driven
              pricing, professional presentation, and targeted marketing to attract
              qualified buyers and maximize your return.
            </p>

            <div className={`mt-12 grid grid-cols-3 gap-8 fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="text-3xl md:text-4xl font-serif text-white">{stat.value}</span>
                  <p className="mt-2 text-sm text-stone-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className={`mt-12 fade-in-element stagger-4 ${isVisible ? 'is-visible' : ''}`}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-white text-sm tracking-widest uppercase border-b border-white/30 pb-1 hover:border-white transition-colors duration-300 group"
              >
                <span>Request a Valuation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className={`space-y-6 fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
            {[
              { title: 'Market Analysis', desc: 'Comprehensive pricing strategy based on comparable sales, market trends, and your timeline.' },
              { title: 'Property Preparation', desc: 'Staging guidance, photography, and presentation that highlights your home\'s best features.' },
              { title: 'Strategic Marketing', desc: 'Targeted advertising, MLS exposure, and network outreach to qualified buyers.' },
              { title: 'Negotiation & Closing', desc: 'Skilled advocacy through offers, inspections, and the final transaction.' },
            ].map((item, index) => (
              <div
                key={item.title}
                className="border-l border-stone-700 pl-6 py-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestorServices() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="investors" ref={ref} className="py-24 md:py-40 bg-stone-100">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span
            className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}
          >
            For Investors
          </span>
          <h2
            className={`mt-4 text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-tight fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
          >
            Build wealth through real estate
          </h2>
          <p
            className={`mt-6 text-lg text-stone-600 leading-relaxed fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}
          >
            From your first rental property to a diversified portfolio, I provide the
            market intelligence and strategic guidance you need to make confident
            investment decisions.
          </p>
        </div>

        <div className={`mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 fade-in-element stagger-3 ${isVisible ? 'is-visible' : ''}`}>
          {[
            { number: '01', title: 'Investment Analysis', desc: 'Evaluate ROI, cash flow, and appreciation potential.' },
            { number: '02', title: 'Market Research', desc: 'Identify emerging opportunities and growth areas.' },
            { number: '03', title: 'Portfolio Strategy', desc: 'Diversify holdings to balance risk and return.' },
            { number: '04', title: '1031 Exchanges', desc: 'Navigate tax-deferred strategies effectively.' },
          ].map((item, index) => (
            <div
              key={item.number}
              className="bg-white p-8"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="text-5xl font-serif font-thin text-stone-200">{item.number}</span>
              <h3 className="mt-4 text-lg font-medium text-stone-900">{item.title}</h3>
              <p className="mt-2 text-stone-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessTimeline() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const steps = [
    { title: 'Initial Consultation', desc: 'We discuss your goals, timeline, and what success looks like for you.' },
    { title: 'Strategy Development', desc: 'I create a customized plan tailored to your specific situation and market conditions.' },
    { title: 'Active Execution', desc: 'Whether searching properties or marketing your home, I work proactively on your behalf.' },
    { title: 'Successful Closing', desc: 'Expert guidance through negotiations, due diligence, and the final transaction.' },
  ];

  return (
    <section ref={ref} className="py-24 md:py-40 bg-white">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            className={`text-xs tracking-[0.3em] uppercase text-stone-400 fade-in-element ${isVisible ? 'is-visible' : ''}`}
          >
            The Process
          </span>
          <h2
            className={`mt-4 text-3xl md:text-4xl font-serif text-stone-900 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
          >
            How we work together
          </h2>
        </div>

        <div className={`relative fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-stone-200" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="hidden md:flex w-4 h-4 rounded-full bg-stone-900 mx-auto mb-8 relative z-10" />
                <div className="text-center md:text-left">
                  <span className="text-xs text-stone-400 tracking-wider">Step {index + 1}</span>
                  <h3 className="mt-2 text-lg font-medium text-stone-900">{step.title}</h3>
                  <p className="mt-2 text-stone-500 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-24 md:py-32 bg-stone-900">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className={`text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight fade-in-element ${isVisible ? 'is-visible' : ''}`}
            >
              Ready to get started?
            </h2>
            <p
              className={`mt-6 text-lg text-stone-400 fade-in-element stagger-1 ${isVisible ? 'is-visible' : ''}`}
            >
              Every real estate journey begins with a conversation. Let's discuss
              your goals and how I can help you achieve them.
            </p>
          </div>
          <div className={`flex flex-col sm:flex-row gap-4 lg:justify-end fade-in-element stagger-2 ${isVisible ? 'is-visible' : ''}`}>
            <Link
              to="/contact"
              className="btn-primary bg-white text-stone-900 hover:bg-stone-100"
            >
              Schedule a Consultation
            </Link>
            <Link
              to="/listings"
              className="btn-outline border-stone-700 text-white hover:bg-white hover:text-stone-900 hover:border-white"
            >
              View Listings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  useEffect(() => {
    document.title = 'Services | Kevin Bender REALTOR';
  }, []);

  return (
    <main>
      <HeroSplit />
      <BuyerServices />
      <SellerServices />
      <ProcessTimeline />
      <ClosingCTA />
    </main>
  );
}
