import { Request, Response } from "express";
import * as userRepository from "../repositories/user.repository";

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await userRepository.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar usuários." });
  }
};

export const getEmployees = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const employees = await userRepository.getEmployees(adminId);
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar funcionários." });
  }
}

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const user = await userRepository.getUserById(id);
    if (!user) {
      res.status(404).json({ message: "Usuário não encontrado." });
      return;
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar usuário." });
  }
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
  const userData = req.body;
  try {
    const newUser = await userRepository.createUser(userData);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar usuário." });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const userData = req.body;
  try {
    const updatedUser = await userRepository.updateUser(id, userData);
    if (!updatedUser) {
      res.status(404).json({ message: "Usuário não encontrado." });
      return;
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar usuário." });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedUser = await userRepository.deleteUser(id);
    if (!deletedUser) {
      res.status(404).json({ message: "Usuário não encontrado." });
      return;
    }
    res.status(200).json(deletedUser);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar usuário." });
  }
};

