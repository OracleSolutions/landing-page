import { MessageSquare, Lightbulb, PenTool, Rocket, CheckCircle } from 'lucide-react';

const processImages = [
  "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1533750349088-cd871a92f312?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
];

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Discovery Call',
    description: 'We start by understanding your brand, goals, target audience, and project requirements.',
    color: 'violet',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategy & Ideation',
    description: 'Our team brainstorms creative concepts aligned with your objectives and market positioning.',
    color: 'cyan',
  },
  {
    number: '03',
    icon: PenTool,
    title: 'Design & Creation',
    description: 'We bring ideas to life with AI-powered tools and expert design execution.',
    color: 'pink',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Review & Refine',
    description: 'Collaborative feedback loops ensure the final output exceeds your expectations.',
    color: 'emerald',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Deliver & Launch',
    description: 'Final assets delivered in all required formats, ready for deployment across channels.',
    color: 'amber',
  },
];

const colorClasses = {
  violet: 'from-violet-500 to-purple-600 text-violet-400 border-violet-500/30',
  cyan: 'from-cyan-500 to-blue-600 text-cyan-400 border-cyan-500/30',
  pink: 'from-pink-500 to-rose-600 text-pink-400 border-pink-500/30',
  emerald: 'from-emerald-500 to-green-600 text-emerald-400 border-emerald-500/30',
  amber: 'from-amber-500 to-orange-600 text-amber-400 border-amber-500/30',
};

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
      {/* AI scanline effect */}
      <div className="ai-scanline" style={{ animationDelay: '4s' }} />
      <div className="ai-particles">
        <div className="dot" style={{ left: '85%', top: '15%' }} />
        <div className="dot" />
        <div className="dot" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2980B9] font-medium text-lg tracking-wider uppercase">
            How We Work
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-[#154360]">
            Our <span className="ai-shimmer">Process</span>
          </h2>
          <p className="text-[#5D6D7E] max-w-2xl mx-auto text-lg">
            A streamlined approach that ensures quality, speed, and collaboration at every step.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-emerald-500/50" />

          {/* Steps */}
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative lg:flex items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                data-testid={`process-step-${index}`}
              >
                {/* Image */}
                <div className="lg:w-1/2 mb-6 lg:mb-0">
                  <div className="relative rounded-2xl overflow-hidden group">
                    <img 
                      src={processImages[index]} 
                      alt={step.title}
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60`} />
                    
                    {/* Step number badge */}
                    <div className={`absolute top-4 ${index % 2 === 0 ? 'left-4' : 'right-4'} w-14 h-14 rounded-full bg-gradient-to-br ${colorClasses[step.color].split(' ').slice(0, 2).join(' ')} flex items-center justify-center`}>
                      <span className="font-outfit font-bold text-white text-lg">{step.number}</span>
                    </div>
                  </div>
                </div>

                {/* Content Card */}
                <div className="lg:w-1/2">
                  <div className="glass rounded-2xl p-8 relative group hover:-translate-y-1 transition-transform duration-300 border border-[#2980B9]/10">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                        colorClasses[step.color].split(' ').slice(0, 2).join(' ')
                      } flex items-center justify-center mb-5`}
                    >
                      <step.icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="font-outfit text-2xl font-semibold text-[#154360] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#5D6D7E] text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Circle - Desktop */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#2980B9]/50 items-center justify-center z-10 shadow-md">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${colorClasses[step.color].split(' ').slice(0, 2).join(' ')}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
