import * as yup from 'yup';

// Contact form validation schema
export const contactSchema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  phone: yup.string().optional().matches(/^[\+]?[1-9][\d]{0,15}$/, 'Invalid phone number'),
  subject: yup.string().required('Subject is required').min(5, 'Subject must be at least 5 characters'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
});

// Appointment form validation schema
export const appointmentSchema = yup.object().shape({
  artistId: yup.string().required('Please select an artist'),
  date: yup.string().required('Please select a date'),
  time: yup.string().required('Please select a time'),
  duration: yup.number().required('Duration is required').min(1, 'Minimum duration is 1 hour'),
  service: yup.string().required('Please select a service'),
  description: yup.string().optional(),
  clientName: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  clientEmail: yup.string().required('Email is required').email('Invalid email address'),
  clientPhone: yup.string().required('Phone number is required'),
});

// Login validation schema
export const loginSchema = yup.object().shape({
  email: yup.string().required('Email is required').email('Invalid email address'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
});

// Register validation schema
export const registerSchema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
  confirmPassword: yup.string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});