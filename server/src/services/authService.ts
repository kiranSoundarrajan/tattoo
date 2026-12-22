import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User';
import { ILogin, IRegister, IJwtPayload } from '../types';
import { generateToken } from '../utils/helpers';

class AuthService {
  async register(userData: IRegister) {
    const email = userData.email.toLowerCase().trim();
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    const user = await User.create({
      email,
      password: hashedPassword,
      role: userData.role || 'user',
    });

    const userId = user._id.toString();

    const tokenPayload: IJwtPayload = {
      userId,
      email: user.email,
      role: user.role,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: userId,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async login(loginData: ILogin) {
    const email = loginData.email.toLowerCase().trim();
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(loginData.password, user.password);

    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const userId = user._id.toString();

    const tokenPayload: IJwtPayload = {
      userId,
      email: user.email,
      role: user.role,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: userId,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async getCurrentUser(userId: string) {
    if (!mongoose.isValidObjectId(userId)) {
      throw new Error('Invalid user id');
    }

    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }
}

export default new AuthService();
