import { useEffect, useState } from 'react'; // Dodato za fetch podataka
import { supabase } from "@/integrations/supabase/client"; // Import Supabase klijenta
import { Layout } from '@/components/Layout';
import { SearchBar } from '@/components/SearchBar';
import { CategoryCard } from '@/components/CategoryCard';
import { MajstorCard } from '@/components/MajstorCard';
import { categories } from '@/lib/categories';
import { mockMajstori, type MajstorProfile } from '@/lib/mock-data';
import { ArrowRight, Shield, Zap, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroButton } from '@/components/ui/hero-button';

const Index = () => {
  // Stanje za majstore iz baze
  const [majstori, setMajstori] = useState<MajstorProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMajstori = async () => {
      try {
        setIsLoading(true);
        // Povlačimo verifikovane majstore iz prave baze
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('is_verified', true)
          .limit(3);

        if (error) throw error;

        // Ako imamo podatke u bazi, koristimo njih, inače ostajemo na mock podacima
        if (data && data.length > 0) {
          setMajstori(data as MajstorProfile[]);
        } else {
          setMajstori(mockMajstori.filter(m => m.is_verified).slice(0, 3));
        }
      } catch (err) {
        console.error("Greška pri učitavanju majstora:", err);
        // U slučaju greške, prikaži mock podatke da sajt ne bude prazan
        setMajstori(mockMajstori.filter(m => m.is_verified).slice(0, 3));
      } finally {
        setIsLoading(false);
      }
    };

    fetchMajstori();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-hero-gradient text-primary-foreground py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
              Pronađite majstora
              <span className="text-accent"> jednim klikom</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Hiljade proverenih majstora u vašem kraju. Vodoinstalateri, električari, moleri i još mnogo toga.
            </p>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <SearchBar />
          </div>

          <div className="flex flex-wrap justify-center gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">5,000+</p>
              <p className="text-sm text-primary-foreground/70">Majstora</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">120+</p>
              <p className="text-sm text-primary-foreground/70">Gradova</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">50,000+</p>
              <p className="text-sm text-primary-foreground/70">Zadovoljnih korisnika</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Pronađite blizu vas</h3>
                <p className="text-sm text-muted-foreground">Majstori sortirani po blizini i oceni</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Verifikovani majstori</h3>
                <p className="text-sm text-muted-foreground">Svi profili su provereni i pouzdani</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Brz kontakt</h3>
                <p className="text-sm text-muted-foreground">Direktno pozovite ili pošalji poruku</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container">
          <div className="mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">
              Pretražite po kategoriji
            </h2>
            <p className="text-lg text-muted-foreground">
              Odaberite tip usluge koji vam je potreban
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Majstors */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">
              Preporučeni majstori
            </h2>
            <p className="text-lg text-muted-foreground">
              Najpopularnije i najbolje ocenjeni majstori
            </p>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-skeleton rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {majstori.map((majstor, index) => (
                <MajstorCard
                  key={majstor.id}
                  majstor={majstor}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                />
              ))}
            </div>
          )}
          <div className="flex justify-center mt-10">
            <HeroButton asChild>
              <Link to="/pretraga" className="inline-flex items-center gap-2">
                Pronađi više majstora
                <ArrowRight className="w-5 h-5" />
              </Link>
            </HeroButton>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Jeste li majstor?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Proširite vašu klijentelu i povećajte vidljivost na Majstor na Klik
          </p>
          <HeroButton variant="secondary" asChild>
            <Link to="/prijava">Otvorite profil kao majstor</Link>
          </HeroButton>
        </div>
      </section>
    </Layout>
  );
};

export default Index;