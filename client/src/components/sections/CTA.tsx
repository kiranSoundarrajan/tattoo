import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, MessageCircle, Shield } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { useStudioSettings } from '../../Hooks/useStudioSettings';
import Button from '../ui/button';

const CTA: React.FC = () => {
  const home = useAppSelector((state) => state.content.content?.home);
  const { phone } = useStudioSettings();

  const ctaTitle = home?.ctaTitle || 'Ready to Start Your Tattoo Journey?';
  const ctaSubtitle =
    home?.ctaSubtitle ||
    "Book your free consultation today and let's create something amazing together.";

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl font-bold mb-6">{ctaTitle}</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{ctaSubtitle}</p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link to="/booking">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
              leftIcon={<Calendar className="w-5 h-5" />}
            >
              Book Consultation
            </Button>
          </Link>
          <a href={`tel:${phone}`}>
            <Button
              size="lg"
              variant="ghost"
              className="border border-white/70 text-white hover:bg-white/10 hover:text-white"
              leftIcon={<Phone className="w-5 h-5" />}
            >
              Call: {phone}
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-600/20 text-red-400 mb-3">
              <Calendar className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-1">Free Consultation</h4>
            <p className="text-gray-400 text-sm">30-minute session to discuss your ideas</p>
          </div>
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600/20 text-blue-400 mb-3">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-1">Custom Artwork</h4>
            <p className="text-gray-400 text-sm">Preview your design before ink hits skin</p>
          </div>
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600/20 text-green-400 mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-1">Safe & Sterile</h4>
            <p className="text-gray-400 text-sm">Medical-grade sterilization protocols</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
