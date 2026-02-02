import { Layout } from '@/components/Layout';
import { SearchBar } from '@/components/SearchBar';
import { CategoryCard } from '@/components/CategoryCard';
import { MajstorCard } from '@/components/MajstorCard';
import { categories } from '@/lib/categories';
import { mockMajstori } from '@/lib/mock-data';
import { ArrowRight, Shield, Zap, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroButton } from '@/components/ui/hero-button';

const Index = () => {
  const featuredMajstori = mockMajstori.filter(m => m.is_verified).slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-hero-gradient text-primary-foreground py-16 md:py-24 overflow-hidden">
        {/* Background decoration */}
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

          {/* Stats */}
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
                <h3 className="font-semibold mb-1 text-foreground">Blizu vas</h3>
                <p className="text-sm text-muted-foreground">
                  Pronađite majstore u vašem kraju pomoću geolokacije.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="p-3 rounded-lg bg-success/10 text-success">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-foreground">Provereni profili</h3>
                <p className="text-sm text-muted-foreground">
                  Verifikovani majstori sa ocenama i recenzijama.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="p-3 rounded-lg bg-accent/10 text-accent">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-foreground">Brz kontakt</h3>
                <p className="text-sm text-muted-foreground">
                  Pozovite majstora direktno jednim klikom.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-secondary/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Kategorije usluga
            </h2>
            <Link
              to="/pretraga"
              className="text-sm font-medium text-primary hover:text-primary/80 inline-flex items-center gap-1 transition-colors"
            >
              Sve kategorije
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3 md:gap-4">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Majstori */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Istaknuti majstori
            </h2>
            <Link
              to="/pretraga"
              className="text-sm font-medium text-primary hover:text-primary/80 inline-flex items-center gap-1 transition-colors"
            >
              Vidi sve
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredMajstori.map((majstor, index) => (
              <MajstorCard
                key={majstor.id}
                majstor={majstor}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Vi ste majstor? Pridružite nam se!
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Povećajte svoju vidljivost i dobijte više klijenata. Registracija je besplatna.
            </p>
            <HeroButton variant="accent" size="lg" asChild>
              <Link to="/prijava">
                Registrujte se besplatno
                <ArrowRight className="w-5 h-5" />
              </Link>
            </HeroButton>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
