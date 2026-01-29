// src/components/sections/CTA.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, MessageCircle, Shield } from 'lucide-react';
import Button from '../ui/button';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Tattoo Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book your free consultation today and let's create something amazing together
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                leftIcon={<Calendar className="w-5 h-5" />}
              >
                Book Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                leftIcon={<Phone className="w-5 h-5" />}
              >
                Call: (123) 456-7890
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-600/20 text-red-400 mb-4">
                  <Calendar className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white mb-2">Free Consultation</h4>
                <p className="text-gray-300 text-sm">
                  30-minute consultation to discuss your ideas
                </p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600/20 text-blue-400 mb-4">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white mb-2">Digital Design</h4>
                <p className="text-gray-300 text-sm">
                  Preview your design before the appointment
                </p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600/20 text-green-400 mb-4">
                  <Shield className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white mb-2">Safe & Sterile</h4>
                <p className="text-gray-300 text-sm">
                  Medical-grade sterilization protocols
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;