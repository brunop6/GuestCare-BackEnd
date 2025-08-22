import { PrismaClient, Lease, LeaseStatus } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllLeases = async (): Promise<Lease[]> => {
  try {
    return await prisma.lease.findMany({
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        photo: true,
        services: true
      }
    });
  } catch (error) {
    throw new Error('Could not fetch leases');
  }
};

export const getLeasesByAdmin = async (adminId: string): Promise<Lease[]> => {
  try {
    return await prisma.lease.findMany({
      where: {
        adminId: adminId,
      },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        photo: true,
        services: true
      }
    });
  } catch (error) {
    throw new Error('Could not fetch admin leases');
  }
};

export const getLeaseById = async (id: string): Promise<Lease | null> => {
  try {
    return await prisma.lease.findUnique({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        photo: true,
        services: true
      }
    });
  } catch (error) {
    throw new Error('Could not fetch lease');
  }
};

export const createLease = async (data: Omit<Lease, 'id'>): Promise<Lease> => {
  try {
    return await prisma.lease.create({ 
      data,
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        photo: true
      }
    });
  } catch (error) {
    throw new Error('Could not create lease');
  }
};

export const updateLease = async (id: string, data: Partial<Omit<Lease, 'id'>>): Promise<Lease | null> => {
  try {
    return await prisma.lease.update({
      where: { id },
      data,
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        photo: true,
        services: true
      }
    });
  } catch (error) {
    throw new Error('Could not update lease');
  }
};

export const deleteLease = async (id: string): Promise<Lease | null> => {
  try {
    return await prisma.lease.delete({ 
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not delete lease');
  }
};