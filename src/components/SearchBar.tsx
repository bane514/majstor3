import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  className?: string;
  variant?: 'hero' | 'compact';
  defaultValue?: string;
}

export function SearchBar({ className, variant = 'hero', defaultValue = '' }: SearchBarProps) {
  const [city, setCity] = useState(defaultValue);
  const [isLocating, setIsLocating] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      navigate(`/pretraga?grad=${encodeURIComponent(city.trim())}`);
    } else {
      navigate('/pretraga');
    }
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Vaš pretraživač ne podržava geolokaciju.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        navigate(`/pretraga?lat=${latitude}&lng=${longitude}`);
        setIsLocating(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('Nije moguće dobiti vašu lokaciju. Molimo unesite grad ručno.');
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSearch} className={cn("flex gap-2", className)}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Unesite grad..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <Button type="submit" size="sm">
          Traži
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSearch} className={cn("w-full max-w-xl mx-auto", className)}>
      <div className="relative">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Unesite grad ili mesto..."
              className="search-input pl-12"
            />
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleGeolocation}
              disabled={isLocating}
              className="bg-white/90 backdrop-blur-sm border-0 shadow-md hover:bg-white text-foreground"
            >
              {isLocating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <MapPin className="w-5 h-5" />
              )}
              <span className="hidden sm:inline ml-2">Moja lokacija</span>
            </Button>
            <Button
              type="submit"
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/30"
            >
              <Search className="w-5 h-5 sm:mr-2" />
              <span className="hidden sm:inline">Traži</span>
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
