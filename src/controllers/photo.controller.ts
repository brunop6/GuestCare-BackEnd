import { Request, Response } from "express";
import * as photoRepository from "../repositories/photo.repository";

export const getAllPhotos = async (req: Request, res: Response): Promise<void> => {
  try {
    const photos = await photoRepository.getAllPhotos();
    res.status(200).json(photos);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar fotos." });
  }
};

export const getPhotoById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const photo = await photoRepository.getPhotoById(id);
    if (!photo) {
      res.status(404).json({ message: "Foto não encontrada." });
      return;
    }
    res.status(200).json(photo);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar foto." });
  }
};

export const getPhotosByType = async (req: Request, res: Response): Promise<void> => {
  const { type } = req.params;
  try {
    if (type !== 'user' && type !== 'lease') {
      res.status(400).json({ message: "Tipo deve ser 'user' ou 'lease'." });
      return;
    }
    const photos = await photoRepository.getPhotosByType(type);
    res.status(200).json(photos);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar fotos por tipo." });
  }
};

export const createPhoto = async (req: Request, res: Response): Promise<void> => {
  const photoData = req.body;
  try {
    const newPhoto = await photoRepository.createPhoto(photoData);
    res.status(201).json(newPhoto);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar foto." });
  }
};

export const updatePhoto = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const photoData = req.body;
  try {
    const updatedPhoto = await photoRepository.updatePhoto(id, photoData);
    if (!updatedPhoto) {
      res.status(404).json({ message: "Foto não encontrada." });
      return;
    }
    res.status(200).json(updatedPhoto);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar foto." });
  }
};

export const deletePhoto = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedPhoto = await photoRepository.deletePhoto(id);
    if (!deletedPhoto) {
      res.status(404).json({ message: "Foto não encontrada." });
      return;
    }
    res.status(200).json(deletedPhoto);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar foto." });
  }
};