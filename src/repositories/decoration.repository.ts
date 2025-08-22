import { PrismaClient, Decoration } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllDecorations = async (): Promise<Decoration[]> => {
  try {
    return await prisma.decoration.findMany({
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        items: true,
        reservation: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            guests: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch decorations');
  }
};

export const getDecorationsByAdmin = async (adminId: string): Promise<Decoration[]> => {
  try {
    return await prisma.decoration.findMany({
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
        items: true,
        reservation: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            guests: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch admin decorations');
  }
};

export const getDecorationById = async (id: string): Promise<Decoration | null> => {
  try {
    return await prisma.decoration.findUnique({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        items: true,
        reservation: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            guests: true,
            receptionist: {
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
    throw new Error('Could not fetch decoration');
  }
};

export const createDecoration = async (data: Omit<Decoration, 'id'>): Promise<Decoration> => {
  try {
    return await prisma.decoration.create({
      data,
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        items: true
      }
    });
  } catch (error) {
    throw new Error('Could not create decoration');
  }
};

export const updateDecoration = async (id: string, data: Partial<Omit<Decoration, 'id'>>): Promise<Decoration | null> => {
  try {
    return await prisma.decoration.update({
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
        items: true,
        reservation: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            guests: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not update decoration');
  }
};

export const deleteDecoration = async (id: string): Promise<Decoration | null> => {
  try {
    return await prisma.decoration.delete({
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
    throw new Error('Could not delete decoration');
  }
};