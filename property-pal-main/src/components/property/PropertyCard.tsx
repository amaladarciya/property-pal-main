import { Link } from 'react-router-dom';
import { Heart, Bed, Bath, Square, MapPin, Crown } from 'lucide-react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const formatPrice = (price: number, type: 'sale' | 'rent') => {
    if (type === 'rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <Link to={`/properties/${property.id}`}>
      <article
        className={cn(
          "group bg-card rounded-2xl overflow-hidden shadow-elegant hover:shadow-lg transition-all duration-500 hover:-translate-y-1",
          className
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] image-hover-zoom">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {property.isPremium && (
              <Badge className="premium-shimmer text-foreground font-semibold px-3 py-1 flex items-center gap-1">
                <Crown className="w-3 h-3" />
                Premium
              </Badge>
            )}
            <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm">
              For {property.priceType === 'sale' ? 'Sale' : 'Rent'}
            </Badge>
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm hover:bg-card rounded-full"
            onClick={(e) => {
              e.preventDefault();
              // Handle wishlist toggle
            }}
          >
            <Heart className="w-5 h-5" />
          </Button>

          {/* Price Tag */}
          <div className="absolute bottom-4 left-4">
            <span className="text-2xl font-display font-bold text-background">
              {formatPrice(property.price, property.priceType)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-card-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <p className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
              <MapPin className="w-4 h-4 text-primary" />
              {property.location.city}, {property.location.state}
            </p>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Bed className="w-4 h-4" />
              {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="w-4 h-4" />
              {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
            </span>
            <span className="flex items-center gap-1.5">
              <Square className="w-4 h-4" />
              {property.area.toLocaleString()} sqft
            </span>
          </div>

          {/* Amenities Preview */}
          <div className="flex flex-wrap gap-1.5">
            {property.amenities.slice(0, 3).map((amenity) => (
              <Badge key={amenity} variant="outline" className="text-xs">
                {amenity}
              </Badge>
            ))}
            {property.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{property.amenities.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
