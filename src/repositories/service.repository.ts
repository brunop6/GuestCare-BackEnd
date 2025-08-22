import { PrismaClient, Service, ServicePriority, ServiceStatus, ServiceType } from '../../generated/prisma'

const prisma = new PrismaClient()

export const getAllServices = async (userId?: string, userType?: string): Promise<Service[]> => {
  try {
    let whereClause = {};

    // Se não for administrador, filtrar apenas serviços relevantes
    if (userType !== 'ADMINISTRATOR' && userId) {
      whereClause = {
        OR: [
          { requesterId: userId }, // Serviços que o usuário criou
          { workers: { some: { id: userId } } } // Serviços atribuídos ao usuário
        ]
      };
    }

    return await prisma.service.findMany({
      where: whereClause,
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch services');
  }
};

export const getAllRequestedServices = async (requesterId: string): Promise<Service[]> => {
  try {
    return await prisma.service.findMany({
      where: {
        requesterId: requesterId,
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch requested services');
  }
}

export const getServiceById = async (id: string): Promise<Service | null> => {
  try {
    return await prisma.service.findUnique({ where: { id } })
  } catch (error) {
    throw new Error('Could not fetch service')
  }
}

export const getServicesByWorker = async (workerId: string): Promise<Service[]> => {
  try {
    return await prisma.service.findMany({
      where: {
        workers: {
          some: {
            id: workerId
          }
        }
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch worker services');
  }
};

export const getServicesByLease = async (leaseId: string): Promise<Service[]> => {
  try {
    return await prisma.service.findMany({
      where: {
        leaseId: leaseId
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch lease services');
  }
};

export const addWorkerToService = async (serviceId: string, workerId: string): Promise<Service | null> => {
  try {
    // Verificar se o trabalhador existe
    const worker = await prisma.user.findUnique({
      where: { id: workerId },
      select: { id: true, userType: true }
    });

    if (!worker) {
      throw new Error('Worker not found');
    }

    // Verificar se é um tipo de usuário válido para trabalhar
    if (!['CLEANING', 'MAINTENANCE'].includes(worker.userType)) {
      throw new Error('User is not a valid worker type');
    }

    // Verificar se o trabalhador já está atribuído ao serviço
    const existingAssignment = await prisma.service.findFirst({
      where: {
        id: serviceId,
        workers: {
          some: {
            id: workerId
          }
        }
      }
    });

    if (existingAssignment) {
      throw new Error('Worker already assigned to this service');
    }

    return await prisma.service.update({
      where: { id: serviceId },
      data: {
        workers: {
          connect: { id: workerId }
        }
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    if (error instanceof Error &&
      ['Worker not found', 'Worker already assigned to this service', 'User is not a valid worker type'].includes(error.message)) {
      throw error;
    }
    throw new Error('Could not add worker to service');
  }
};

export const removeWorkerFromService = async (serviceId: string, workerId: string): Promise<Service | null> => {
  try {
    // Verificar se o trabalhador está atribuído ao serviço
    const existingAssignment = await prisma.service.findFirst({
      where: {
        id: serviceId,
        workers: {
          some: {
            id: workerId
          }
        }
      }
    });

    if (!existingAssignment) {
      throw new Error('Worker not assigned to this service');
    }

    return await prisma.service.update({
      where: { id: serviceId },
      data: {
        workers: {
          disconnect: { id: workerId }
        }
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Worker not assigned to this service') {
      throw error;
    }
    throw new Error('Could not remove worker from service');
  }
};

export const createService = async (data: {
  observations: string;
  priority: string;
  status: string;
  timeEstimate: number;
  type: string;
  leaseId: string | null;
  requesterId: string;
  start: Date | null;
  end: Date | null;
}): Promise<Service> => {
  try {
    return await prisma.service.create({
      data: {
        observations: data.observations,
        priority: data.priority as any,
        status: data.status as any,
        timeEstimate: data.timeEstimate,
        type: data.type as any,
        leaseId: data.leaseId,
        requesterId: data.requesterId,
        start: data.start,
        end: data.end
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        workers: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    console.error('Erro no repository ao criar serviço:', error);
    throw new Error('Could not create service');
  }
}

export const updateService = async (id: string, data: Partial<Omit<Service, 'id'>>): Promise<Service | null> => {
  try {
    return await prisma.service.update({
      where: { id },
      data,
    })
  } catch (error) {
    throw new Error('Could not update service')
  }
}

export const deleteService = async (id: string): Promise<Service | null> => {
  try {
    return await prisma.service.delete({ where: { id } })
  } catch (error) {
    throw new Error('Could not delete service')
  }
}
