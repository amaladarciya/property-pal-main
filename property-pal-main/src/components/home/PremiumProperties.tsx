import { Link } from 'react-router-dom';
import { ArrowRight, Crown, Sparkles } from 'lucide-react';
import { mockProperties } from '@/data/mockProperties';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Button } from '@/components/ui/button';

export function PremiumProperties() {
  const premiumProperties = mockProperties.filter(p => p.isPremium).slice(0, 3);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-premium/10 text-premium rounded-full px-4 py-2 mb-4">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">Premium Collection</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Exclusive Premium Listings
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Experience the pinnacle of luxury real estate. These premium properties offer unparalleled amenities, prime locations, and exceptional craftsmanship.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
          {premiumProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/properties?premium=true">
            <Button variant="premium" size="lg" className="gap-2 group">
              <Sparkles className="w-5 h-5" />
              Explore Premium Properties
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
