import { useState } from 'react';
import { X, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const services = [
  'Packaging Design & Label Development',
  'Marketplace & E-commerce Creatives',
  'Social Media Creatives & Short Videos',
  'POSM, Retail Displays & Modern Trade',
  'Corporate Brochures & Catalogues',
  'Brand Identity & Logo Design',
  'Website Design (Static & Dynamic)',
  'AI-Powered Product Visualisation',
  'Corporate AVs & Presentations',
];

export const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedServices: [],
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service) => {
    setFormData((prev) => {
      const isSelected = prev.selectedServices.includes(service);
      return {
        ...prev,
        selectedServices: isSelected
          ? prev.selectedServices.filter((s) => s !== service)
          : [...prev.selectedServices, service],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.selectedServices.length === 0) {
      toast.error('Please select at least one service');
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: `Services Interested: ${formData.selectedServices.join(', ')}\n\nMessage: ${formData.message}`,
      };

      await axios.post(`${API}/contact`, submitData);
      setIsSubmitted(true);
      toast.success("Thank you! We'll get back to you soon.");

      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', selectedServices: [], message: '' });
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#154360]/80 backdrop-blur-sm"
        onClick={onClose}
        data-testid="modal-backdrop"
      />

      {/* Modal */}
      <div
        className="relative bg-white rounded-3xl p-8 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
        data-testid="contact-modal"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#E8F6FC] hover:bg-[#D4EDF7] flex items-center justify-center transition-colors"
          data-testid="modal-close-btn"
        >
          <X className="w-5 h-5 text-[#154360]" />
        </button>

        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4" data-testid="modal-success">
            <div className="w-20 h-20 rounded-full bg-[#27AE60]/20 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-[#27AE60]" />
            </div>
            <h3 className="font-outfit text-2xl font-bold text-[#154360]">Message Sent!</h3>
            <p className="text-[#5D6D7E]">We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-6">
              <h2 className="font-outfit text-2xl font-bold text-[#154360] mb-2">
                Let's Get Started
              </h2>
              <p className="text-[#5D6D7E] text-base">
                Tell us about your project and select the services you need.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5" data-testid="modal-contact-form">
              {/* Name */}
              <div>
                <label className="block text-[#154360] font-medium text-sm mb-2">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-12 px-4 bg-[#E8F6FC] border-[#2980B9]/20 text-[#154360] placeholder:text-[#5D6D7E]"
                  data-testid="modal-input-name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#154360] font-medium text-sm mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full h-12 px-4 bg-[#E8F6FC] border-[#2980B9]/20 text-[#154360] placeholder:text-[#5D6D7E]"
                  data-testid="modal-input-email"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[#154360] font-medium text-sm mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full h-12 px-4 bg-[#E8F6FC] border-[#2980B9]/20 text-[#154360] placeholder:text-[#5D6D7E]"
                  data-testid="modal-input-phone"
                />
              </div>

              {/* Services Multi-Select */}
              <div>
                <label className="block text-[#154360] font-medium text-sm mb-2">
                  Services Interested In <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto p-3 bg-[#E8F6FC] rounded-xl border border-[#2980B9]/20">
                  {services.map((service) => (
                    <label
                      key={service}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        formData.selectedServices.includes(service)
                          ? 'bg-[#2980B9] text-white'
                          : 'bg-white hover:bg-[#D4EDF7] text-[#154360]'
                      }`}
                      data-testid={`service-option-${service.slice(0, 10)}`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border-2 ${
                          formData.selectedServices.includes(service)
                            ? 'bg-white border-white'
                            : 'border-[#2980B9]/30'
                        }`}
                      >
                        {formData.selectedServices.includes(service) && (
                          <CheckCircle2 className="w-4 h-4 text-[#2980B9]" />
                        )}
                      </div>
                      <span className="text-sm">{service}</span>
                    </label>
                  ))}
                </div>
                {formData.selectedServices.length > 0 && (
                  <p className="text-[#2980B9] text-sm mt-2">
                    {formData.selectedServices.length} service(s) selected
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[#154360] font-medium text-sm mb-2">
                  Project Details <span className="text-red-500">*</span>
                </label>
                <Textarea
                  name="message"
                  placeholder="Tell us about your project requirements..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full min-h-[100px] px-4 py-3 bg-[#E8F6FC] border-[#2980B9]/20 text-[#154360] placeholder:text-[#5D6D7E] resize-none"
                  data-testid="modal-input-message"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full h-12 text-base"
                data-testid="modal-submit-btn"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Send Enquiry
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
