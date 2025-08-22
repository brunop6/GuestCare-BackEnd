import { PrismaClient, Guest } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllGuests = async (): Promise<Guest[]> => {
  try {
    return await prisma.guest.findMany({
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        reservations: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch guests');
  }
};

export const getGuestsByAdmin = async (adminId: string): Promise<Guest[]> => {
  try {
    return await prisma.guest.findMany({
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
        reservations: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch admin guests');
  }
};

export const getGuestById = async (id: string): Promise<Guest | null> => {
  try {
    return await prisma.guest.findUnique({
      where: { id: id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        reservations: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            decoration: true,
            guests: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch guest');
  }
};

export const createGuest = async (data: Omit<Guest, 'id'>): Promise<Guest> => {
  try {
    return await prisma.guest.create({ 
      data,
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
    throw new Error('Could not create guest');
  }
};

export const updateGuest = async (id: string, data: Partial<Omit<Guest, 'id'>>): Promise<Guest | null> => {
  try {
    return await prisma.guest.update({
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
        reservations: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not update guest');
  }
};

export const deleteGuest = async (id: string): Promise<Guest | null> => {
  try {
    return await prisma.guest.delete({ 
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
    throw new Error('Could not delete guest');
  }
};