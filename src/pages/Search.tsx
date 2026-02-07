import { useState, useEffect } from 'react'; // Izmenjeno: dodat useEffect
import { useSearchParams } from 'react-router-dom';
import { MapPin, SlidersHorizontal, X, Loader2 } from 'lucide-react'; // Dodat Loader2
import { supabase } from "@/integrations/supabase/client"; // Dodat import klijenta
import { Layout } from '@/components/Layout';
import { SearchBar } from '@/components/SearchBar';
import { MajstorCard } from '@/components/MajstorCard';
import { Button } from '@/components/ui/button';
import { categories, type ServiceCategory } from '@/lib/categories';
import { mockMajstori, type MajstorProfile } from '@/lib/mock-data'; // Dodat tip
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [majstori, setMajstori] = useState<MajstorProfile[]>([]); // Stanje za podatke iz baze
  const [isLoading, setIsLoading] = useState(true); // Stanje učitavanja
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [sortBy, setSortBy] = useState<'distance' | 'rating'>('rating');

  const city = searchParams.get('grad');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  // Funkcija za povlačenje podataka iz Supabase
  useEffect(() => {
    const fetchMajstori = async () => {
      setIsLoading(true);
      try {
        let query = supabase
          .from('profiles')
          .select('*');

        // Filtriranje po gradu (case-insensitive)
        if (city) {
          query = query.ilike('city', `%${city}%`);
        }

        // Filtriranje po kategoriji
        if (selectedCategory && selectedCategory !== 'automehanicar') {
          query = query.eq('category', selectedCategory);
        }

        // Sortiranje po oceni (distance zahteva kompleksniji PostGIS upit)
        if (sortBy === 'rating') {
          query = query.order('rating', { ascending: false });
        } else {
          query = query.order('created_at', { ascending: false });
        }

        const { data, error } = await query;

        if (error) throw error;

        // Ako baza vrati rezultate, koristi ih, inače koristi mock kao rezervu
        if (data && data.length > 0) {
          setMajstori(data as MajstorProfile[]);
        } else {
          setMajstori([]);
        }
      } catch (err) {
        console.error("Greška pri učitavanju:", err);
        setMajstori([]); // Ili vrati mockMajstori za testiranje
      } finally {
        setIsLoading(false);
      }
    };

    fetchMajstori();
  }, [city, selectedCategory, sortBy]);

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
            {majstori.length} majstor{majstori.length !== 1 ? 'a' : ''} pronađeno
          </h1>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Pretražujemo majstore...</p>
          </div>
        ) : majstori.length > 0 ? (
          <div className="space-y-4">
            {majstori.map((majstor, index) => (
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