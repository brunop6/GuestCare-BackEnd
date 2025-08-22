import { Request, Response } from "express";
import * as guestRepository from "../repositories/guest.repository";

export const getAllGuests = async (req: Request, res: Response): Promise<void> => {
  try {
    const guests = await guestRepository.getAllGuests();
    res.status(200).json(guests);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar hóspedes." });
  }
};

export const getGuestsByAdmin = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const guests = await guestRepository.getGuestsByAdmin(adminId);
    res.status(200).json(guests);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar hóspedes do administrador." });
  }
};

export const getGuestById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const guest = await guestRepository.getGuestById(id);
    if (!guest) {
      res.status(404).json({ message: "Hóspede não encontrado." });
      return;
    }
    res.status(200).json(guest);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar hóspede." });
  }
};

export const createGuest = async (req: Request, res: Response): Promise<void> => {
  const guestData = req.body;
  try {
    const newGuest = await guestRepository.createGuest(guestData);
    res.status(201).json(newGuest);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar hóspede." });
  }
};

export const updateGuest = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const guestData = req.body;
  try {
    const updatedGuest = await guestRepository.updateGuest(id, guestData);
    if (!updatedGuest) {
      res.status(404).json({ message: "Hóspede não encontrado." });
      return;
    }
    res.status(200).json(updatedGuest);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar hóspede." });
  }
};

export const deleteGuest = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedGuest = await guestRepository.deleteGuest(id);
    if (!deletedGuest) {
      res.status(404).json({ message: "Hóspede não encontrado." });
      return;
    }
    res.status(200).json(deletedGuest);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar hóspede." });
  }
};