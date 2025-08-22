import { PrismaClient, User } from '../../generated/prisma';
import argon2 from 'argon2';

const prisma = new PrismaClient();

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const users = await prisma.user.findMany();
    return users;
  } catch (error) {
    throw new Error('Could not fetch users');
  }
}

export const getEmployees = async (adminId: string): Promise<User[]> => {
  try {
    const employees = await prisma.user.findMany({
      where: {
        adminId: adminId,
      },
    });
    return employees;
  } catch (error) {
    throw new Error('Could not fetch employees');
  }
}

export const getUserById = async (id: string): Promise<User | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  } catch (error) {
    throw new Error('Could not fetch user');
  }
}

export const createUser = async (data: Omit<User, 'id'>): Promise<User> => {
  try {
    const hashedPassword = await argon2.hash(data.password);
    data.password = hashedPassword;
    
    const user = await prisma.user.create({
      data,
    });
    return user;
  } catch (error) {
    throw new Error('Could not create user');
  }
}

export const updateUser = async (id: string, data: Partial<Omit<User, 'id'>>): Promise<User | null> => {
  try {
    const user = await prisma.user.update({
      where: { id: id },
      data,
    });
    return user;
  } catch (error) {
    throw new Error('Could not update user');
  }
}

export const deleteUser = async (id: string): Promise<User | null> => {
  try {
    const user = await prisma.user.delete({
      where: { id },
    });
    return user;
  } catch (error) {
    throw new Error('Could not delete user');
  }
}