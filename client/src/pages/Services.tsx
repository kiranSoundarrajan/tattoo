import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, DollarSign, Shield } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { resolveMediaUrl } from '../utils/media';
import Button from '../components/ui/button';

const Services: React.FC = () => {
  const services = useAppSelector((state) => state.content.services);
  const meta = useAppSelector((state) => state.content.content?.services_meta);

  const heroTitle = meta?.heroTitle || 'Our';
  const heroHighlight = meta?.heroHighlight || 'Services';
  const heroSubtitle =
    meta?.heroSubtitle ||
    'From custom designs to cover-ups, we offer comprehensive tattoo services with artistic excellence and safety.';
  const processSteps = meta?.processSteps || [];
  const safetyTitle = meta?.safetyTitle || 'Hygiene & Safety Standards';
  const safetyItems = meta?.safetyItems || [];
  const safetyImageUrl =
    resolveMediaUrl(meta?.safetyImageUrl) || '/images/safety-studio.jpg';

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {heroTitle} <span className="text-red-600">{heroHighlight}</span>
            </h1>
            <p className="text-xl text-gray-600">{heroSubtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col ${
                service.popular ? 'border-2 border-red-500' : ''
              }`}
            >
              {service.popular && (
                <div className="bg-red-600 text-white text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-gray-700 font-medium">
                      <DollarSign className="w-4 h-4 mr-1.5" /> Price
                    </span>
                    <span className="font-bold text-gray-900">{service.priceLabel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-gray-700 font-medium">
                      <Clock className="w-4 h-4 mr-1.5" /> Duration
                    </span>
                    <span className="font-bold text-gray-900">{service.duration}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/booking?service=${encodeURIComponent(service.title)}`}
                  className="mt-auto"
                >
                  <Button
                    variant={service.popular ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    Book This Service
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {processSteps.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl shadow-lg text-center"
                >
                  <div className="text-5xl font-bold text-red-600/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {safetyItems.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-5">
                <Shield className="w-4 h-4 mr-2" /> Your Safety First
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{safetyTitle}</h2>
              <div className="space-y-3">
                {safetyItems.map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={safetyImageUrl}
                alt="Clean tattoo studio"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Tattoo?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a free consultation to discuss your ideas and get started
          </p>
          <Link to="/booking">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
            >
              Book Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
