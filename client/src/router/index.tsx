import React, { Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import About from '../pages/About';
import Gallery from '../pages/Gallery';
import GalleryDetail from '../pages/GalleryDetail';
import Artists from '../pages/Artists';
import ArtistDetail from '../pages/ArtistDetail';
import Services from '../pages/Services';
import Booking from '../pages/Booking';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const TattooPreview3D = React.lazy(() => import('../pages/TattooPreview3D'));
import UserLogin from '../pages/auth/UserLogin';
import UserRegister from '../pages/auth/UserRegister';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';
import VerifyEmail from '../pages/auth/VerifyEmail';
import AdminLogin from '../pages/auth/AdminLogin';
import AdminRegister from '../pages/auth/AdminRegister';
import SuperAdminLogin from '../pages/auth/SuperAdminLogin';
import AdminLayout from '../components/admin/AdminLayout';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageHome from '../pages/admin/ManageHome';
import ManageAbout from '../pages/admin/ManageAbout';
import ManageServices from '../pages/admin/ManageServices';
import ManageArtists from '../pages/admin/ManageArtists';
import ManageGallery from '../pages/admin/ManageGallery';
import ManageBookings from '../pages/admin/ManageBookings';
import ManageContacts from '../pages/admin/ManageContacts';
import ManageSettings from '../pages/admin/ManageSettings';
import ManageAdmins from '../pages/admin/ManageAdmins';
import AdminProfile from '../pages/admin/AdminProfile';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import { USER_ROLES } from '../constants/permissions';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      {
        path: 'gallery',
        children: [
          { index: true, element: <Gallery /> },
          { path: ':id', element: <GalleryDetail /> },
        ],
      },
      {
        path: 'artists',
        children: [
          { index: true, element: <Artists /> },
          { path: ':id', element: <ArtistDetail /> },
        ],
      },
      { path: 'services', element: <Services /> },
      {
        path: 'preview-3d',
        element: (
          <Suspense fallback={<LoadingSpinner fullScreen />}>
            <TattooPreview3D />
          </Suspense>
        ),
      },
      { path: 'booking', element: <Booking /> },
      { path: 'contact', element: <Contact /> },
      { path: 'login', element: <UserLogin /> },
      { path: 'register', element: <UserRegister /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  // Email verification & password recovery
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/reset-password', element: <ResetPassword /> },
  { path: '/verify-email', element: <VerifyEmail /> },

  // Separate authentication portals
  { path: '/admin/login', element: <AdminLogin /> },
  { path: '/admin/register', element: <AdminRegister /> },
  { path: '/super-admin/login', element: <SuperAdminLogin /> },

  // Normal Admin & Super Admin shared panel (each route strictly permission-gated)
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      {
        path: 'home',
        element: (
          <ProtectedRoute requiredPermission="home">
            <ManageHome />
          </ProtectedRoute>
        ),
      },
      {
        path: 'about',
        element: (
          <ProtectedRoute requiredPermission="about">
            <ManageAbout />
          </ProtectedRoute>
        ),
      },
      {
        path: 'services',
        element: (
          <ProtectedRoute requiredPermission="services">
            <ManageServices />
          </ProtectedRoute>
        ),
      },
      {
        path: 'artists',
        element: (
          <ProtectedRoute requiredPermission="artists">
            <ManageArtists />
          </ProtectedRoute>
        ),
      },
      {
        path: 'gallery',
        element: (
          <ProtectedRoute requiredPermission="gallery">
            <ManageGallery />
          </ProtectedRoute>
        ),
      },
      {
        path: 'bookings',
        element: (
          <ProtectedRoute requiredPermission="bookings">
            <ManageBookings />
          </ProtectedRoute>
        ),
      },
      {
        path: 'contacts',
        element: (
          <ProtectedRoute requiredPermission="contacts">
            <ManageContacts />
          </ProtectedRoute>
        ),
      },
      {
        path: 'settings',
        element: (
          <ProtectedRoute requiredPermission="settings">
            <ManageSettings />
          </ProtectedRoute>
        ),
      },
      { path: 'profile', element: <AdminProfile /> },
    ],
  },

  // Super Admin exclusive console
  {
    path: '/super-admin',
    element: (
      <ProtectedRoute
        allowedRoles={[USER_ROLES.SUPER_ADMIN]}
        redirectTo="/super-admin/login"
      >
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/super-admin/admins" replace /> },
      { path: 'admins', element: <ManageAdmins /> },
    ],
  },
]);
