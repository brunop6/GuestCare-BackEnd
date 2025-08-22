import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import argon2 from 'argon2';
import * as authRepository from '../repositories/auth.repository';
import * as userRepository from '../repositories/user.repository';

export const loginController = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Nome e senha são obrigatórios.' });
    return;
  }

  const user = await authRepository.findUserByEmail(email);

  if (!user) {
    res.status(401).json({ message: 'Usuário não encontrado.' });
    return;
  }

  const validPassword = await argon2.verify(user.password, password);

  if (!validPassword) {
    res.status(401).json({ message: 'Senha inválida.' });
    return;
  }

  const token = jwt.sign(
    { email: user.email, type: user.userType },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '1h' }
  );

  res.json({ message: 'Login realizado com sucesso!', token, userId: user.id });
}; 

export const registerController = async (req: Request, res: Response): Promise<void> => {
  const { cellphone, name, email, password, userType } = req.body;

  if (!cellphone || !name || !email || !password || !userType) {
    res.status(400).json({ message: 'Celular, nome, email, senha e tipo de usuário são obrigatórios.' });
    return;
  }

  const existingUser = await authRepository.findUserByEmail(email);

  if (existingUser) {
    res.status(409).json({ message: 'Usuário já existe.' });
    return;
  }

  const hashedPassword = await argon2.hash(password);
  const newUser = await userRepository.createUser({
    cellphone,
    name,
    email,
    password: hashedPassword,
    userType,
    availableDays: [], // Provide a default or valid value
    cnpj: null, // Provide a default or valid value
    workshift: [], // Provide a default or valid value
    adminId: null, // Provide a default or valid value
    photoId: null // Provide a default or valid value
  });

  res.status(201).json({ message: 'Usuário criado com sucesso!', userId: newUser.id });
};