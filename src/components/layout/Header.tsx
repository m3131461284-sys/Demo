import { FormEvent, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart } from 'lucide-react';
import logo from '../../assets/brand/split-zone-logo.png';
import { company } from '../../config/company';
import { primaryNav } from '../../config/nav';
import { cn } from '../../lib/cn';
import { MobileMenu } from './MobileMenu';

interface HeaderProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sz-mid/15 bg-sz-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-6">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-3 no-underline"
          aria-label={`${company.name} home`}
        >
          <img
            src={logo}
            alt={company.name}
            width={64}
            height={64}
            className="h-16 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="block font-heading text-lg leading-tight text-sz-deep">
              {company.name}
            </span>
            <span className="block text-xs text-sz-navy/80">{company.tagline}</span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="m-0 flex list-none items-center gap-1 p-0">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-semibold no-underline transition-colors',
                      isActive
                        ? 'bg-sz-mist text-sz-deep'
                        : 'text-sz-navy hover:bg-sz-mist hover:text-sz-mid',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search products"
            className="hidden items-center md:flex"
          >
            <label htmlFor="desktop-header-search" className="sr-only">
              Search products
            </label>
            <div className="relative flex items-center">
              <input
                id="desktop-header-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="min-h-11 w-44 rounded-xl border border-sz-mid/25 bg-sz-mist pr-10 pl-3 text-sm text-sz-navy placeholder:text-sz-navy/60 xl:w-56"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-1 inline-flex h-9 w-9 items-center justify-center rounded-lg text-sz-deep hover:bg-sz-mid hover:text-sz-white"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {onCartClick ? (
            <button
              type="button"
              onClick={onCartClick}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-sz-mid/20 bg-sz-mist px-3 text-sz-deep hover:bg-sz-mid hover:text-sz-white"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              <span
                aria-live="polite"
                className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-sz-deep px-1.5 py-0.5 text-xs font-semibold text-sz-white"
              >
                {cartCount}
              </span>
            </button>
          ) : (
            <Link
              to="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-sz-mid/20 bg-sz-mist px-3 text-sz-deep no-underline hover:bg-sz-mid hover:text-sz-white"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              <span
                aria-live="polite"
                className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-sz-deep px-1.5 py-0.5 text-xs font-semibold text-sz-white"
              >
                {cartCount}
              </span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sz-mid/20 bg-sz-mist text-sz-deep hover:bg-sz-mid hover:text-sz-white lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        cartCount={cartCount}
      />
    </header>
  );
}
