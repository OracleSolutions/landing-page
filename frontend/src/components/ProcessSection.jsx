// Process icons from the uploaded image
const PROCESS_ICONS_URL = "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/hhprr8t2_image.png";

const steps = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'We start by understanding your brand, goals, target audience, and project requirements.',
  },
  {
    number: '02',
    title: 'Strategy & Ideation',
    description: 'Our team brainstorms creative concepts aligned with your objectives and market positioning.',
  },
  {
    number: '03',
    title: 'Design & Creation',
    description: 'We bring ideas to life with AI-powered tools and expert design execution.',
  },
  {
    number: '04',
    title: 'Review & Refine',
    description: 'Collaborative feedback loops ensure the final output exceeds your expectations.',
  },
  {
    number: '05',
    title: 'Deliver & Launch',
    description: 'Final assets delivered in all required formats, ready for deployment across channels.',
  },
];

export const ProcessSection = () => {
  return (
    <section
      id="process"
      data-testid="process-section"
      className="py-24 relative"
      style={{
        background: 'linear-gradient(180deg, #A9D8EC 0%, #C0E4F2 50%, #D4EDF7 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2980B9] font-medium text-sm tracking-wider uppercase">
            How We Work
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-[#154360]">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-[#5D6D7E] max-w-2xl mx-auto text-base">
            A streamlined approach that ensures quality, speed, and collaboration at every step.
          </p>
        </div>

        {/* Process Icons Image */}
        <div className="mb-16">
          <img 
            src={PROCESS_ICONS_URL} 
            alt="Our Process Steps" 
            className="w-full max-w-4xl mx-auto h-auto object-contain"
          />
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="glass rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-300 border border-[#2980B9]/10"
              data-testid={`process-step-${index}`}
            >
              {/* Step Number */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2980B9] to-[#154360] flex items-center justify-center mx-auto mb-4">
                <span className="font-outfit font-bold text-white text-lg">{step.number}</span>
              </div>

              {/* Content */}
              <h3 className="font-outfit text-lg font-semibold text-[#154360] mb-2">
                {step.title}
              </h3>
              <p className="text-[#5D6D7E] text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
