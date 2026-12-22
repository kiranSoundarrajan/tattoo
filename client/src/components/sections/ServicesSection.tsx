import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Palette,
  Brush,
  Shield,
  Sparkles,
  MessageCircle,
  Award,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { useAppSelector } from '../../store/hooks';

const ICON_MAP: Readonly<Record<string, React.ReactNode>> = {
  Palette: <Palette className="w-7 h-7" />,
  Brush: <Brush className="w-7 h-7" />,
  Shield: <Shield className="w-7 h-7" />,
  Sparkles: <Sparkles className="w-7 h-7" />,
  MessageCircle: <MessageCircle className="w-7 h-7" />,
  Award: <Award className="w-7 h-7" />,
};

const ServicesSection: React.FC = () => {
  const services = useAppSelector((state) => state.content.services).slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-red-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Professional tattoo services with the highest standards of safety and artistry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-600 mb-6">
                {ICON_MAP[service.icon] || ICON_MAP.Palette}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>

              <div className="flex items-center justify-between mb-6 text-sm">
                <span className="text-lg font-bold text-gray-900">
                  {service.priceLabel}
                </span>
                <span className="inline-flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-1.5" />
                  {service.duration}
                </span>
              </div>

              <ul className="space-y-2.5 mb-8">
                {service.features.slice(0, 4).map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/booking?service=${encodeURIComponent(service.title)}`}
                className="mt-auto w-full py-3 bg-gray-900 hover:bg-black text-white text-center font-medium rounded-lg transition-colors"
              >
                Book This Service
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
