import { Link } from 'react-router-dom';
import { categories } from '@/lib/categories';

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M</span>
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                Majstor<span className="text-accent">naKlik</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Pronađite pouzdane majstore u vašem kraju brzo i jednostavno.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Kategorije</h4>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/majstori/${cat.id}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Linkovi</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/pretraga"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Pronađi majstora
                </Link>
              </li>
              <li>
                <Link
                  to="/prijava"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Prijavi se kao majstor
                </Link>
              </li>
              <li>
                <Link
                  to="/o-nama"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  O nama
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Kontakt</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>info@majstornaklik.rs</li>
              <li>+381 11 123 4567</li>
              <li>Beograd, Srbija</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Majstor na Klik. Sva prava zadržana.
          </p>
          <div className="flex gap-4">
            <Link
              to="/uslovi"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Uslovi korišćenja
            </Link>
            <Link
              to="/privatnost"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privatnost
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
