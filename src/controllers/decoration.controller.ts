import { Request, Response } from "express";
import * as decorationRepository from "../repositories/decoration.repository";

export const getAllDecorations = async (req: Request, res: Response): Promise<void> => {
  try {
    const decorations = await decorationRepository.getAllDecorations();
    res.status(200).json(decorations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar decorações." });
  }
};

export const getDecorationsByAdmin = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const decorations = await decorationRepository.getDecorationsByAdmin(adminId);
    res.status(200).json(decorations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar decorações do administrador." });
  }
};

export const getDecorationById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const decoration = await decorationRepository.getDecorationById(id);
    if (!decoration) {
      res.status(404).json({ message: "Decoração não encontrada." });
      return;
    }
    res.status(200).json(decoration);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar decoração." });
  }
};

export const createDecoration = async (req: Request, res: Response): Promise<void> => {
  const decorationData = req.body;
  try {
    const newDecoration = await decorationRepository.createDecoration(decorationData);
    res.status(201).json(newDecoration);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar decoração." });
  }
};

export const updateDecoration = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const decorationData = req.body;
  try {
    const updatedDecoration = await decorationRepository.updateDecoration(id, decorationData);
    if (!updatedDecoration) {
      res.status(404).json({ message: "Decoração não encontrada." });
      return;
    }
    res.status(200).json(updatedDecoration);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar decoração." });
  }
};

export const deleteDecoration = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedDecoration = await decorationRepository.deleteDecoration(id);
    if (!deletedDecoration) {
      res.status(404).json({ message: "Decoração não encontrada." });
      return;
    }
    res.status(200).json(deletedDecoration);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar decoração." });
  }
};