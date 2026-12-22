import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { resolveMediaUrl } from '../utils/media';

const VALUE_ICON_MAP: Readonly<Record<string, React.ReactNode>> = {
  Target: <Target className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
};

const About: React.FC = () => {
  const about = useAppSelector((state) => state.content.content?.about);

  const heroTitle = about?.heroTitle || 'Our';
  const heroHighlight = about?.heroHighlight || 'Story';
  const heroSubtitle =
    about?.heroSubtitle ||
    'Since 2010, Ink Masters has been at the forefront of tattoo artistry.';
  const storyTitle = about?.storyTitle || 'From Humble Beginnings';
  const storyParagraphs = about?.storyParagraphs || [
    'Founded with a big vision for exceptional artistry and safety.',
  ];
  const storyImageUrl =
    resolveMediaUrl(about?.storyImageUrl) || '/images/about-studio.jpg';
  const values = about?.values || [];
  const stats = about?.stats || [];
  const teamTitle = about?.teamTitle || 'Meet Our Family';
  const teamSubtitle =
    about?.teamSubtitle ||
    'A team of passionate artists dedicated to creating exceptional tattoos';
  const teamParagraphs = about?.teamParagraphs || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {heroTitle} <span className="text-red-600">{heroHighlight}</span>
            </h1>
            <p className="text-xl text-gray-600">{heroSubtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="w-full h-96 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={storyImageUrl}
              alt="Tattoo studio interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{storyTitle}</h2>
            <div className="space-y-4 text-gray-600">
              {storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {values.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl shadow-lg text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-5">
                    {VALUE_ICON_MAP[value.icon] || VALUE_ICON_MAP.Award}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {stats.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-red-600 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold mb-4">{teamTitle}</h2>
          <p className="text-gray-300 text-lg mb-8">{teamSubtitle}</p>
          <div className="space-y-4 text-gray-300">
            {teamParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
