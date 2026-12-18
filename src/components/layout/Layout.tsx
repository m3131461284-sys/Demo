import { Outlet } from 'react-router-dom';
import { resetAllDemoData } from '../../services/orderService';
import { selectCartCount, useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import { FlyToCartLayer } from '../motion/FlyToCartLayer';
import { PageTransition } from '../motion/PageTransition';
import { MiniCart } from '../shop/MiniCart';
import { ToastViewport } from '../ui/Toast';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { TopBar } from './TopBar';
import { WhatsAppFab } from './WhatsAppFab';

export function Layout() {
  const lines = useCartStore((s) => s.lines);
  const cartCount = selectCartCount(lines);
  const setMiniCartOpen = useUiStore((s) => s.setMiniCartOpen);
  const pushToast = useUiStore((s) => s.pushToast);

  const handleResetDemoData = () => {
    resetAllDemoData();
    pushToast('Demo cart, orders, and stock overrides reset', 'info');
  };

  return (
    <div className="flex min-h-screen flex-col bg-sz-mist text-sz-navy">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-sz-deep focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sz-white"
      >
        Skip to main content
      </a>
      <DemoBanner />
      <TopBar />
      <Header cartCount={cartCount} onCartClick={() => setMiniCartOpen(true)} />
      <main id="main-content" className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer onResetDemoData={handleResetDemoData} />
      <WhatsAppFab />
      <MiniCart />
      <ToastViewport />
      <FlyToCartLayer />
    </div>
  );
}
