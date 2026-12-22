import mongoose from 'mongoose';
import User from './User';
import Contact from './Contact';
import Gallery from './Gallery';
import Artist from './Artist';

const db = {
  mongoose,
  User,
  Contact,
  Gallery,
  Artist,
};

export { User, Contact, Gallery, Artist };
export default db;
