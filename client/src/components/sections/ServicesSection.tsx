// src/components/sections/ServicesSection.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Brush, Shield, Clock, DollarSign, CheckCircle } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Custom Tattoos',
      description: 'Unique designs created specifically for you',
      price: 'Starting at $200',
      duration: '2-6 hours',
      features: ['Free consultation', 'Digital preview', 'Unlimited revisions']
    },
    {
      icon: <Brush className="w-8 h-8" />,
      title: 'Cover-ups',
      description: 'Transform old tattoos into new masterpieces',
      price: 'Starting at $300',
      duration: '3-8 hours',
      features: ['Expert design', 'Color matching', 'Layering techniques']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Touch-ups',
      description: 'Refresh and maintain your existing tattoos',
      price: 'Starting at $50',
      duration: '30-90 min',
      features: ['Color refresh', 'Line sharpening', 'Free assessment']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-red-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Professional tattoo services with the highest standards of safety and artistry
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-600 mb-6">
                {service.icon}
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              {/* Price & Duration */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="text-2xl font-bold text-gray-900">{service.price}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="text-gray-700">{service.duration}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button className="w-full mt-8 py-3 bg-gray-900 hover:bg-black text-white font-medium rounded-lg transition-colors">
                Book This Service
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;