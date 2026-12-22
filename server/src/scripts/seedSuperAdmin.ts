import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import connectDB from '../config/database';
import { env } from '../config/env';
import { ADMIN_PERMISSIONS, USER_ROLES } from '../constants/permissions';
import User from '../models/User';

const seedSuperAdmin = async () => {
  const email = env.SUPER_ADMIN_EMAIL;
  const password = env.SUPER_ADMIN_PASSWORD;
  const name = env.SUPER_ADMIN_NAME;

  if (!email || !password) {
    console.error(
      'Missing SUPER_ADMIN_EMAIL or SUPER_ADMIN_PASSWORD in server/.env'
    );
    process.exit(1);
  }

  if (password.length < 8) {
    console.error('SUPER_ADMIN_PASSWORD must be at least 8 characters');
    process.exit(1);
  }

  await connectDB();

  const hashedPassword = await bcrypt.hash(password, 12);
  const existing = await User.findOne({ email });

  if (existing) {
    existing.name = name;
    existing.password = hashedPassword;
    existing.role = USER_ROLES.SUPER_ADMIN;
    existing.isActive = true;
    existing.isEmailVerified = true;
    existing.permissions = [...ADMIN_PERMISSIONS];
    await existing.save();
    console.log(`Updated existing Super Admin account: ${email}`);
  } else {
    await User.create({
      name,
      email,
      password: hashedPassword,
      role: USER_ROLES.SUPER_ADMIN,
      isActive: true,
      isEmailVerified: true,
      permissions: [...ADMIN_PERMISSIONS],
    });
    console.log(`Created Super Admin account: ${email}`);
  }

  await mongoose.disconnect();
};

seedSuperAdmin().catch(async (error) => {
  console.error('Failed to seed Super Admin:', error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
