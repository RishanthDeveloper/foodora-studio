import { Navbar } from './Navbar';
import { MobileMenu } from './MobileMenu';
import { Footer } from './Footer';
import { ToastContainer } from '../common/ToastContainer';
import { ScrollToTop } from '../common/ScrollToTop';

export function Layout({ children, cartCount = 0 }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-body dark:bg-dark-bg dark:text-dark-text transition-colors duration-200">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar cartCount={cartCount} />
      <MobileMenu />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <ToastContainer />
      <ScrollToTop />
    </div>
  );
}
