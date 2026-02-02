import { useParams, Navigate, Link } from 'react-router-dom';
import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Phone, 
  MapPin, 
  Star, 
  BadgeCheck, 
  Clock, 
  ArrowLeft,
  Share2,
  MessageCircle
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { getCategoryName, getCategoryBySlug } from '@/lib/categories';
import { mockMajstori, mockServices } from '@/lib/mock-data';

export default function ProfilePage() {
  const { category: categorySlug, slug } = useParams<{ category: string; slug: string }>();

  const majstor = useMemo(() => {
    return mockMajstori.find(m => m.slug === slug);
  }, [slug]);

  const services = useMemo(() => {
    if (!majstor) return [];
    return mockServices.filter(s => s.profile_id === majstor.id);
  }, [majstor]);

  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  if (!majstor || !category) {
    return <Navigate to="/pretraga" replace />;
  }

  const handlePhoneClick = () => {
    if (majstor.phone) {
      window.location.href = `tel:${majstor.phone}`;
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: `${majstor.full_name} - ${getCategoryName(majstor.category)}`,
        text: majstor.bio || '',
        url: window.location.href,
      });
    } catch {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>{majstor.full_name} - {getCategoryName(majstor.category)} | {majstor.city} | Majstor na Klik</title>
        <meta 
          name="description" 
          content={`${majstor.full_name} - ${getCategoryName(majstor.category)} u gradu ${majstor.city}. ${majstor.bio?.slice(0, 120) || 'Kontaktirajte majstora za besplatnu procenu.'}`}
        />
        <meta property="og:title" content={`${majstor.full_name} - ${getCategoryName(majstor.category)}`} />
        <meta property="og:description" content={majstor.bio || ''} />
        <link rel="canonical" href={`https://majstornaklik.rs/majstori/${categorySlug}/${slug}`} />
      </Helmet>

      {/* Hero */}
      <div className="bg-primary text-primary-foreground py-8">
        <div className="container">
          <Link 
            to={`/majstori/${categorySlug}`}
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Nazad na {category.name}
          </Link>

          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-accent-foreground font-bold text-2xl shadow-lg">
                {majstor.full_name.charAt(0)}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  {majstor.full_name}
                </h1>
                {majstor.is_verified && (
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/20 text-success text-xs font-medium">
                    <BadgeCheck className="w-4 h-4" />
                    Verifikovan
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-sm text-primary-foreground/80">
                  {category.icon} {category.name}
                </span>
                {majstor.rating > 0 && (
                  <span className="inline-flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-warning fill-warning" />
                    {majstor.rating.toFixed(1)}
                  </span>
                )}
                {majstor.city && (
                  <span className="inline-flex items-center gap-1 text-sm text-primary-foreground/80">
                    <MapPin className="w-4 h-4" />
                    {majstor.city}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            {majstor.bio && (
              <section>
                <h2 className="font-semibold text-lg mb-3 text-foreground">O majstoru</h2>
                <p className="text-muted-foreground leading-relaxed">{majstor.bio}</p>
              </section>
            )}

            {/* Services */}
            {services.length > 0 && (
              <section>
                <h2 className="font-semibold text-lg mb-3 text-foreground">Usluge</h2>
                <div className="grid gap-3">
                  {services.map((service) => (
                    <div 
                      key={service.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-card border border-border"
                    >
                      <span className="font-medium text-foreground">{service.service_name}</span>
                      <span className="text-sm text-muted-foreground">{service.price_estimate}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Claim CTA for unverified */}
            {!majstor.is_verified && (
              <section className="p-6 rounded-xl bg-accent/10 border border-accent/20">
                <h3 className="font-semibold text-lg mb-2 text-foreground">
                  Da li je ovo vaš profil?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Preuzmite ovaj profil da biste ažurirali informacije, odgovarali na upite i povećali svoju vidljivost.
                </p>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Preuzmite profil
                </Button>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Contact Card */}
              <div className="p-6 rounded-xl bg-card border border-border shadow-lg">
                <h3 className="font-semibold mb-4 text-foreground">Kontaktirajte majstora</h3>
                
                {majstor.phone && (
                  <Button 
                    className="w-full mb-3 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/30"
                    size="lg"
                    onClick={handlePhoneClick}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Pozovite sada
                  </Button>
                )}

                <Button variant="outline" className="w-full" size="lg">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Pošaljite poruku
                </Button>

                <div className="mt-4 pt-4 border-t border-border">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full text-muted-foreground"
                    onClick={handleShare}
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Podelite profil
                  </Button>
                </div>
              </div>

              {/* Info Card */}
              <div className="p-6 rounded-xl bg-secondary/50 border border-border">
                <div className="space-y-3 text-sm">
                  {majstor.address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <span className="text-foreground">{majstor.address}, {majstor.city}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <span className="text-foreground">Obično odgovara u roku od 1 sata</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
