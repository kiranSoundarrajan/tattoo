import sequelize from '../config/database';
import User from './user';
import Contact from './Contact';
import Gallery from './Gallery';
import Artist from './Artist';

const db = {
  sequelize,
  User,
  Contact,
  Gallery,
  Artist,
};

// Define relationships if any
// Example: User.hasMany(Contact);

export default db;