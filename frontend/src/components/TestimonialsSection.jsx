import { Star, Quote } from 'lucide-react';

const clientImages = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&q=85&w=150&h=150&fit=crop",
];

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder, FreshBite Foods',
    content: 'Oracle Solutions transformed our packaging design completely. The new look helped us stand out on retail shelves and increased our sales by 40%. Their understanding of FMCG is exceptional.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Head, TechStart India',
    content: 'Fast, professional, and creative. They delivered our entire brand identity and website within weeks. The AI-powered mockups saved us so much time in the approval process.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'CEO, GreenLeaf Organics',
    content: 'Working with Oracle Solutions has been a game-changer. Their A+ content for Amazon helped us achieve bestseller status. Truly a one-stop solution for all our creative needs.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'Brand Manager, StyleCraft',
    content: 'The retail display designs they created for our modern trade presence were outstanding. We saw immediate improvement in customer engagement at the point of sale.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Director, BuildPro Construction',
    content: 'Our corporate brochure and annual report have never looked better. Oracle Solutions brings a perfect blend of professionalism and creativity that our stakeholders appreciate.',
    rating: 5,
  },
  {
    name: 'Ananya Gupta',
    role: 'Founder, Bloom Beauty',
    content: 'From social media creatives to packaging, Oracle Solutions handles everything for us. Their cost-efficiency without compromising quality is exactly what a startup needs.',
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #D4EDF7 0%, #E8F6FC 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2980B9] font-medium text-sm tracking-wider uppercase">
            Client Love
          </span>
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-[#154360]">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-[#5D6D7E] max-w-2xl mx-auto text-base">
            Don't just take our word for it—hear from businesses we've helped grow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="testimonial-card p-8 group"
              data-testid={`testimonial-card-${index}`}
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-[#2980B9]/30" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#F39C12] text-[#F39C12]"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-[#5D6D7E] text-sm leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img 
                  src={clientImages[index]} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#2980B9]/30"
                />
                <div>
                  <h4 className="font-outfit font-semibold text-[#154360]">
                    {testimonial.name}
                  </h4>
                  <p className="text-[#5D6D7E] text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Section */}
      <div className="mt-20 border-y border-[#2980B9]/10 py-6 overflow-hidden bg-white/50">
        <div className="marquee-container">
          <div className="marquee-content flex items-center gap-12">
            {[...Array(3)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-12">
                {['Brand Identity', 'Packaging Design', 'E-commerce', 'Social Media', 'Retail', 'Web Design', 'AI Mockups'].map((item, i) => (
                  <span
                    key={`${setIndex}-${i}`}
                    className="font-outfit text-2xl font-bold text-[#2980B9]/20 whitespace-nowrap flex items-center gap-4"
                  >
                    {item}
                    <Star className="w-4 h-4 text-[#5DADE2]/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#5DADE2]/10 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};
