import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Heart, Share2, MapPin, Bed, Bath, Square, Calendar, 
  Crown, Phone, Mail, MessageCircle, ChevronLeft, ChevronRight,
  Check, Building, Car, Wifi, Wind
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { PropertyCard } from '@/components/property/PropertyCard';
import { PropertyMap } from '@/components/map/PropertyMap';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { mockProperties } from '@/data/mockProperties';
import { cn } from '@/lib/utils';

export default function PropertyDetails() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const property = mockProperties.find(p => p.id === id);

  if (!property) {
    return (
      <Layout>
        <div className="pt-24 pb-20 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold mb-4">Property Not Found</h1>
            <Link to="/properties">
              <Button>Back to Properties</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const formatPrice = (price: number, type: 'sale' | 'rent') => {
    if (type === 'rent') {
      return `$${price.toLocaleString()}/month`;
    }
    return `$${price.toLocaleString()}`;
  };

  const similarProperties = mockProperties
    .filter(p => p.id !== property.id && (p.type === property.type || p.location.city === property.location.city))
    .slice(0, 3);

  const nextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1);
  };

  const amenityIcons: Record<string, typeof Building> = {
    'Pool': Wind,
    'Gym': Building,
    'Parking': Car,
    'Smart Home': Wifi,
  };

  return (
    <Layout>
      <div className="pt-20">
        {/* Image Gallery */}
        <div className="relative h-[60vh] min-h-[400px] bg-muted">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-foreground/10" />

          {/* Back Button */}
          <Link 
            to="/properties"
            className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          {/* Actions */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="bg-card/90 backdrop-blur-sm hover:bg-card rounded-full"
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart className={cn("w-5 h-5", isWishlisted && "fill-destructive text-destructive")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-card/90 backdrop-blur-sm hover:bg-card rounded-full"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentImageIndex ? "bg-primary w-6" : "bg-card/70"
                )}
              />
            ))}
          </div>

          {/* Badges */}
          <div className="absolute bottom-4 left-4 flex gap-2">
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
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-10">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                    {property.title}
                  </h1>
                  <span className="font-display text-2xl md:text-3xl font-bold text-primary shrink-0">
                    {formatPrice(property.price, property.priceType)}
                  </span>
                </div>
                <p className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  {property.location.address}, {property.location.city}, {property.location.state}
                </p>
              </div>

              {/* Key Features */}
              <div className="flex flex-wrap gap-6 p-6 bg-card rounded-2xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Bed className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">{property.bedrooms}</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Bath className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">{property.bathrooms}</div>
                    <div className="text-sm text-muted-foreground">Bathrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Square className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">{property.area.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Sq. Ft.</div>
                  </div>
                </div>
                {property.yearBuilt && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold">{property.yearBuilt}</div>
                      <div className="text-sm text-muted-foreground">Year Built</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="font-display text-xl font-semibold mb-4">About This Property</h2>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="font-display text-xl font-semibold mb-4">Amenities & Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] || Check;
                    return (
                      <div key={amenity} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <Icon className="w-5 h-5 text-primary" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map */}
              <div>
                <h2 className="font-display text-xl font-semibold mb-4">Location</h2>
                <div className="aspect-video rounded-2xl overflow-hidden border border-border">
                  {property.location.lat && property.location.lng ? (
                    <PropertyMap
                      latitude={property.location.lat}
                      longitude={property.location.lng}
                      address={`${property.location.address}, ${property.location.city}`}
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                        <p className="text-muted-foreground">Location not available</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {property.location.address}, {property.location.city}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="bg-card rounded-2xl p-6 border border-border sticky top-24">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={property.owner.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {property.owner.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{property.owner.name}</h3>
                    <p className="text-sm text-muted-foreground">Property Owner</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <Button variant="default" className="w-full gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    {property.owner.phone}
                  </Button>
                  <Button variant="ghost" className="w-full gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    {property.owner.email}
                  </Button>
                </div>

                <Separator className="my-6" />

                {/* Schedule Tour */}
                <div>
                  <h4 className="font-semibold mb-3">Schedule a Tour</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Interested in visiting this property? Schedule a tour at your convenience.
                  </p>
                  <Button variant="secondary" className="w-full">
                    Book Appointment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Properties */}
          {similarProperties.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold mb-8">Similar Properties</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {similarProperties.map(p => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
