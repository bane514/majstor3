import { Link } from 'react-router-dom';
import { Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { categories } from '@/lib/categories';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">M</span>
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            Majstor<span className="text-accent">naKlik</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/pretraga"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Pronađi majstora
          </Link>
          <Link
            to="/majstori/vodoinstalater"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Kategorije
          </Link>
          <Button variant="outline" size="sm" asChild>
            <Link to="/prijava">
              <User className="w-4 h-4 mr-2" />
              Prijava
            </Link>
          </Button>
        </nav>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <nav className="flex flex-col gap-4 mt-8">
              <Link
                to="/pretraga"
                className="text-lg font-medium hover:text-primary transition-colors"
              >
                Pronađi majstora
              </Link>
              <div className="border-t border-border pt-4">
                <p className="text-sm font-semibold text-muted-foreground mb-3">Kategorije</p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.slice(0, 8).map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/majstori/${cat.id}`}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <span>{cat.icon}</span>
                      <span className="text-sm">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="border-t border-border pt-4 mt-auto">
                <Button className="w-full" asChild>
                  <Link to="/prijava">
                    <User className="w-4 h-4 mr-2" />
                    Prijava
                  </Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
