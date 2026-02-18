import { Zap, Brain, Clock, Wallet, Building2, Layers } from 'lucide-react';

const TEAM_IMAGE = "https://images.unsplash.com/photo-1666698809123-44e998e93f23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwY3JlYXRpdmUlMjB0ZWFtfGVufDB8fHx8MTc3MTM5MzAwMnww&ixlib=rb-4.1.0&q=85";

const reasons = [
  {
    icon: Zap,
    title: 'AI-Enabled Speed',
    description: 'Leverage cutting-edge AI tools without compromising on quality or creativity.',
    highlight: '3x Faster',
  },
  {
    icon: Brain,
    title: 'Strategic + Execution',
    description: 'We combine strategic thinking with strong design execution for impactful results.',
    highlight: 'Full Stack',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'Structured processes ensure you get your deliverables when you need them.',
    highlight: '48hr Avg',
  },
  {
    icon: Wallet,
    title: 'Cost-Efficient',
    description: 'Premium quality at competitive rates—designed for growing businesses.',
    highlight: '40% Savings',
  },
  {
    icon: Building2,
    title: 'Industry Expertise',
    description: 'Deep understanding of retail, FMCG, and digital ecosystems.',
    highlight: '10+ Years',
  },
  {
    icon: Layers,
    title: 'One-Stop Solution',
    description: 'Everything from print to digital to retail under one creative roof.',
    highlight: '360° Service',
  },
];

export const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      data-testid="why-us-section"
      className="py-24 bg-[#0f172a] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-4">
            <span className="text-cyan-400 font-medium text-sm tracking-wider uppercase">
              The Oracle Advantage
            </span>
            <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Why Choose <span className="gradient-text">Oracle Solutions</span>?
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              We're your execution velocity partner—ensuring your brand moves faster 
              and looks sharper across every touchpoint. Our team combines strategic thinking
              with cutting-edge tools to deliver results that matter.
            </p>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img 
                src={TEAM_IMAGE} 
                alt="Creative team at work" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/60 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 glass rounded-xl p-4 shadow-xl">
              <div className="text-3xl font-outfit font-bold text-lime-400">10+</div>
              <div className="text-slate-400 text-sm">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative"
              data-testid={`reason-card-${index}`}
            >
              {/* Card */}
              <div className="glass rounded-2xl p-8 h-full transition-transform duration-300 hover:-translate-y-1">
                {/* Highlight Badge */}
                <div className="absolute -top-3 right-6">
                  <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-lime-400 to-green-500 text-[#030712] text-xs font-bold">
                    {reason.highlight}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-600/20 flex items-center justify-center mb-6 border border-white/5">
                  <reason.icon className="w-7 h-7 text-violet-400" />
                </div>

                {/* Content */}
                <h3 className="font-outfit text-xl font-semibold text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm mb-4">
            Ready to accelerate your brand?
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium transition-colors"
            data-testid="why-us-cta"
          >
            Start Your Project
            <Zap className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
};
