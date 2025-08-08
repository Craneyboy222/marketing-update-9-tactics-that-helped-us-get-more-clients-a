import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';

export class AdminService {
  async getUserRoles(userId: string) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');
      return user.roles;
    } catch (error) {
      console.error('Error fetching user roles:', error);
      throw new Error('Error fetching user roles');
    }
  }

  async updateUserRole(userId: string, roles: string[]) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');
      user.roles = roles;
      await user.save();
      return user;
    } catch (error) {
      console.error('Error updating user role:', error);
      throw new Error('Error updating user role');
    }
  }
}