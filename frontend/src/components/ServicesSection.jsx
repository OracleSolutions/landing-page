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
} from 'lucide-react';

const serviceImages = {
  packaging: "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/9266q1tt_Packaging%20design.png",
  ecommerce: "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/6bjk2ebm_Ecommerce.png",
  social: "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  retail: "https://images.unsplash.com/photo-1757800945942-cdc006f6f5eb?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  brochure: "https://images.unsplash.com/photo-1707299650048-46495b525d75?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  brand: "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/wk3zvcdn_corporate%20identity.png",
  website: "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/vc78bedg_Gemini_Generated_Image_kmq56ckmq56ckmq5.png",
  ai: "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/8ps7g0cv_ai%20visualization.png",
  corporate: "https://images.unsplash.com/photo-1560439514-0fc9d2cd5e1b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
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
      {/* AI floating particles */}
      <div className="ai-particles">
        <div className="dot" style={{ left: '10%', top: '20%' }} />
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2980B9] font-medium text-lg tracking-wider uppercase">
            What We Do
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-[#154360]">
            Our Core <span className="ai-shimmer">Services</span>
          </h2>
          <p className="text-[#5D6D7E] max-w-2xl mx-auto text-lg">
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
              <div className="relative h-44 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Icon overlay - positioned at bottom right */}
                <div className={`absolute bottom-3 right-3 w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                  <service.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-outfit text-xl font-semibold text-[#154360] mb-2 group-hover:text-[#2980B9] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#5D6D7E] text-base leading-relaxed">
                  {service.description}
                </p>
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
