import mongoose, { Document, Schema } from 'mongoose';
import { ADMIN_PERMISSIONS, AdminPermission, USER_ROLES, UserRole } from '../constants/permissions';
import { userDocTransform } from './transform';

export interface IUserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  emailOtpHash?: string | null;
  emailOtpExpires?: Date | null;
  emailOtpAttempts?: number;
  passwordResetTokenHash?: string | null;
  passwordResetExpires?: Date | null;
  permissions: AdminPermission[];
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.USER,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    emailOtpHash: {
      type: String,
      default: null,
    },
    emailOtpExpires: {
      type: Date,
      default: null,
    },
    emailOtpAttempts: {
      type: Number,
      default: 0,
    },
    passwordResetTokenHash: {
      type: String,
      default: null,
    },
    passwordResetExpires: {
      type: Date,
      default: null,
    },
    permissions: {
      type: [String],
      enum: [...ADMIN_PERMISSIONS],
      default: [],
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    collection: 'users',
    timestamps: true,
    toJSON: { transform: userDocTransform },
    toObject: { transform: userDocTransform },
  }
);

userSchema.index({ role: 1, isActive: 1 });

const User = mongoose.model<IUserDocument>('User', userSchema);

export default User;
