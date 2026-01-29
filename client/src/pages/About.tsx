import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Our Mission',
      description: 'To transform personal stories into timeless art through exceptional tattoo craftsmanship.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Committed to the highest standards of artistry, safety, and customer service.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion',
      description: 'Driven by our love for art and dedication to creating meaningful tattoos.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community',
      description: 'Building lasting relationships with our clients and supporting local artists.',
    },
  ];

  const stats = [
    { number: '13+', label: 'Years Experience' },
    { number: '10k+', label: 'Tattoos Created' },
    { number: '15+', label: 'Award Wins' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-red-600">Story</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Since 2010, Ink Masters has been at the forefront of tattoo artistry, 
              combining traditional techniques with modern innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="w-full h-96 rounded-2xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1605648480911-8815d2e0356b?auto=format&fit=crop&w=800"
                    alt="Tattoo studio interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1605648480911-8815d2e0356b?auto=format&fit=crop&w=400"
                    alt="Artist at work"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                From Humble Beginnings
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded by master tattoo artist Alex Rivera, Ink Masters started 
                  as a small studio with a big vision. Alex's passion for art and 
                  dedication to craftsmanship quickly gained recognition in the 
                  tattoo community.
                </p>
                <p>
                  Over the years, we've grown into a premier tattoo studio, attracting 
                  talented artists from around the world. Each artist brings their 
                  unique style and expertise, creating a diverse and collaborative 
                  environment.
                </p>
                <p>
                  Our commitment to excellence has earned us numerous awards and 
                  the trust of thousands of clients. We believe that every tattoo 
                  tells a story, and we're honored to be part of those stories.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-red-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Meet Our Family
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A team of passionate artists dedicated to creating exceptional tattoos
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-300 text-lg mb-8">
              Our artists come from diverse backgrounds and specialize in different 
              styles, but they all share a common dedication to their craft. From 
              traditional American to Japanese, realism to watercolor, our team 
              has the expertise to bring any vision to life.
            </p>
            <p className="text-gray-300 text-lg">
              We believe in continuous learning and regularly participate in tattoo 
              conventions, workshops, and competitions to stay at the cutting edge 
              of tattoo artistry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;