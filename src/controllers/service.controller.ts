import { Request, Response } from "express";
import * as serviceRepository from "../repositories/service.repository";

export const getAllServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    const userType = (req as any).user?.userType;
    
    const services = await serviceRepository.getAllServices(userId, userType);
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar serviços." });
  }
};

export const getAllRequestedServices = async (req: Request, res: Response): Promise<void> => {
  const { requesterId } = req.params;
  try {
    const services = await serviceRepository.getAllRequestedServices(requesterId);
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar serviços solicitados." });
  }
};

export const getServiceById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const service = await serviceRepository.getServiceById(id);
    if (!service) {
      res.status(404).json({ message: "Serviço não encontrado." });
      return;
    }
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar serviço." });
  }
};

export const getServicesByWorker = async (req: Request, res: Response): Promise<void> => {
  const { workerId } = req.params;
  try {
    const services = await serviceRepository.getServicesByWorker(workerId);
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar serviços do trabalhador." });
  }
};

export const getServicesByLease = async (req: Request, res: Response): Promise<void> => {
  const { leaseId } = req.params;
  try {
    const services = await serviceRepository.getServicesByLease(leaseId);
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar serviços da locação." });
  }
};

export const createService = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.body.userId;

    if (!userId) {
      res.status(401).json({ message: "Usuário não autenticado." });
      return;
    }

    // Extrair apenas os campos necessários
    const {
      observations,
      priority,
      status,
      timeEstimate,
      type,
      leaseId
    } = req.body;

    // Validar campos obrigatórios
    if (!observations || !priority || !status || !timeEstimate || !type) {
      res.status(400).json({ message: "Campos obrigatórios não preenchidos." });
      return;
    }

    // Preparar dados do serviço
    const serviceData = {
      observations,
      priority,
      status,
      timeEstimate: parseFloat(timeEstimate),
      type,
      leaseId: leaseId || null,
      requesterId: userId, // Definir o requesterId como o usuário logado
      start: null,
      end: null
    };

    const newService = await serviceRepository.createService(serviceData);
    res.status(201).json(newService);
  } catch (error) {
    console.error('Erro ao criar serviço:', error);
    res.status(500).json({ message: "Erro ao criar serviço.", error: (error as Error).message });
  }
};

export const updateService = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const serviceData = req.body;
  try {
    const updatedService = await serviceRepository.updateService(id, serviceData);
    if (!updatedService) {
      res.status(404).json({ message: "Serviço não encontrado." });
      return;
    }
    res.status(200).json(updatedService);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar serviço." });
  }
};

export const deleteService = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deletedService = await serviceRepository.deleteService(id);
    if (!deletedService) {
      res.status(404).json({ message: "Serviço não encontrado." });
      return;
    }
    res.status(200).json(deletedService);
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar serviço." });
  }
};

export const addWorkerToService = async (req: Request, res: Response): Promise<void> => {
  const { serviceId, workerId } = req.params;
  try {
    const updatedService = await serviceRepository.addWorkerToService(serviceId, workerId);
    if (!updatedService) {
      res.status(404).json({ message: "Serviço não encontrado." });
      return;
    }
    res.status(200).json(updatedService);
  } catch (error) {
    if (error instanceof Error && error.message === 'Worker already assigned to this service') {
      res.status(409).json({ message: "Trabalhador já está atribuído a este serviço." });
      return;
    }
    if (error instanceof Error && error.message === 'Worker not found') {
      res.status(404).json({ message: "Trabalhador não encontrado." });
      return;
    }
    res.status(500).json({ message: "Erro ao adicionar trabalhador ao serviço." });
  }
};

export const removeWorkerFromService = async (req: Request, res: Response): Promise<void> => {
  const { serviceId, workerId } = req.params;
  try {
    const updatedService = await serviceRepository.removeWorkerFromService(serviceId, workerId);
    if (!updatedService) {
      res.status(404).json({ message: "Serviço não encontrado." });
      return;
    }
    res.status(200).json(updatedService);
  } catch (error) {
    if (error instanceof Error && error.message === 'Worker not assigned to this service') {
      res.status(404).json({ message: "Trabalhador não está atribuído a este serviço." });
      return;
    }
    res.status(500).json({ message: "Erro ao remover trabalhador do serviço." });
  }
};