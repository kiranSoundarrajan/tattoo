import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useStudioSettings } from '../Hooks/useStudioSettings';
import { contactsApi } from '../api/services';
import { ContactFormData } from '../types';
import Button from '../components/ui/button';
import Map from '../components/shared/Map';

const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'At least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  phone: yup.string().required('Phone number is required').min(10, 'Enter valid phone number'),
  subject: yup.string().required('Subject is required').min(3, 'At least 3 characters'),
  message: yup.string().required('Message is required').min(10, 'At least 10 characters'),
});

const Contact: React.FC = () => {
  const { studioName, address, phone, email, hours } = useStudioSettings();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: yupResolver(schema) });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await contactsApi.sendMessage(data);
      setIsSubmitted(true);
      reset();
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch (err: any) {
      setSubmitError(err.message || 'Could not send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Us',
      details: address,
      action: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    },
    { icon: <Phone className="w-6 h-6" />, title: 'Call Us', details: phone, action: `tel:${phone}` },
    { icon: <Mail className="w-6 h-6" />, title: 'Email Us', details: email, action: `mailto:${email}` },
    { icon: <Clock className="w-6 h-6" />, title: 'Hours', details: hours },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <section className="py-20 text-center container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get in <span className="text-red-600">Touch</span>
          </h1>
          <p className="text-xl text-gray-600">
            Have questions or ready to book? We're here to help with your tattoo journey.
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-4">
                  {info.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{info.title}</h3>
                {info.action ? (
                  <a
                    href={info.action}
                    target={info.action.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-red-600"
                  >
                    {info.details}
                  </a>
                ) : (
                  <p className="text-sm text-gray-600">{info.details}</p>
                )}
              </div>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <Map address={address} title={studioName} />
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-5 h-fit"
        >
          <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>

          {isSubmitted && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span>Message sent successfully! We'll get back to you soon.</span>
            </div>
          )}

          {submitError && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input
                {...register('name')}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
              <input
                {...register('phone')}
                placeholder="9876543210"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
              {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              {...register('email')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
            <input
              {...register('subject')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
            {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
            <textarea
              rows={5}
              {...register('message')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
            {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
          </div>

          <Button
            type="submit"
            isLoading={isSubmitting}
            leftIcon={<Send className="w-4 h-4" />}
            size="lg"
            className="w-full"
          >
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
