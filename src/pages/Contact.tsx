import { useState, useEffect } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { SocialIcons } from '../components/ui/SocialIcons';

// ============================================
// SECTION 1: Hero Section
// ============================================
function ContactHero() {
  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-stone-50">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-end">
          {/* Main headline */}
          <div className="lg:col-span-8">
            <span className="text-overline mb-6 block">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-stone-900">
              Let's start a
              <br />
              <span className="italic font-light">conversation</span>
            </h1>
          </div>
          {/* Supporting text */}
          <div className="lg:col-span-4">
            <p className="text-lg text-stone-600 leading-relaxed">
              Ready to find your dream home or sell your property? I'd love to hear from you and discuss how I can help achieve your real estate goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 2: Contact Form (Main Section)
// ============================================
function ContactForm() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    timeline: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Track which field is focused for floating label animation
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call - replace with actual submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // ========== SUCCESS STATE ==========
  if (isSubmitted) {
    return (
      <section className="py-24 md:py-32 bg-stone-900">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success icon */}
            <div className="w-16 h-16 border border-stone-100/30 rounded-full flex items-center justify-center mx-auto mb-8">
              <ArrowRight className="w-6 h-6 text-stone-100" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
              Thank you for reaching out
            </h2>
            <p className="text-lg text-stone-400 leading-relaxed">
              I've received your message and will be in touch within 24 hours to discuss how I can help you.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ========== FORM STATE ==========
  return (
    <section className="py-20 md:py-28 bg-stone-900">
      <div className="container-wide">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 fade-in-element ${isVisible ? 'is-visible' : ''}`}
        >
          {/* ===== LEFT COLUMN: Contact Info ===== */}
          <div>
            <span className="text-overline text-stone-500 mb-6 block">Contact</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-8 leading-tight">
              Let's discuss your goals
            </h2>
            <p className="text-stone-400 leading-relaxed mb-12 max-w-md">
              Whether you're buying, selling, or just exploring your options, I'm here to provide expert guidance every step of the way.
            </p>

            {/* Contact details */}
            <div className="space-y-8 border-t border-stone-800 pt-12">
              <div className="group">
                <span className="text-xs uppercase tracking-widest text-stone-600 mb-2 block">Office</span>
                <p className="text-white group-hover:text-stone-300 transition-colors">
                  Newport Beach, CA 92660
                </p>
              </div>

              <div className="group">
                <span className="text-xs uppercase tracking-widest text-stone-600 mb-2 block">Email</span>
                <a
                  href="mailto:hello@example.com"
                  className="text-white hover:text-stone-300 transition-colors"
                >
                  hello@example.com
                </a>
              </div>

              <div className="group">
                <span className="text-xs uppercase tracking-widest text-stone-600 mb-2 block">Phone</span>
                <a
                  href="tel:+19495551234"
                  className="text-white hover:text-stone-300 transition-colors"
                >
                  (949) 555-1234
                </a>
              </div>

              <div className="group">
                <span className="text-xs uppercase tracking-widest text-stone-600 mb-2 block">Availability</span>
                <p className="text-white">
                  Monday - Saturday<br />
                  9:00 AM - 7:00 PM
                </p>
              </div>

              <div className="group pt-4">
                <span className="text-xs uppercase tracking-widest text-stone-600 mb-4 block">Follow Me</span>
                <SocialIcons variant="light" iconClassName="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* ===== RIGHT COLUMN: The Form ===== */}
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Row 1: Name & Email (2 columns on md+) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* NAME FIELD - Floating Label */}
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
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                />
              </div>

              {/* EMAIL FIELD - Floating Label */}
              <div className="relative">
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'email' || formData.email
                      ? '-top-6 text-xs text-stone-500'
                      : 'top-4 text-stone-500'
                  }`}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                />
              </div>

              {/* PHONE FIELD - Floating Label */}
              <div className="relative">
                <label
                  htmlFor="phone"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'phone' || formData.phone
                      ? '-top-6 text-xs text-stone-500'
                      : 'top-4 text-stone-500'
                  }`}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300"
                />
              </div>

              {/* INQUIRY TYPE - Select Dropdown */}
              <div className="relative">
                <label
                  htmlFor="inquiryType"
                  className="absolute left-0 -top-6 text-xs text-stone-500 pointer-events-none"
                >
                  I'm Interested In
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-stone-900">Select an option</option>
                  <option value="buying" className="bg-stone-900">Buying a Home</option>
                  <option value="selling" className="bg-stone-900">Selling My Home</option>
                  <option value="both" className="bg-stone-900">Buying & Selling</option>
                  <option value="investment" className="bg-stone-900">Investment Property</option>
                  <option value="consultation" className="bg-stone-900">General Consultation</option>
                </select>
              </div>
            </div>

            {/* TIMELINE - Select Dropdown (Full Width) */}
            <div className="relative">
              <label
                htmlFor="timeline"
                className="absolute left-0 -top-6 text-xs text-stone-500 pointer-events-none"
              >
                Timeline
              </label>
              <select
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" className="bg-stone-900">When are you looking to move?</option>
                <option value="asap" className="bg-stone-900">As soon as possible</option>
                <option value="1-3months" className="bg-stone-900">1-3 months</option>
                <option value="3-6months" className="bg-stone-900">3-6 months</option>
                <option value="6-12months" className="bg-stone-900">6-12 months</option>
                <option value="exploring" className="bg-stone-900">Just exploring options</option>
              </select>
            </div>

            {/* MESSAGE FIELD - Floating Label Textarea */}
            <div className="relative">
              <label
                htmlFor="message"
                className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                  focusedField === 'message' || formData.message
                    ? '-top-6 text-xs text-stone-500'
                    : 'top-4 text-stone-500'
                }`}
              >
                Tell me about what you're looking for
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                rows={4}
                className="w-full px-0 py-4 border-0 border-b border-stone-700 bg-transparent text-white focus:border-white focus:ring-0 transition-colors duration-300 resize-none"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex items-center gap-4 text-white border border-white px-8 py-4 hover:bg-white hover:text-stone-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-sm uppercase tracking-widest">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 3: Calendly Section
// ============================================
function CalendlySection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <section className="py-20 md:py-28 bg-stone-50">
      <div className="container-wide">
        <div
          ref={ref}
          className={`fade-in-element ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <span className="text-overline mb-6 block">Schedule a Meeting</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 mb-6 leading-tight">
                Book a time that works for you
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8 max-w-md">
                Prefer to schedule a specific time? Use my calendar to book a consultation
                at your convenience. I offer both in-person meetings and virtual consultations.
              </p>
              <div className="flex items-center gap-3 text-stone-500">
                <Calendar className="w-5 h-5" />
                <span className="text-sm">30-minute consultation</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden min-h-[500px]">
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com"
                style={{ minWidth: '320px', height: '500px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 4: Location Section
// ============================================
function LocationSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="bg-stone-50">
      <div
        ref={ref}
        className={`fade-in-element ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image */}
          <div className="aspect-square lg:aspect-auto">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"
              alt="Modern office interior"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Content */}
          <div className="flex items-center p-12 md:p-16 lg:p-24">
            <div>
              <span className="text-overline mb-6 block">Office Location</span>
              <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
                Visit me in Newport Beach
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8 max-w-md">
                Stop by my office to discuss your real estate goals in person. I'm happy to meet over coffee and explore how I can help you find your perfect home or sell your property for top dollar.
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-stone-900 hover:text-stone-600 transition-colors"
              >
                <span className="text-sm uppercase tracking-widest">Get Directions</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// MAIN CONTACT PAGE COMPONENT
// ============================================
export function Contact() {
  return (
    <main>
      <ContactHero />
      <ContactForm />
      <CalendlySection />
      <LocationSection />
    </main>
  );
}