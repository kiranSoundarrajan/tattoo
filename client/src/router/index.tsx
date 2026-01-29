import { createBrowserRouter } from 'react-router-dom';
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
import Admin from '../pages/Admin';
import AdminLogin from '../pages/AdminLogin';
import NotFound from '../pages/NotFound';
import ProtectedRoute from '../components/auth/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'gallery',
        children: [
          {
            index: true,
            element: <Gallery />,
          },
          {
            path: ':id',
            element: <GalleryDetail />,
          },
        ],
      },
      {
        path: 'artists',
        children: [
          {
            index: true,
            element: <Artists />,
          },
          {
            path: ':id',
            element: <ArtistDetail />,
          },
        ],
      },
      {
        path: 'services',
        element: <Services />,
      },
      {
        path: 'booking',
        element: <Booking />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'admin/login',
        element: <AdminLogin />,
      },
      {
        path: 'admin/*',
        element: (
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);