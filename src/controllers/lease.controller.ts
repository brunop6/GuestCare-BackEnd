import { Request, Response } from "express";
import * as leaseRepository from "../repositories/lease.repository";

export const getAllLeases = async (req: Request, res: Response): Promise<void> => {
  try {
    const leases = await leaseRepository.getAllLeases();
    res.status(200).json(leases);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar locações." });
  }
};

export const getLeasesByAdmin = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const leases = await leaseRepository.getLeasesByAdmin(adminId);
    res.status(200).json(leases);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar locações do administrador." });
  }
};

export const getLeaseById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const lease = await leaseRepository.getLeaseById(id);
    if (!lease) {
      res.status(404).json({ message: "Locação não encontrada." });
      return;
    }
    res.status(200).json(lease);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar locação." });
  }
};

export const createLease = async (req: Request, res: Response): Promise<void> => {
  const leaseData = req.body;
  try {
    const newLease = await leaseRepository.createLease(leaseData);
    res.status(201).json(newLease);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar locação." });
  }
};

export const updateLease = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const leaseData = req.body;
  try {
    const updatedLease = await leaseRepository.updateLease(id, leaseData);
    if (!updatedLease) {
      res.status(404).json({ message: "Locação não encontrada." });
      return;
    }
    res.status(200).json(updatedLease);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar locação." });
  }
};

export const deleteLease = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedLease = await leaseRepository.deleteLease(id);
    if (!deletedLease) {
      res.status(404).json({ message: "Locação não encontrada." });
      return;
    }
    res.status(200).json(deletedLease);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar locação." });
  }
};