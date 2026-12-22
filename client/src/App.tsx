import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useAppDispatch } from './store/hooks';
import { fetchSiteContent } from './store/slices/contentSlice';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toaster from './components/ui/Toaster';

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 80 });
    dispatch(fetchSiteContent());
  }, [dispatch]);

  return (
    <div className="site-shell min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-black transition-colors duration-200">
      <Navbar />
      <main className="min-h-screen pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
