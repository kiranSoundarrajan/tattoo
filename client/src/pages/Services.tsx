import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, DollarSign, Shield } from 'lucide-react';
import Button from '../components/ui/button';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Custom Tattoo Design',
      description: 'Collaborate with our artists to create a unique tattoo that tells your story.',
      price: 'Starting at $150',
      duration: '2-6 hours',
      features: ['Free consultation', 'Custom artwork', 'Multiple revisions', 'Size flexibility'],
      popular: true,
    },
    {
      title: 'Flash Tattoos',
      description: 'Choose from our collection of pre-designed artwork for quick and beautiful tattoos.',
      price: '$100 - $300',
      duration: '1-3 hours',
      features: ['Quick appointment', 'Ready designs', 'Studio specials', 'Small to medium size'],
      popular: false,
    },
    {
      title: 'Tattoo Cover-up',
      description: 'Transform old or unwanted tattoos into beautiful new artwork.',
      price: 'Starting at $200',
      duration: '3-8 hours',
      features: ['Free assessment', 'Custom design', 'Multiple sessions', 'Color correction'],
      popular: false,
    },
    {
      title: 'Touch-up & Repair',
      description: 'Refresh faded tattoos or fix minor imperfections from previous work.',
      price: 'Starting at $50',
      duration: '30-90 mins',
      features: ['Quick session', 'Color refresh', 'Line work fix', 'Affordable pricing'],
      popular: false,
    },
    {
      title: 'Consultation',
      description: 'Discuss your tattoo ideas with our artists before committing to a design.',
      price: 'Free',
      duration: '30 minutes',
      features: ['No obligation', 'Expert advice', 'Price estimate', 'Design discussion'],
      popular: false,
    },
    {
      title: 'Piercing Services',
      description: 'Professional body piercing with highest safety standards and quality jewelry.',
      price: '$30 - $100',
      duration: '15-30 mins',
      features: ['Sterile equipment', 'Quality jewelry', 'Aftercare guidance', 'Multiple options'],
      popular: false,
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'Discuss your ideas with our artists and get expert advice.',
    },
    {
      number: '02',
      title: 'Design',
      description: 'We create custom artwork based on your vision and feedback.',
    },
    {
      number: '03',
      title: 'Appointment',
      description: 'Come in for your scheduled tattoo session with your chosen artist.',
    },
    {
      number: '04',
      title: 'Aftercare',
      description: 'Receive detailed aftercare instructions for optimal healing.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-red-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600">
              From custom designs to cover-ups, we offer comprehensive tattoo services 
              with artistic excellence and safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                  service.popular ? 'border-2 border-red-500' : ''
                }`}
              >
                {service.popular && (
                  <div className="bg-red-600 text-white text-center py-2 font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-700">
                        <DollarSign className="w-5 h-5 mr-2" />
                        <span className="font-medium">Price</span>
                      </div>
                      <span className="font-bold text-gray-900">{service.price}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-700">
                        <Clock className="w-5 h-5 mr-2" />
                        <span className="font-medium">Duration</span>
                      </div>
                      <span className="font-bold text-gray-900">{service.duration}</span>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="font-bold text-gray-900 mb-4">What's Included</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button
                    variant={service.popular ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    Book This Service
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From idea to ink, here's how we bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center h-full">
                  <div className="text-5xl font-bold text-red-600/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 w-full h-0.5 bg-gray-300 transform translate-x-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Your Safety First
              </div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Hygiene & Safety Standards
              </h2>
              
              <div className="space-y-4">
                {[
                  'Single-use, sterile needles for every client',
                  'Medical-grade autoclave sterilization',
                  'Disposable gloves and barrier protection',
                  'Hospital-grade disinfectants',
                  'Licensed and certified artists',
                  'Clean, controlled environment',
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1612459284970-e8a8c6383159?auto=format&fit=crop&w=800"
                  alt="Clean tattoo studio"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Tattoo?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book a free consultation to discuss your ideas and get started
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
              >
                Book Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                View Pricing Guide
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;