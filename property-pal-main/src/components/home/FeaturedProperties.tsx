import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { mockProperties } from '@/data/mockProperties';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Button } from '@/components/ui/button';

export function FeaturedProperties() {
  const featuredProperties = mockProperties.filter(p => p.isFeatured).slice(0, 3);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Featured Listings
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Discover Our Best Properties
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl">
              Handpicked properties that represent the finest in luxury living. Each one offers unique features and exceptional value.
            </p>
          </div>
          <Link to="/properties">
            <Button variant="outline" className="gap-2 group">
              View All Properties
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
