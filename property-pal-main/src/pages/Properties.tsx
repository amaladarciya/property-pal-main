import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid, List, X } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { mockProperties, cities, propertyTypes } from '@/data/mockProperties';
import { cn } from '@/lib/utils';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter states from URL params
  const filters = {
    city: searchParams.get('city') || '',
    type: searchParams.get('type') || '',
    priceType: searchParams.get('priceType') || '',
    premium: searchParams.get('premium') === 'true',
    minPrice: Number(searchParams.get('minPrice')) || 0,
    maxPrice: Number(searchParams.get('maxPrice')) || 10000000,
    search: searchParams.get('search') || '',
  };

  const updateFilter = (key: string, value: string | boolean | number) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === '' || value === false || value === 0) {
      newParams.delete(key);
    } else {
      newParams.set(key, String(value));
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== '' && v !== false && v !== 0 && v !== 10000000).length;

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return mockProperties.filter(property => {
      if (filters.city && property.location.city !== filters.city) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (filters.priceType && property.priceType !== filters.priceType) return false;
      if (filters.premium && !property.isPremium) return false;
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return property.title.toLowerCase().includes(searchLower) ||
               property.location.city.toLowerCase().includes(searchLower) ||
               property.location.address.toLowerCase().includes(searchLower);
      }
      return true;
    });
  }, [filters]);

  return (
    <Layout>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Find Your Perfect Property
            </h1>
            <p className="text-muted-foreground mt-2">
              {filteredProperties.length} properties available
            </p>
          </div>

          {/* Search & Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by location, property name..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex gap-2 flex-wrap">
              <Select value={filters.city || 'all'} onValueChange={(v) => updateFilter('city', v === 'all' ? '' : v)}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {cities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.type || 'all'} onValueChange={(v) => updateFilter('type', v === 'all' ? '' : v)}>
                <SelectTrigger className="w-40 capitalize">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {propertyTypes.map(type => (
                    <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.priceType || 'all'} onValueChange={(v) => updateFilter('priceType', v === 'all' ? '' : v)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Buy/Rent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="sale">Buy</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant={showFilters ? 'default' : 'outline'}
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>

              {/* View Toggle */}
              <div className="hidden md:flex border rounded-lg overflow-hidden">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className="rounded-none"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className="rounded-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Extended Filters Panel */}
          {showFilters && (
            <div className="bg-card rounded-xl p-6 mb-8 border border-border animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Advanced Filters</h3>
                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 text-muted-foreground">
                    <X className="w-4 h-4" />
                    Clear all
                  </Button>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Price Range
                  </label>
                  <div className="text-sm text-muted-foreground mb-2">
                    ${filters.minPrice.toLocaleString()} - ${filters.maxPrice.toLocaleString()}
                  </div>
                  <Slider
                    value={[filters.minPrice, filters.maxPrice]}
                    min={0}
                    max={10000000}
                    step={50000}
                    onValueChange={([min, max]) => {
                      updateFilter('minPrice', min);
                      updateFilter('maxPrice', max);
                    }}
                    className="mt-2"
                  />
                </div>

                {/* Premium Only */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Listing Type
                  </label>
                  <Button
                    variant={filters.premium ? 'premium' : 'outline'}
                    onClick={() => updateFilter('premium', !filters.premium)}
                    className="gap-2"
                  >
                    Premium Only
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.city && (
                <Badge variant="secondary" className="gap-1">
                  {filters.city}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('city', '')} />
                </Badge>
              )}
              {filters.type && (
                <Badge variant="secondary" className="gap-1 capitalize">
                  {filters.type}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('type', '')} />
                </Badge>
              )}
              {filters.priceType && (
                <Badge variant="secondary" className="gap-1">
                  For {filters.priceType === 'sale' ? 'Sale' : 'Rent'}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('priceType', '')} />
                </Badge>
              )}
              {filters.premium && (
                <Badge variant="secondary" className="gap-1">
                  Premium
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('premium', false)} />
                </Badge>
              )}
            </div>
          )}

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
            <div className={cn(
              "grid gap-8",
              viewMode === 'grid' 
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                : "grid-cols-1"
            )}>
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No properties found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search criteria
              </p>
              <Button onClick={clearFilters}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
