import mongoose from 'mongoose';
import User from './User';
import Artist from './Artist';
import Gallery from './Gallery';
import Service from './Service';
import Appointment from './Appointment';
import Contact from './Contact';
import SiteContent from './SiteContent';

const db = {
  mongoose,
  User,
  Artist,
  Gallery,
  Service,
  Appointment,
  Contact,
  SiteContent,
};

export { User, Artist, Gallery, Service, Appointment, Contact, SiteContent };
export default db;
