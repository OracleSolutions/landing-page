import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TermsOfService = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F6FC] to-[#D4EDF7]">
      {/* Header */}
      <div className="bg-[#154360] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#A9D8EC] hover:text-white mb-6 transition-colors"
            data-testid="back-to-home"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold text-white">
            Terms of Service
          </h1>
          <p className="text-[#A9D8EC] mt-4 text-lg">
            Effective Date: March 14, 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 space-y-8">
          {/* Introduction */}
          <p className="text-[#5D6D7E] text-lg leading-relaxed">
            By accessing this website, we assume you accept these terms and conditions. Do not continue to use Oracle Solutions' MSME Creative Lab if you do not agree to all of the terms and conditions stated on this page.
          </p>

          {/* Services Provided */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Services Provided
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              Oracle Solutions is a creative design agency providing branding, packaging, POSM design, and marketing collateral services. The "MSME Creative Lab" is a dedicated initiative to provide high-quality design solutions to Micro, Small, and Medium Enterprises.
            </p>
          </section>

          {/* User Communications */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              User Communications
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              By providing your phone number or email, you consent to receive communications from Oracle Solutions via Phone, SMS, or WhatsApp regarding your inquiry. You may opt-out of these communications at any time by replying "STOP."
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Intellectual Property
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              Unless otherwise stated, Oracle Solutions and/or its licensors own the intellectual property rights for all material on this landing page. All intellectual property rights are reserved. You may access this from the site for your own personal/business use subjected to restrictions set in these terms and conditions.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Limitation of Liability
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              In no event shall Oracle Solutions, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this website.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Governing Law
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              These Terms will be governed by and interpreted in accordance with the laws of the State of Maharashtra, India, and you submit to the non-exclusive jurisdiction of the state and federal courts located in Mumbai for the resolution of any disputes.
            </p>
          </section>

          {/* Contact */}
          <section className="border-t border-[#E8F6FC] pt-8">
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Contact Us
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              If you have any questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:info@oraclesolutions.in" className="text-[#2980B9] hover:underline">
                info@oraclesolutions.in
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
