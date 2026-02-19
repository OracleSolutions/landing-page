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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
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
              <span className="gradient-text">AI-enabled</span>
              <span className="text-[#154360]"> Creative Design Specialists for Growing </span>
              <span className="gradient-text">B2B, B2C companies & Startups</span>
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
          </div>

          {/* Right - Contact Form */}
          <div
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
