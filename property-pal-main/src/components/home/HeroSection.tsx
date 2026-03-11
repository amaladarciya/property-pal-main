import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cities, propertyTypes } from '@/data/mockProperties';

export function HeroSection() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    location: '',
    type: '',
    priceType: 'sale',
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.location) params.set('city', searchParams.location);
    if (searchParams.type) params.set('type', searchParams.type);
    if (searchParams.priceType) params.set('priceType', searchParams.priceType);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-primary-foreground/90">Over 10,000+ properties listed</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Find Your Dream
            <span className="block text-primary">Home Today</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover exceptional properties in prime locations. From luxury villas to modern apartments, we have the perfect home for you.
          </p>

          {/* Search Box */}
          <div className="bg-card/95 backdrop-blur-lg rounded-2xl p-2 shadow-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Toggle Buy/Rent */}
            <div className="flex gap-2 mb-4 p-2">
              <Button
                variant={searchParams.priceType === 'sale' ? 'default' : 'ghost'}
                onClick={() => setSearchParams(prev => ({ ...prev, priceType: 'sale' }))}
                className="flex-1 sm:flex-none"
              >
                Buy
              </Button>
              <Button
                variant={searchParams.priceType === 'rent' ? 'default' : 'ghost'}
                onClick={() => setSearchParams(prev => ({ ...prev, priceType: 'rent' }))}
                className="flex-1 sm:flex-none"
              >
                Rent
              </Button>
            </div>

            {/* Search Fields */}
            <div className="flex flex-col lg:flex-row gap-3 p-2">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Select
                  value={searchParams.location}
                  onValueChange={(value) => setSearchParams(prev => ({ ...prev, location: value }))}
                >
                  <SelectTrigger className="pl-10 h-12 border-0 bg-muted/50">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Select
                  value={searchParams.type}
                  onValueChange={(value) => setSearchParams(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="pl-10 h-12 border-0 bg-muted/50 capitalize">
                    <SelectValue placeholder="Property type" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((type) => (
                      <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleSearch}
                size="lg"
                className="h-12 px-8 gap-2"
              >
                <Search className="w-5 h-5" />
                Search
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { value: '10K+', label: 'Properties' },
              { value: '5K+', label: 'Happy Clients' },
              { value: '50+', label: 'Cities' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-display font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-primary-foreground/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
