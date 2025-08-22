import { Request, Response } from "express";
import * as itemRepository from "../repositories/item.repository";

export const getAllItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const items = await itemRepository.getAllItems();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar itens." });
  }
};

export const getItemsByAdmin = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const items = await itemRepository.getItemsByAdmin(adminId);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar itens do administrador." });
  }
};

export const getItemsByDecoration = async (req: Request, res: Response): Promise<void> => {
  const { decorationId } = req.params;
  try {
    const items = await itemRepository.getItemsByDecoration(decorationId);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar itens da decoração." });
  }
};

export const getItemById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const item = await itemRepository.getItemById(id);
    if (!item) {
      res.status(404).json({ message: "Item não encontrado." });
      return;
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar item." });
  }
};

export const createItem = async (req: Request, res: Response): Promise<void> => {
  const itemData = req.body;
  try {
    const newItem = await itemRepository.createItem(itemData);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar item." });
  }
};

export const updateItem = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const itemData = req.body;
  try {
    const updatedItem = await itemRepository.updateItem(id, itemData);
    if (!updatedItem) {
      res.status(404).json({ message: "Item não encontrado." });
      return;
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar item." });
  }
};

export const deleteItem = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedItem = await itemRepository.deleteItem(id);
    if (!deletedItem) {
      res.status(404).json({ message: "Item não encontrado." });
      return;
    }
    res.status(200).json(deletedItem);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar item." });
  }
};