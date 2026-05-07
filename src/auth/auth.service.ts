import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../user/user.model';
import { env } from '../utils/env';
import { AppError } from '../utils/errors';
import { RegisterPayload, LoginPayload } from './auth.types';

export const authService = {
  async register(payload: RegisterPayload) {
    const { firstName, lastName, email, password } = payload;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('El email ya está registrado', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role: 'user',
      accessStatus: 'active',
    });

    await user.save();

    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        accessStatus: user.accessStatus,
      },
      token,
    };
  },

  async login(payload: LoginPayload) {
    const { email, password } = payload;

    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError('Credenciales inválidas', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Credenciales inválidas', 401);
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        accessStatus: user.accessStatus,
        planId: user.planId,
      },
      token,
    };
  },

  async getMe(userId: string) {
    const user = await User.findById(userId).select('-password').populate('planId');
    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }
    return user;
  },
};
