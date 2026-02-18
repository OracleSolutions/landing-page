import { MessageSquare, Lightbulb, PenTool, Rocket, CheckCircle } from 'lucide-react';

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
      className="py-24 bg-[#030712] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-violet-400 font-medium text-sm tracking-wider uppercase">
            How We Work
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">
            A streamlined approach that ensures quality, speed, and collaboration at every step.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-emerald-500/50" />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative lg:flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                data-testid={`process-step-${index}`}
              >
                {/* Content Card */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <div className="glass rounded-2xl p-8 relative group hover:-translate-y-1 transition-transform duration-300">
                    {/* Step Number */}
                    <div
                      className={`absolute -top-4 ${
                        index % 2 === 0 ? 'left-8' : 'right-8 lg:left-8'
                      }`}
                    >
                      <span
                        className={`font-outfit text-6xl font-bold opacity-10 ${
                          colorClasses[step.color].split(' ')[2]
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                        colorClasses[step.color].split(' ').slice(0, 2).join(' ')
                      } flex items-center justify-center mb-5`}
                    >
                      <step.icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="font-outfit text-xl font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Circle - Desktop */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0f172a] border-2 border-violet-500/50 items-center justify-center z-10">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${colorClasses[step.color].split(' ').slice(0, 2).join(' ')}`} />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden lg:block lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
