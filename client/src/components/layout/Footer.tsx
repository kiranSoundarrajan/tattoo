import React from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
} from 'lucide-react';
import { useStudioSettings } from '../../Hooks/useStudioSettings';

const QUICK_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/artists', label: 'Artists' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/preview-3d', label: '3D Preview' },
  { path: '/services', label: 'Services' },
  { path: '/booking', label: 'Book Now' },
  { path: '/contact', label: 'Contact' },
];

const Footer: React.FC = () => {
  const {
    studioName,
    tagline,
    address,
    phone,
    email,
    hours,
    instagram,
    facebook,
    twitter,
  } = useStudioSettings();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="container mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.9fr] gap-8 lg:gap-10 items-start">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white font-extrabold text-xs tracking-tight">
                  INK
                </span>
              </div>
              <div className="leading-tight">
                <span className="text-base font-bold block text-white">
                  {studioName}
                </span>
                <span className="text-xs text-gray-400">Custom Ink & Piercing</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {tagline}
            </p>
          </div>

          {/* Quick Links (balanced 2-column grid so all 4 columns match height) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Info
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors break-all">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>{hours}</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-3 mb-5">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={17} />
              </a>
              <a
                href={twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={17} />
              </a>
            </div>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-full sm:w-fit px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg inline-flex items-center justify-center gap-2 text-xs font-medium text-gray-200 transition-colors"
            >
              <ArrowUp size={14} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-gray-400 text-xs">
          <p>
            © {currentYear} {studioName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link to="/booking" className="hover:text-white transition-colors">
              Book Now
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
