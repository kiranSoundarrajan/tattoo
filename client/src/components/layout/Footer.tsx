// src/components/layout/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  ArrowUp,
  Shield
} from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../utils/constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Description */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-black rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">INK</span>
              </div>
              <div>
                <span className="text-2xl font-bold block">INK MASTERS</span>
                <span className="text-sm text-gray-400">Tattoo Studio</span>
              </div>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-sm"
            >
              Premium tattoo studio offering custom designs with award-winning artists since 2010. 
              Transform your ideas into permanent masterpieces.
            </motion.p>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-white"
            >
              Quick Links
            </motion.h3>
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-3"
            >
              {[
                { path: '/', label: 'Home' },
                { path: '/artists', label: 'Artists' },
                { path: '/gallery', label: 'Gallery' },
                { path: '/services', label: 'Services' },
                { path: '/booking', label: 'Book Now' },
                { path: '/contact', label: 'Contact' },
                { path: '/admin/login', label: 'Admin Panel', icon: <Shield className="w-4 h-4" /> },
              ].map((item, index) => (
                <motion.li
                  key={item.path}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-red-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.icon && <span className="mr-2">{item.icon}</span>}
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Contact Info */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-white"
            >
              Contact Info
            </motion.h3>
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-4"
            >
              {[
                { icon: MapPin, text: CONTACT_INFO.ADDRESS },
                { icon: Phone, text: CONTACT_INFO.PHONE },
                { icon: Mail, text: CONTACT_INFO.EMAIL },
                { icon: Clock, text: CONTACT_INFO.HOURS },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <item.icon className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{item.text}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Social Media & Newsletter */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-white"
            >
              Follow Us
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex space-x-4 mb-6"
            >
              {[
                { icon: Instagram, href: SOCIAL_LINKS.INSTAGRAM, color: 'hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-600 hover:to-orange-500' },
                { icon: Facebook, href: SOCIAL_LINKS.FACEBOOK, color: 'hover:bg-blue-600' },
                { icon: Twitter, href: SOCIAL_LINKS.TWITTER, color: 'hover:bg-sky-500' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center transition-all duration-300 ${social.color}`}
                >
                  <social.icon size={18} className="text-gray-300" />
                </motion.a>
              ))}
            </motion.div>

            {/* Admin Quick Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <Link
                to="/admin/login"
                className="flex items-center justify-center gap-2 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-300 group"
              >
                <Shield className="w-5 h-5 group-hover:text-red-400" />
                <span>Admin Dashboard</span>
              </Link>
            </motion.div>

            {/* Back to Top Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="w-full py-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-300 group"
            >
              <ArrowUp size={18} className="group-hover:animate-bounce" />
              <span>Back to Top</span>
            </motion.button>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-8 pt-8"
        />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>© {currentYear} Ink Masters Tattoo Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin/login" className="text-red-400 hover:text-red-300 font-medium">
              Admin
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;