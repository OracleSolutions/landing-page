import { useState } from 'react';
import { ArrowRight, Zap, CheckCircle2, Loader2 } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HERO_BG_IMAGE = "https://images.unsplash.com/photo-1758873268877-3cd8ed329ed8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMGFnZW5jeSUyMHdvcmtzcGFjZXxlbnwwfHx8fDE3NzEzOTI5OTR8MA&ixlib=rb-4.1.0&q=85";

export const HeroSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      setIsSubmitted(true);
      toast.success('Thank you! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="min-h-screen pt-20 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, rgba(232,246,252,0.95) 0%, rgba(212,237,247,0.9) 25%, rgba(192,228,242,0.85) 50%, rgba(169,216,236,0.9) 75%, rgba(147,206,230,0.95) 100%), url(${HERO_BG_IMAGE})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* AI Effects - Neural grid + Floating particles + Aurora */}
      <div className="ai-grid" />
      <div className="ai-aurora" />
      <div className="ai-particles">
        <div className="dot" style={{ left: '5%', top: '50%' }} />
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
      </div>
      <div className="ai-scanline" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2980B9]/10 border border-[#2980B9]/20">
              <Zap className="w-4 h-4 text-[#2980B9]" />
              <span className="text-sm text-[#1A5276] font-medium">Your Execution Velocity Partner</span>
            </div>

            {/* Headline */}
            <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-[#154360]">Creative Design Agency for </span>
              <span className="gradient-text">Growing Brands</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl font-bold text-[#154360] max-w-xl leading-relaxed">
              Packaging, Branding, Marketplace Creatives & Retail Design — Delivered Fast.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                <span className="text-[#1A5276] text-base">AI-Enabled Speed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                <span className="text-[#1A5276] text-base">Cost-Efficient</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                <span className="text-[#1A5276] text-base">Fast Turnaround</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-4">
              <div>
                <div className="stat-number">50+</div>
                <div className="text-[#5D6D7E] text-sm mt-1">Happy Clients</div>
              </div>
              <div>
                <div className="stat-number">200+</div>
                <div className="text-[#5D6D7E] text-sm mt-1">Projects Delivered</div>
              </div>
              <div>
                <div className="stat-number">98%</div>
                <div className="text-[#5D6D7E] text-sm mt-1">Client Satisfaction</div>
              </div>
            </div>

            {/* Quick CTA Buttons - Above the Fold */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="tel:+917045143481"
                className="flex items-center justify-center gap-3 bg-[#2980B9] hover:bg-[#1A5276] text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                data-testid="cta-call-btn"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/917045143400?text=Hi%2C%20I'm%20interested%20in%20your%20creative%20design%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                data-testid="cta-whatsapp-btn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
            {/* Portfolio Button */}
            <a
              href="https://oracledesignsolutions.com/Portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#154360] hover:bg-[#0E2F44] text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg w-full"
              data-testid="cta-portfolio-btn"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Explore Our Work
            </a>
          </div>
          <div
            id="contact-form"
            className="glass rounded-3xl p-8 lg:p-10 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="space-y-6">
              <div>
                <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-2">
                  Book a 15-Min Strategy Call
                </h2>
                <p className="text-[#5D6D7E] text-base">
                  Tell us about your project and we'll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4" data-testid="success-message">
                  <div className="w-16 h-16 rounded-full bg-[#27AE60]/20 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#27AE60]" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold text-[#154360]">Message Sent!</h3>
                  <p className="text-[#5D6D7E]">We'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input w-full h-12 px-4"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input w-full h-12 px-4"
                      data-testid="input-email"
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input w-full h-12 px-4"
                      data-testid="input-phone"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-input w-full min-h-[100px] px-4 py-3 resize-none"
                      data-testid="input-message"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full h-12 text-base"
                    data-testid="submit-btn"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send Message
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements - Blue theme */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#5DADE2]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#2980B9]/15 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};
