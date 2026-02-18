import {
  Package,
  ShoppingCart,
  Share2,
  Store,
  FileText,
  Palette,
  Globe,
  Sparkles,
  Presentation,
  ArrowUpRight,
} from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Packaging Design',
    description: 'Eye-catching packaging and label development that stands out on shelves.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Creatives',
    description: 'A+ content, banners, and PDP assets for marketplace success.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Share2,
    title: 'Social Media',
    description: 'Scroll-stopping creatives and short videos that engage your audience.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Store,
    title: 'Retail Displays',
    description: 'POSM, FSU, and modern trade designs that drive in-store conversions.',
    color: 'from-orange-500 to-amber-600',
  },
  {
    icon: FileText,
    title: 'Corporate Collateral',
    description: 'Professional brochures, catalogues, and annual reports.',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Memorable logos and cohesive visual identity systems.',
    color: 'from-indigo-500 to-violet-600',
  },
  {
    icon: Globe,
    title: 'Website Design',
    description: 'Static and dynamic websites that convert visitors into customers.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Sparkles,
    title: 'AI Visualisation',
    description: 'AI-powered product mockups and visualizations for rapid iteration.',
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: Presentation,
    title: 'Corporate AVs',
    description: 'Impactful presentation designs and corporate audio-visuals.',
    color: 'from-teal-500 to-emerald-600',
  },
];

export const ServicesSection = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-24 bg-[#030712] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-violet-400 font-medium text-sm tracking-wider uppercase">
            What We Do
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">
            End-to-end creative solutions across print, digital, and retail—all under one roof.
          </p>
        </div>

        {/* Services Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group p-6 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`service-card-${index}`}
            >
              {/* Gradient Background on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div
                className={`icon-box mb-5 bg-gradient-to-br ${service.color} bg-opacity-20`}
              >
                <service.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-outfit text-xl font-semibold text-white mb-3 group-hover:text-violet-300 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="mt-5 flex items-center text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-sm font-medium">Learn more</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};
