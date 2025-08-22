import { Request, Response } from "express";
import * as reservationRepository from "../repositories/reservation.repository";

export const getAllReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservations = await reservationRepository.getAllReservations();
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar reservas." });
  }
};

export const getReservationsByAdmin = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const reservations = await reservationRepository.getReservationsByAdmin(adminId);
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar reservas do administrador." });
  }
};

export const getReservationsByReceptionist = async (req: Request, res: Response): Promise<void> => {
  const { receptionistId } = req.params;
  try {
    const reservations = await reservationRepository.getReservationsByReceptionist(receptionistId);
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar reservas do recepcionista." });
  }
};

export const getReservationById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const reservation = await reservationRepository.getReservationById(id);
    if (!reservation) {
      res.status(404).json({ message: "Reserva não encontrada." });
      return;
    }
    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar reserva." });
  }
};

export const getReservationsByLease = async (req: Request, res: Response): Promise<void> => {
  const { leaseId } = req.params;
  try {
    const reservations = await reservationRepository.getReservationsByLease(leaseId);
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar reservas da locação." });
  }
};

export const addGuestToReservation = async (req: Request, res: Response): Promise<void> => {
  const { reservationId, guestId } = req.params;
  try {
    const updatedReservation = await reservationRepository.addGuestToReservation(reservationId, guestId);
    if (!updatedReservation) {
      res.status(404).json({ message: "Reserva não encontrada." });
      return;
    }
    res.status(200).json(updatedReservation);
  } catch (error) {
    res.status(500).json({ message: "Erro ao adicionar hóspede à reserva." });
  }
};

export const removeGuestFromReservation = async (req: Request, res: Response): Promise<void> => {
  const { reservationId, guestId } = req.params;
  try {
    const updatedReservation = await reservationRepository.removeGuestFromReservation(reservationId, guestId);
    if (!updatedReservation) {
      res.status(404).json({ message: "Reserva não encontrada." });
      return;
    }
    res.status(200).json(updatedReservation);
  } catch (error) {
    res.status(500).json({ message: "Erro ao remover hóspede da reserva." });
  }
};

export const createReservation = async (req: Request, res: Response): Promise<void> => {
  const reservationData = req.body;
  try {
    const newReservation = await reservationRepository.createReservation(reservationData);
    res.status(201).json(newReservation);
  } catch (error) {
    if (error instanceof Error && error.message === 'Lease not available for the selected period') {
      res.status(409).json({ message: "Locação não disponível para o período selecionado." });
      return;
    }
    res.status(500).json({ message: "Erro ao criar reserva." });
  }
};

export const updateReservation = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const reservationData = req.body;
  try {
    const updatedReservation = await reservationRepository.updateReservation(id, reservationData);
    if (!updatedReservation) {
      res.status(404).json({ message: "Reserva não encontrada." });
      return;
    }
    res.status(200).json(updatedReservation);
  } catch (error) {
    if (error instanceof Error && error.message === 'Lease not available for the selected period') {
      res.status(409).json({ message: "Locação não disponível para o período selecionado." });
      return;
    }
    res.status(500).json({ message: "Erro ao atualizar reserva." });
  }
};

export const deleteReservation = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedReservation = await reservationRepository.deleteReservation(id);
    if (!deletedReservation) {
      res.status(404).json({ message: "Reserva não encontrada." });
      return;
    }
    res.status(200).json(deletedReservation);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar reserva." });
  }
};