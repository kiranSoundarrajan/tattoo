import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Phone, LogOut } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { USER_ROLES } from '../../constants/permissions';
import { useStudioSettings } from '../../Hooks/useStudioSettings';
import Button from '../ui/button';
import ThemeToggle from '../ui/ThemeToggle';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/artists', label: 'Artists' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/preview-3d', label: '3D Preview' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
  { path: '/booking', label: 'Book Now' },
] as const;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const isRegularUser = user?.role === USER_ROLES.USER;
  const { studioName, phone, instagram, facebook } = useStudioSettings();

  const currentPath =
    location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1)
      : location.pathname;

  const isActive = (path: string) =>
    path === '/'
      ? currentPath === '/'
      : currentPath === path || currentPath.startsWith(`${path}/`);

  // Close mobile/tablet drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close drawer on Escape key or when resizing into desktop layout
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  return (
    <>
      <nav className="site-navbar fixed top-0 left-0 right-0 w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-200">
      <div className="container mx-auto px-3 sm:px-4 lg:px-5">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3 xl:gap-5">
          {/* Brand (truncates gracefully on narrow phones & compact laptops) */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-shrink"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-white text-xs sm:text-sm font-extrabold tracking-tight">
                INK
              </span>
            </div>
            <span className="text-gray-900 dark:text-white text-sm sm:text-base lg:text-[15px] xl:text-lg font-bold tracking-wide uppercase truncate max-w-[160px] sm:max-w-[260px] lg:max-w-[155px] xl:max-w-[260px] 2xl:max-w-none">
              {studioName}
            </span>
          </Link>

          {/* Desktop Navigation (lg: 1024px+ compact, xl: 1280px+ spacious with socials) */}
          <div className="hidden lg:flex items-center justify-center gap-2.5 xl:gap-5 2xl:gap-6 flex-shrink-0">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-1 xl:px-1.5 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute left-0 right-0 h-0.5 bg-red-600 dark:bg-red-500 -bottom-0.5"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-shrink-0">
            {/* Show social icons on xl+ so lg (1024px) never feels cramped */}
            <div className="hidden xl:flex items-center gap-2.5 mr-1">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>

            <ThemeToggle />

            {isRegularUser ? (
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="inline-flex items-center gap-1.5 px-1.5 py-1 text-[13px] xl:text-sm font-medium text-gray-700 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400 whitespace-nowrap transition-colors"
                title={`Signed in as ${user.email}`}
              >
                <LogOut size={15} />
                <span className="hidden xl:inline">Sign Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="px-1.5 py-1 text-[13px] xl:text-sm font-medium text-gray-700 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400 whitespace-nowrap transition-colors"
              >
                Login
              </Link>
            )}

            <a href={`tel:${phone}`} className="flex-shrink-0">
              <Button
                variant="primary"
                size="sm"
                className="whitespace-nowrap bg-red-600 hover:bg-red-700 text-white px-3 xl:px-4"
                leftIcon={<Phone size={14} />}
              >
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile & Tablet Controls (< 1024px) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <a
              href={`tel:${phone}`}
              aria-label="Call studio"
              className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors inline-flex items-center justify-center sm:px-3 sm:gap-1.5"
            >
              <Phone size={16} />
              <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
                Call Now
              </span>
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 rounded-lg text-gray-800 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 transition-colors"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>
      </nav>

      {/* Mobile & Tablet Backdrop + Slide-down Drawer (outside <nav> so backdrop-blur doesn't trap fixed positioning) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-black/45 backdrop-blur-[1px] z-40"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="site-navbar-mobile lg:hidden fixed inset-x-0 top-16 sm:top-20 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-xl max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {/* Navigation links (2-column grid on tablets/wide phones, 1-column on small phones) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center px-3.5 py-2.5 min-h-[44px] rounded-xl text-base font-medium transition-colors ${
                          active
                            ? 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                {/* Auth + Social + Call footer strip inside drawer */}
                <div className="pt-3 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between sm:justify-start gap-4">
                    {isRegularUser ? (
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(logout());
                          setIsOpen(false);
                        }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40"
                      >
                        <LogOut size={16} />
                        <span>Sign Out ({user.name})</span>
                      </button>
                    ) : (
                      <Link
                        to="/login"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        Login
                      </Link>
                    )}

                    <div className="flex items-center gap-2.5">
                      <a
                        href={instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                      >
                        <Instagram size={17} />
                      </a>
                      <a
                        href={facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Facebook size={17} />
                      </a>
                    </div>
                  </div>

                  <a
                    href={`tel:${phone}`}
                    className="sm:hidden inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
                  >
                    <Phone size={16} />
                    <span>Call {phone}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
