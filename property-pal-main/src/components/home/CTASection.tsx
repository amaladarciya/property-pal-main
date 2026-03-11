import { Link } from 'react-router-dom';
import { ArrowRight, Building, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* For Buyers */}
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Building className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Looking for Your Dream Home?
              </h3>
              <p className="text-background/70 mb-8 max-w-md">
                Browse through thousands of verified listings and find the perfect property that matches your lifestyle and budget.
              </p>
              
              <Link to="/properties">
                <Button variant="hero" size="lg" className="gap-2 group">
                  Browse Properties
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* For Sellers */}
          <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <UserPlus className="w-7 h-7 text-accent" />
              </div>
              
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Ready to Sell Your Property?
              </h3>
              <p className="text-background/70 mb-8 max-w-md">
                List your property with us and reach thousands of potential buyers. Get the best value with our premium listing options.
              </p>
              
              <Link to="/register">
                <Button variant="glass" size="lg" className="gap-2 text-background border-background/30 hover:bg-background/10 group">
                  List Your Property
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
