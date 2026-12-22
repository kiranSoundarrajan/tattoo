import React, { useEffect, useMemo, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Info,
  Briefcase,
  Users,
  Image,
  Calendar,
  Mail,
  Settings,
  ShieldCheck,
  UserCircle,
  LogOut,
  Menu,
  X,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import {
  AdminPermission,
  buildPermissionSet,
  canAccessPermission,
  USER_ROLES,
} from '../../constants/permissions';

interface NavEntry {
  to: string;
  label: string;
  icon: React.ReactNode;
  permission?: AdminPermission;
  superOnly?: boolean;
}

const SIDEBAR_STORAGE_KEY = 'adminSidebarCollapsed';

const NAV_ITEMS: NavEntry[] = [
  { to: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5 flex-shrink-0" /> },
  { to: '/admin/home', label: 'Home Page', icon: <Home className="w-5 h-5 flex-shrink-0" />, permission: 'home' },
  { to: '/admin/about', label: 'About Page', icon: <Info className="w-5 h-5 flex-shrink-0" />, permission: 'about' },
  { to: '/admin/services', label: 'Services', icon: <Briefcase className="w-5 h-5 flex-shrink-0" />, permission: 'services' },
  { to: '/admin/artists', label: 'Artists', icon: <Users className="w-5 h-5 flex-shrink-0" />, permission: 'artists' },
  { to: '/admin/gallery', label: 'Gallery', icon: <Image className="w-5 h-5 flex-shrink-0" />, permission: 'gallery' },
  { to: '/admin/bookings', label: 'Bookings', icon: <Calendar className="w-5 h-5 flex-shrink-0" />, permission: 'bookings' },
  { to: '/admin/contacts', label: 'Contacts', icon: <Mail className="w-5 h-5 flex-shrink-0" />, permission: 'contacts' },
  { to: '/admin/settings', label: 'Studio Settings', icon: <Settings className="w-5 h-5 flex-shrink-0" />, permission: 'settings' },
  { to: '/super-admin/admins', label: 'Manage Admins', icon: <ShieldCheck className="w-5 h-5 flex-shrink-0" />, superOnly: true },
  { to: '/admin/profile', label: 'My Profile', icon: <UserCircle className="w-5 h-5 flex-shrink-0" /> },
];

const readInitialCollapsed = (): boolean => {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

const AdminLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(readInitialCollapsed);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
    } catch {
      // Ignore storage access errors
    }
  }, [collapsed]);

  const isSuper = user?.role === USER_ROLES.SUPER_ADMIN;
  const permissionSet = useMemo(
    () => buildPermissionSet(user?.permissions),
    [user?.permissions]
  );

  const visibleNav = useMemo(
    () =>
      NAV_ITEMS.filter((item) => {
        if (item.superOnly) return isSuper;
        if (item.permission) {
          return canAccessPermission(user?.role, permissionSet, item.permission);
        }
        return true;
      }),
    [isSuper, permissionSet, user?.role]
  );

  const handleLogout = async () => {
    const loginPath = isSuper ? '/super-admin/login' : '/admin/login';
    await dispatch(logout());
    navigate(loginPath, { replace: true });
  };

  const isActive = (path: string) =>
    path === '/admin'
      ? location.pathname === '/admin' || location.pathname === '/admin/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar (collapsible on desktop, slide-over drawer on mobile) */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 bg-gray-950 text-white flex flex-col transition-all duration-200 ease-in-out ${
          collapsed ? 'w-64 lg:w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div
          className={`h-16 px-4 border-b border-gray-800 flex items-center ${
            collapsed ? 'justify-between lg:justify-center' : 'justify-between'
          }`}
        >
          <Link to="/admin" className="block overflow-hidden">
            {collapsed ? (
              <>
                <span className="hidden lg:inline text-lg font-extrabold tracking-tight">
                  <span className={isSuper ? 'text-amber-400' : 'text-red-500'}>INK</span>
                </span>
                <div className="lg:hidden">
                  <h1 className="text-lg font-bold tracking-wide">
                    <span className={isSuper ? 'text-amber-400' : 'text-red-500'}>INK</span>{' '}
                    {isSuper ? 'Super Admin' : 'Admin'}
                  </h1>
                </div>
              </>
            ) : (
              <div>
                <h1 className="text-lg font-bold tracking-wide whitespace-nowrap">
                  <span className={isSuper ? 'text-amber-400' : 'text-red-500'}>INK</span>{' '}
                  {isSuper ? 'Super Admin' : 'Admin'}
                </h1>
                <p className="text-xs text-gray-400 truncate max-w-[170px]">
                  {user?.name || 'Admin Panel'}
                </p>
              </div>
            )}
          </Link>

          <button
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto overflow-x-hidden">
          {visibleNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              title={item.label}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                collapsed ? 'lg:justify-center lg:px-0' : ''
              } ${
                isActive(item.to)
                  ? item.superOnly
                    ? 'bg-amber-500 text-gray-950'
                    : 'bg-red-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className={`whitespace-nowrap ${collapsed ? 'lg:hidden' : ''}`}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-800 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View Live Site"
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            <span className={`whitespace-nowrap ${collapsed ? 'lg:hidden' : ''}`}>
              View Live Site
            </span>
          </Link>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-red-400 hover:bg-red-950/50 transition-colors ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span className={`whitespace-nowrap ${collapsed ? 'lg:hidden' : ''}`}>
              Sign Out
            </span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            {/* Mobile drawer toggle */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-700"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop collapse/expand toggle */}
            <button
              className="hidden lg:inline-flex p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Open Sidebar' : 'Close Sidebar'}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-5 h-5" />
              ) : (
                <PanelLeftClose className="w-5 h-5" />
              )}
            </button>

            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                isSuper
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {isSuper ? 'Super Admin' : 'Admin'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="text-right hidden sm:block">
              <div className="font-semibold text-gray-900">{user?.name}</div>
              <div className="text-xs text-gray-500">{user?.email}</div>
            </div>
            <Link
              to="/admin/profile"
              className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm"
            >
              {(user?.name || 'A').charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
