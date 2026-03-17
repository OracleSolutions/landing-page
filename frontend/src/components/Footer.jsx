import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/1ox7n70b_logo%20white%404x.png";

// WhatsApp SVG Icon component
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer data-testid="footer" className="bg-[#154360] border-t border-[#1A5276]">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div 
          className="rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, rgba(93,173,226,0.2) 0%, rgba(41,128,185,0.15) 100%), url(https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-[#154360]/85 backdrop-blur-sm" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Ready to <span className="text-[#5DADE2]">Strengthen</span> Your Brand Presence?
            </h2>
            <p className="text-[#A9D8EC] text-lg max-w-2xl mx-auto">
              Let's discuss how Oracle Solutions can deliver sharper design, faster execution, and meaningful brand impact.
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
            <div className="flex items-center">
              <img 
                src={LOGO_URL} 
                alt="Oracle Solutions" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-[#A9D8EC] text-base leading-relaxed">
              Your execution velocity partner. Engineering the future of design for growing businesses. We combine generative AI with human curation to provide startups and MSMEs with a competitive creative edge at scale-up speed.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A5276] border border-[#2980B9]/30 flex items-center justify-center hover:bg-[#2980B9]/30 hover:border-[#5DADE2]/50 transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="w-4 h-4 text-[#A9D8EC]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A5276] border border-[#2980B9]/30 flex items-center justify-center hover:bg-[#2980B9]/30 hover:border-[#5DADE2]/50 transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-4 h-4 text-[#A9D8EC]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A5276] border border-[#2980B9]/30 flex items-center justify-center hover:bg-[#2980B9]/30 hover:border-[#5DADE2]/50 transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="w-4 h-4 text-[#A9D8EC]" />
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
                    className="text-[#A9D8EC] hover:text-[#5DADE2] text-sm transition-colors"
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
                    className="text-[#A9D8EC] hover:text-[#5DADE2] text-sm transition-colors"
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
                  href="mailto:info@oraclesolutions.in"
                  className="flex items-center gap-3 text-[#A9D8EC] hover:text-[#5DADE2] text-sm transition-colors"
                  data-testid="footer-email"
                >
                  <Mail className="w-4 h-4" />
                  info@oraclesolutions.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+917045143481"
                  className="flex items-center gap-3 text-[#A9D8EC] hover:text-[#5DADE2] text-sm transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="w-4 h-4" />
                  +91 7045143481
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917045143400"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#A9D8EC] hover:text-[#25D366] text-sm transition-colors"
                  data-testid="footer-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  +91 7045143400
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-[#A9D8EC] text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    A wing Unit No. 2, Green Acre,<br />
                    Ramchandra Lane Extension,<br />
                    Off Malad Link Road,<br />
                    Malad (W), Mumbai 400 064<br />
                    Maharashtra, Bharat
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#2980B9]/30 to-transparent my-12" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#5D6D7E] text-sm">
            © {currentYear} Oracle Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-[#5D6D7E] hover:text-[#A9D8EC] text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-[#5D6D7E] hover:text-[#A9D8EC] text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
