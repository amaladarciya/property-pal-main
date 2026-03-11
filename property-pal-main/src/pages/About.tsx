import { Layout } from '@/components/layout/Layout';
import { Users, Award, Building, Globe } from 'lucide-react';

const stats = [
  { icon: Building, value: '15,000+', label: 'Properties Listed' },
  { icon: Users, value: '8,500+', label: 'Happy Clients' },
  { icon: Award, value: '10+', label: 'Years Experience' },
  { icon: Globe, value: '50+', label: 'Cities Covered' },
];

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Sales',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Lead Agent',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
  },
  {
    name: 'David Park',
    role: 'Marketing Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
  },
];

export default function About() {
  return (
    <Layout>
      <div className="pt-20">
        {/* Hero */}
        <section className="relative py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
                Your Trusted Partner in Real Estate
              </h1>
              <p className="text-lg text-muted-foreground">
                For over a decade, Estatery has been connecting buyers, sellers, and renters with exceptional properties. Our commitment to excellence and customer satisfaction sets us apart.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  Our Story
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-6">
                  Building Dreams Since 2014
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Estatery was founded with a simple mission: to make finding your perfect home as seamless as possible. What started as a small team with big dreams has grown into one of the most trusted names in real estate.
                  </p>
                  <p>
                    Our journey began when our founder, Sarah Johnson, experienced firsthand the challenges of finding a home. She envisioned a platform that would revolutionize the real estate experience, combining technology with personalized service.
                  </p>
                  <p>
                    Today, we've helped thousands of families find their dream homes, and our commitment to excellence remains unchanged. Every property we list, every client we serve, is a testament to our dedication to making real estate dreams come true.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
                  alt="Modern office"
                  className="rounded-2xl shadow-elegant"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl">
                  <div className="text-3xl font-display font-bold">10+</div>
                  <div className="text-sm opacity-90">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-foreground text-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-display font-bold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-background/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Team
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                Meet the Experts
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div key={member.name} className="group text-center">
                  <div className="relative mb-4 overflow-hidden rounded-2xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Values
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                What Drives Us
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  title: 'Integrity',
                  description: 'We believe in complete transparency and honesty in every transaction.',
                },
                {
                  title: 'Excellence',
                  description: 'We strive for excellence in everything we do, from customer service to property curation.',
                },
                {
                  title: 'Innovation',
                  description: 'We continuously innovate to provide the best real estate experience possible.',
                },
              ].map((value) => (
                <div key={value.title} className="bg-card p-8 rounded-2xl border border-border">
                  <h3 className="font-display text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
