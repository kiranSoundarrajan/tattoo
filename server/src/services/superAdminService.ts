import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { sanitizePermissions, USER_ROLES } from '../constants/permissions';
import User from '../models/User';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { ICreateAdminBySuperInput, IUpdateAdminBySuperInput } from '../types';
import { AppError } from '../utils/apiResponse';
import { validateEmail } from '../utils/helpers';

class SuperAdminService {
  async listAdmins() {
    const admins = await User.find({ role: USER_ROLES.ADMIN })
      .select('-password')
      .sort({ createdAt: -1 })
      .lean();

    return serializeLeanList(admins);
  }

  async createAdmin(input: ICreateAdminBySuperInput) {
    const name = input.name?.trim();
    const email = input.email?.toLowerCase().trim();
    const password = input.password || '';

    if (!name || name.length < 2) {
      throw new AppError('Name must be at least 2 characters', 400);
    }
    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }
    if (password.length < 8) {
      throw new AppError('Password must be at least 8 characters', 400);
    }

    const existing = await User.findOne({ email }).lean();
    if (existing) {
      throw new AppError('An account with this email already exists', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const permissions = sanitizePermissions(input.permissions);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: USER_ROLES.ADMIN,
      isActive: input.isActive !== undefined ? Boolean(input.isActive) : true,
      isEmailVerified: true,
      permissions,
    });

    return admin.toJSON();
  }

  async updateAdmin(id: string, input: IUpdateAdminBySuperInput) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid admin id', 400);
    }

    const target = await User.findById(id);
    if (!target || target.role !== USER_ROLES.ADMIN) {
      throw new AppError('Admin account not found', 404);
    }

    if (input.name !== undefined) {
      const name = input.name.trim();
      if (name.length < 2) {
        throw new AppError('Name must be at least 2 characters', 400);
      }
      target.name = name;
    }

    if (input.email !== undefined) {
      const email = input.email.toLowerCase().trim();
      if (!validateEmail(email)) {
        throw new AppError('Please provide a valid email address', 400);
      }
      if (email !== target.email) {
        const conflict = await User.findOne({ email }).lean();
        if (conflict) {
          throw new AppError('An account with this email already exists', 409);
        }
        target.email = email;
      }
    }

    if (input.password) {
      if (input.password.length < 8) {
        throw new AppError('Password must be at least 8 characters', 400);
      }
      target.password = await bcrypt.hash(input.password, 12);
    }

    if (input.permissions !== undefined) {
      target.permissions = sanitizePermissions(input.permissions);
    }

    if (input.isActive !== undefined) {
      target.isActive = Boolean(input.isActive);
    }

    await target.save();
    return target.toJSON();
  }

  async toggleAdminStatus(id: string, isActive: boolean) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid admin id', 400);
    }

    const admin = await User.findOneAndUpdate(
      { _id: id, role: USER_ROLES.ADMIN },
      { isActive: Boolean(isActive) },
      { returnDocument: 'after' }
    )
      .select('-password')
      .lean();

    if (!admin) {
      throw new AppError('Admin account not found', 404);
    }

    return serializeLeanDoc(admin);
  }

  async deleteAdmin(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid admin id', 400);
    }

    const deleted = await User.findOneAndDelete({
      _id: id,
      role: USER_ROLES.ADMIN,
    }).lean();

    if (!deleted) {
      throw new AppError('Admin account not found', 404);
    }

    return true;
  }
}

export default new SuperAdminService();
