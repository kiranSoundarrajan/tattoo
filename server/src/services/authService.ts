import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { ILogin, IRegister, IJwtPayload } from '../types';
import { generateToken } from '../utils/helpers';

class AuthService {
  async register(userData: IRegister) {
    const existingUser = await User.findOne({ where: { email: userData.email } });
    
    if (existingUser) {
      throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    const user = await User.create({
      email: userData.email,
      password: hashedPassword,
      role: userData.role || 'user',
    });

    const tokenPayload: IJwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async login(loginData: ILogin) {
    const user = await User.findOne({ where: { email: loginData.email } });
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(loginData.password, user.password);
    
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const tokenPayload: IJwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async getCurrentUser(userId: number) {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'email', 'role', 'createdAt', 'updatedAt']
    });
    
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }
}

export default new AuthService();