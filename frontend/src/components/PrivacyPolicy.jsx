import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PrivacyPolicy = () => {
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
            Privacy Policy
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
            Oracle Solutions ("we," "us," or "our") operates the landing page msme-creative-lab.preview.emergentagent.com. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service.
          </p>

          {/* Information Collection */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Information Collection and Use
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed mb-4">
              We collect several different types of information for various purposes to provide and improve our service to you:
            </p>
            
            <div className="space-y-4 ml-4">
              <div>
                <h3 className="font-semibold text-[#2980B9] mb-2">Personal Data</h3>
                <p className="text-[#5D6D7E] text-base leading-relaxed">
                  While using our site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). This includes, but is not limited to: Email address, First name and last name, Phone number, and Company Name.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-[#2980B9] mb-2">Usage Data</h3>
                <p className="text-[#5D6D7E] text-base leading-relaxed">
                  We may collect information on how the Service is accessed and used, such as your computer's IP address, browser type, and the pages you visit.
                </p>
              </div>
            </div>
          </section>

          {/* Use of Data */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Use of Data
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed mb-4">
              Oracle Solutions uses the collected data for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#5D6D7E] ml-4">
              <li>To provide and maintain our Service.</li>
              <li>To notify you about changes to our services.</li>
              <li>To provide customer support and respond to inquiries via Phone or WhatsApp.</li>
              <li>To monitor the usage of our Service and improve the user experience.</li>
            </ul>
          </section>

          {/* Disclosure of Data */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Disclosure of Data
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              We do not sell or rent your personal data. We may disclose your Personal Data in the good faith belief that such action is necessary to comply with a legal obligation or protect the personal safety of users.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Data Security
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              The security of your data is important to us, but remember that no method of transmission over the Internet is 100% secure. We strive to use commercially acceptable means to protect your Personal Data.
            </p>
          </section>

          {/* Contact */}
          <section className="border-t border-[#E8F6FC] pt-8">
            <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-4">
              Contact Us
            </h2>
            <p className="text-[#5D6D7E] text-base leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at{' '}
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
