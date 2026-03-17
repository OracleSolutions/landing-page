import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ProcessSection } from "./components/ProcessSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";
import { WhatsAppWidget } from "./components/WhatsAppWidget";
import { Star } from 'lucide-react';
import { BackToTop } from "./components/BackToTop";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { TermsOfService } from "./components/TermsOfService";

const LandingPage = () => {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #E8F6FC 0%, #D4EDF7 100%)' }}>
      <Navbar />
      <main>
        <HeroSection />
        {/* Services Ticker */}
        <div className="border-y border-[#2980B9]/20 py-8 overflow-hidden bg-[#154360]">
          <div className="marquee-container">
            <div className="marquee-content flex items-center gap-16">
              {[...Array(3)].map((_, setIndex) => (
                <div key={setIndex} className="flex items-center gap-16">
                  {['Brand Identity', 'Packaging Design', 'E-commerce', 'Social Media', 'Retail', 'Web Design', 'AI Mockups'].map((item, i) => (
                    <span key={`${setIndex}-${i}`} className="font-outfit text-2xl font-bold text-white/80 whitespace-nowrap flex items-center gap-6">
                      {item}
                      <Star className="w-5 h-5 text-[#F39C12]" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <ServicesSection />
        <WhyChooseUs />
        <ProcessSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster 
        position="top-right" 
        richColors 
        toastOptions={{
          style: {
            background: '#ffffff',
            border: '1px solid rgba(41,128,185,0.2)',
            color: '#154360',
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
      <WhatsAppWidget />
      <BackToTop />
    </div>
  );
}

export default App;
