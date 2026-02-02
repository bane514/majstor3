import { Link } from 'react-router-dom';
import { Phone, MapPin, Star, BadgeCheck } from 'lucide-react';
import type { MajstorProfile } from '@/lib/mock-data';
import { getCategoryName } from '@/lib/categories';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MajstorCardProps {
  majstor: MajstorProfile;
  className?: string;
  style?: React.CSSProperties;
}

function formatDistance(meters?: number): string {
  if (!meters) return '';
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

export function MajstorCard({ majstor, className, style }: MajstorCardProps) {
  const handlePhoneClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (majstor.phone) {
      window.location.href = `tel:${majstor.phone}`;
    }
  };

  return (
    <Link
      to={`/majstori/${majstor.category}/${majstor.slug}`}
      className={cn("block feed-card group", className)}
      style={style}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg">
            {majstor.full_name.charAt(0)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {majstor.full_name}
            </h3>
            {majstor.is_verified && (
              <BadgeCheck className="w-5 h-5 text-success flex-shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
              {getCategoryName(majstor.category)}
            </span>
            {majstor.rating > 0 && (
              <span className="inline-flex items-center gap-1">
                <Star className="w-4 h-4 text-warning fill-warning" />
                {majstor.rating.toFixed(1)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {majstor.city && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {majstor.city}
              </span>
            )}
            {majstor.distance_meters && (
              <span className="font-medium text-primary">
                {formatDistance(majstor.distance_meters)}
              </span>
            )}
          </div>
        </div>

        {/* Call Button */}
        {majstor.phone && (
          <Button
            variant="default"
            size="sm"
            className="flex-shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground shadow-md"
            onClick={handlePhoneClick}
          >
            <Phone className="w-4 h-4 mr-1" />
            Pozovi
          </Button>
        )}
      </div>

      {/* Bio preview */}
      {majstor.bio && (
        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {majstor.bio}
        </p>
      )}

      {/* Claim CTA for unverified */}
      {!majstor.is_verified && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-xs text-accent font-medium">
            Da li je ovo vaš profil? Preuzmite ga →
          </p>
        </div>
      )}
    </Link>
  );
}
