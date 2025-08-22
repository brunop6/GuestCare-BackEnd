import { PrismaClient, Item } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllItems = async (): Promise<Item[]> => {
  try {
    return await prisma.item.findMany({
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        decoration: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            reservation: {
              include: {
                guests: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch items');
  }
};

export const getItemsByAdmin = async (adminId: string): Promise<Item[]> => {
  try {
    return await prisma.item.findMany({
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
        decoration: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            reservation: {
              include: {
                guests: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch admin items');
  }
};

export const getItemsByDecoration = async (decorationId: string): Promise<Item[]> => {
  try {
    return await prisma.item.findMany({
      where: {
        decorationId: decorationId,
      },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        decoration: {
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
    throw new Error('Could not fetch decoration items');
  }
};

export const getItemById = async (id: string): Promise<Item | null> => {
  try {
    return await prisma.item.findUnique({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        decoration: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            reservation: {
              include: {
                guests: true,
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
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch item');
  }
};

export const createItem = async (data: Omit<Item, 'id'>): Promise<Item> => {
  try {
    return await prisma.item.create({
      data,
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        decoration: {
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
    throw new Error('Could not create item');
  }
};

export const updateItem = async (id: string, data: Partial<Omit<Item, 'id'>>): Promise<Item | null> => {
  try {
    return await prisma.item.update({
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
        decoration: {
          include: {
            admin: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            reservation: {
              include: {
                guests: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not update item');
  }
};

export const deleteItem = async (id: string): Promise<Item | null> => {
  try {
    return await prisma.item.delete({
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
    throw new Error('Could not delete item');
  }
};