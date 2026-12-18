import { AnimatePresence, m } from 'motion/react';
import { FormEvent, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, X } from 'lucide-react';
import logo from '../../assets/brand/split-zone-logo.png';
import { company } from '../../config/company';
import { primaryNav } from '../../config/nav';
import { cn } from '../../lib/cn';
import { easeSmooth } from '../../lib/motion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchQueryChange: (val: string) => void;
  cartCount: number;
}

export function MobileMenu({
  open,
  onClose,
  searchQuery,
  onSearchQueryChange,
  cartCount,
}: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    onClose();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="mobile-menu"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.22, ease: easeSmooth }}
          className="fixed inset-0 z-50 flex flex-col bg-sz-white text-sz-navy lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between border-b border-sz-mist px-4 py-3">
            <Link to="/" onClick={onClose} className="inline-flex items-center gap-3 no-underline">
              <img
                src={logo}
                alt={company.name}
                width={64}
                height={64}
                className="h-16 w-auto object-contain"
              />
              <span className="font-display text-lg font-bold text-sz-deep">{company.name}</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sz-mist bg-sz-mist text-sz-deep hover:bg-sz-mid hover:text-sz-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-6">
            <form onSubmit={handleSubmit} role="search" aria-label="Search products">
              <label htmlFor="mobile-header-search" className="sr-only">
                Search products
              </label>
              <div className="flex gap-2">
                <input
                  id="mobile-header-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="Search air conditioners..."
                  className="min-h-11 flex-1 rounded-xl border border-sz-mid/30 bg-sz-mist px-4 text-sm text-sz-navy placeholder:text-sz-navy/60"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-sz-deep px-4 text-sm font-semibold text-sz-white hover:bg-sz-mid"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>

            <nav aria-label="Mobile primary navigation">
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {primaryNav.map((item, index) => (
                  <m.li
                    key={item.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.25, ease: easeSmooth }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-11 items-center rounded-xl px-4 py-2.5 text-base font-semibold no-underline transition-colors',
                          isActive
                            ? 'bg-sz-deep text-sz-white'
                            : 'text-sz-navy hover:bg-sz-mist hover:text-sz-mid',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </m.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto border-t border-sz-mist pt-4">
              <Link
                to="/cart"
                onClick={onClose}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sz-mid px-4 py-3 text-base font-semibold text-sz-white no-underline hover:bg-sz-deep"
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                <span>
                  View cart (<span className="num">{cartCount}</span>)
                </span>
              </Link>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
