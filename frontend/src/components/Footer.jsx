import { Sparkles, Mail, Phone, MapPin, ArrowUpRight, Linkedin, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer data-testid="footer" className="bg-[#030712] border-t border-white/5">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div 
          className="rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%), url(https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-[#030712]/80 backdrop-blur-sm" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Ready to <span className="gradient-text">Accelerate</span> Your Brand?
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Let's discuss how Oracle Solutions can help your business move faster and look sharper.
            </p>
            <button
              onClick={() => scrollToSection('hero')}
              className="btn-primary inline-flex items-center gap-2 text-lg mt-4"
              data-testid="footer-cta-btn"
            >
              Start Your Project
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-outfit text-xl font-bold text-white">
                Oracle Solutions
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your execution velocity partner. Quality creative solutions for startups, 
              MSMEs, and growing businesses.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600/20 hover:border-violet-500/30 transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="w-4 h-4 text-slate-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600/20 hover:border-violet-500/30 transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-4 h-4 text-slate-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600/20 hover:border-violet-500/30 transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-outfit font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Services', 'Why Us', 'Process', 'Testimonials'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                    className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                    data-testid={`footer-link-${item.toLowerCase().replace(' ', '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-outfit font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-4">
              {[
                'Packaging Design',
                'E-commerce Creatives',
                'Brand Identity',
                'Website Design',
                'AI Visualisation',
              ].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-outfit font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@oraclesolutions.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-violet-400 text-sm transition-colors"
                  data-testid="footer-email"
                >
                  <Mail className="w-4 h-4" />
                  hello@oraclesolutions.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-slate-400 hover:text-violet-400 text-sm transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Mumbai, Maharashtra, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider my-12" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} Oracle Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-400 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
