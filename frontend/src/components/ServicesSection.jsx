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

const serviceImages = {
  packaging: "https://images.unsplash.com/photo-1744911491113-dd50a819472a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwcGFja2FnaW5nJTIwZGVzaWduJTIwY29sb3JmdWx8ZW58MHx8fHwxNzcxMzkyOTk3fDA&ixlib=rb-4.1.0&q=85",
  ecommerce: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  social: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  retail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  brochure: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  brand: "https://images.unsplash.com/photo-1616205255812-c07c8102cc02?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWduJTIwbW9ja3VwfGVufDB8fHx8MTc3MTM5Mjk5OXww&ixlib=rb-4.1.0&q=85",
  website: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  corporate: "https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
};

const services = [
  {
    icon: Package,
    title: 'Packaging Design',
    description: 'Eye-catching packaging and label development that stands out on shelves.',
    color: 'from-violet-500 to-purple-600',
    image: serviceImages.packaging,
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Creatives',
    description: 'A+ content, banners, and PDP assets for marketplace success.',
    color: 'from-cyan-500 to-blue-600',
    image: serviceImages.ecommerce,
  },
  {
    icon: Share2,
    title: 'Social Media',
    description: 'Scroll-stopping creatives and short videos that engage your audience.',
    color: 'from-pink-500 to-rose-600',
    image: serviceImages.social,
  },
  {
    icon: Store,
    title: 'Retail Displays',
    description: 'POSM, FSU, and modern trade designs that drive in-store conversions.',
    color: 'from-orange-500 to-amber-600',
    image: serviceImages.retail,
  },
  {
    icon: FileText,
    title: 'Corporate Collateral',
    description: 'Professional brochures, catalogues, and annual reports.',
    color: 'from-emerald-500 to-green-600',
    image: serviceImages.brochure,
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Memorable logos and cohesive visual identity systems.',
    color: 'from-indigo-500 to-violet-600',
    image: serviceImages.brand,
  },
  {
    icon: Globe,
    title: 'Website Design',
    description: 'Static and dynamic websites that convert visitors into customers.',
    color: 'from-blue-500 to-cyan-600',
    image: serviceImages.website,
  },
  {
    icon: Sparkles,
    title: 'AI Visualisation',
    description: 'AI-powered product mockups and visualizations for rapid iteration.',
    color: 'from-purple-500 to-pink-600',
    image: serviceImages.ai,
  },
  {
    icon: Presentation,
    title: 'Corporate AVs',
    description: 'Impactful presentation designs and corporate audio-visuals.',
    color: 'from-teal-500 to-emerald-600',
    image: serviceImages.corporate,
  },
];

export const ServicesSection = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-24 relative"
      style={{
        background: 'linear-gradient(180deg, #E8F6FC 0%, #D4EDF7 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2980B9] font-medium text-sm tracking-wider uppercase">
            What We Do
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-[#154360]">
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p className="text-[#5D6D7E] max-w-2xl mx-auto text-base">
            End-to-end creative solutions across print, digital, and retail—all under one roof.
          </p>
        </div>

        {/* Services Grid - Bento Style with Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`service-card-${index}`}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent`} />
                
                {/* Icon overlay */}
                <div className={`absolute bottom-4 left-4 icon-box bg-gradient-to-br ${service.color}`}>
                  <service.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-outfit text-xl font-semibold text-[#154360] mb-2 group-hover:text-[#2980B9] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#5D6D7E] text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex items-center text-[#2980B9] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-medium">Learn more</span>
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#5DADE2]/10 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};
