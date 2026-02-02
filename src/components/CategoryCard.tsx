import { Link } from 'react-router-dom';
import type { CategoryInfo } from '@/lib/categories';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: CategoryInfo;
  className?: string;
  style?: React.CSSProperties;
}

export function CategoryCard({ category, className, style }: CategoryCardProps) {
  return (
    <Link
      to={`/majstori/${category.id}`}
      className={cn(
        "group flex flex-col items-center p-4 rounded-xl bg-card border border-border",
        "transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent/50",
        "focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
        className
      )}
      style={style}
    >
      <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
        {category.icon}
      </span>
      <span className="font-semibold text-foreground text-center text-sm">
        {category.name}
      </span>
    </Link>
  );
}
