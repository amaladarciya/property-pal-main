import { Shield, Users, Award, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Verified Listings',
    description: 'Every property is thoroughly verified by our team to ensure authenticity and accuracy.',
  },
  {
    icon: Users,
    title: 'Expert Agents',
    description: 'Our experienced agents guide you through every step of your real estate journey.',
  },
  {
    icon: Award,
    title: 'Premium Service',
    description: 'Award-winning customer service that puts your needs first, every time.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Platform',
    description: 'Over 10 years of connecting buyers and sellers with transparency and trust.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              The Trusted Choice for Real Estate
            </h2>
            <p className="text-muted-foreground mb-8">
              With years of experience and thousands of satisfied clients, we've built a reputation for excellence in the real estate industry. Our commitment to quality, transparency, and customer satisfaction sets us apart.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-elegant transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
                    alt="Luxury interior"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400"
                    alt="Modern home"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400"
                    alt="Elegant living room"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400"
                    alt="Premium property"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Stats Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card rounded-2xl p-6 shadow-lg border border-border">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-primary">98%</div>
                  <div className="text-xs text-muted-foreground">Satisfaction</div>
                </div>
                <div className="w-px h-10 bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-primary">15K+</div>
                  <div className="text-xs text-muted-foreground">Properties</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
