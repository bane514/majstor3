import { useParams, Navigate } from 'react-router-dom';
import { useMemo } from 'react';
import { Layout } from '@/components/Layout';
import { MajstorCard } from '@/components/MajstorCard';
import { SearchBar } from '@/components/SearchBar';
import { getCategoryBySlug, type ServiceCategory } from '@/lib/categories';
import { mockMajstori } from '@/lib/mock-data';

export default function CategoryPage() {
  const { category: categorySlug } = useParams<{ category: string }>();
  
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  const majstori = useMemo(() => {
    if (!category) return [];
    return mockMajstori.filter(m => m.category === category.id);
  }, [category]);

  if (!category) {
    return <Navigate to="/pretraga" replace />;
  }

  return (
    <Layout>
      {/* Hero */}
      <div className="bg-hero-gradient text-primary-foreground py-12">
        <div className="container">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold">
                {category.name}
              </h1>
              <p className="text-primary-foreground/80 mt-1">
                {category.description}
              </p>
            </div>
          </div>
          <SearchBar variant="compact" />
        </div>
      </div>

      {/* Results */}
      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-foreground">
            {majstori.length} {category.name.toLowerCase()}{majstori.length !== 1 ? 'a' : ''} pronađeno
          </h2>
        </div>

        {majstori.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            <p className="text-muted-foreground">
              Trenutno nema registrovanih {category.name.toLowerCase()}a.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
