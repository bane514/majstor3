import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, SlidersHorizontal, X } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SearchBar } from '@/components/SearchBar';
import { MajstorCard } from '@/components/MajstorCard';
import { Button } from '@/components/ui/button';
import { categories, type ServiceCategory } from '@/lib/categories';
import { mockMajstori } from '@/lib/mock-data';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [sortBy, setSortBy] = useState<'distance' | 'rating'>('distance');

  const city = searchParams.get('grad');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  const filteredMajstori = useMemo(() => {
    let results = [...mockMajstori];

    // Filter by category
    if (selectedCategory) {
      results = results.filter(m => m.category === selectedCategory);
    }

    // Filter by city if provided
    if (city) {
      results = results.filter(m => 
        m.city?.toLowerCase().includes(city.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'distance') {
      results.sort((a, b) => (a.distance_meters || 0) - (b.distance_meters || 0));
    } else if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    }

    return results;
  }, [selectedCategory, city, sortBy]);

  const locationText = city || (lat && lng ? 'Vaša lokacija' : 'Svi gradovi');

  return (
    <Layout>
      {/* Search Header */}
      <div className="bg-primary text-primary-foreground py-6">
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span>{locationText}</span>
          </div>
          <SearchBar variant="compact" defaultValue={city || ''} />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-40 bg-background border-b border-border py-3">
        <div className="container">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {/* Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="flex-shrink-0">
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filteri
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[70vh]">
                <SheetHeader>
                  <SheetTitle>Filteri</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Sortiraj po</h4>
                    <div className="flex gap-2">
                      <Button
                        variant={sortBy === 'distance' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSortBy('distance')}
                      >
                        Udaljenost
                      </Button>
                      <Button
                        variant={sortBy === 'rating' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSortBy('rating')}
                      >
                        Ocena
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Kategorije</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map((cat) => (
                        <Button
                          key={cat.id}
                          variant={selectedCategory === cat.id ? 'default' : 'outline'}
                          size="sm"
                          className="justify-start"
                          onClick={() => setSelectedCategory(
                            selectedCategory === cat.id ? null : cat.id
                          )}
                        >
                          <span className="mr-2">{cat.icon}</span>
                          {cat.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Category Quick Filters */}
            {categories.slice(0, 6).map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0"
                onClick={() => setSelectedCategory(
                  selectedCategory === cat.id ? null : cat.id
                )}
              >
                <span className="mr-1">{cat.icon}</span>
                {cat.name}
              </Button>
            ))}

            {/* Clear Filter */}
            {selectedCategory && (
              <Button
                variant="ghost"
                size="sm"
                className="flex-shrink-0 text-destructive"
                onClick={() => setSelectedCategory(null)}
              >
                <X className="w-4 h-4 mr-1" />
                Ukloni filter
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-xl font-bold text-foreground">
            {filteredMajstori.length} majstor{filteredMajstori.length !== 1 ? 'a' : ''} pronađeno
          </h1>
          <span className="text-sm text-muted-foreground">
            Sortirano po: {sortBy === 'distance' ? 'udaljenosti' : 'oceni'}
          </span>
        </div>

        {filteredMajstori.length > 0 ? (
          <div className="space-y-4">
            {filteredMajstori.map((majstor, index) => (
              <MajstorCard
                key={majstor.id}
                majstor={majstor}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              Nema rezultata za vašu pretragu.
            </p>
            <Button variant="outline" onClick={() => setSelectedCategory(null)}>
              Prikaži sve majstore
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
