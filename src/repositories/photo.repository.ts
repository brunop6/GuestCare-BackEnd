import { PrismaClient, Photo } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllPhotos = async (): Promise<Photo[]> => {
  try {
    return await prisma.photo.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        Lease: {
          select: {
            id: true,
            name: true,
            address: true,
            capacity: true,
            status: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch photos');
  }
};

export const getPhotoById = async (id: string): Promise<Photo | null> => {
  try {
    return await prisma.photo.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        Lease: {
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
    throw new Error('Could not fetch photo');
  }
};

export const getPhotosByType = async (type: 'user' | 'lease'): Promise<Photo[]> => {
  try {
    if (type === 'user') {
      return await prisma.photo.findMany({
        where: {
          user: {
            isNot: null
          }
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              userType: true
            }
          }
        }
      });
    } else {
      return await prisma.photo.findMany({
        where: {
          Lease: {
            isNot: null
          }
        },
        include: {
          Lease: {
            select: {
              id: true,
              name: true,
              address: true,
              capacity: true,
              status: true
            }
          }
        }
      });
    }
  } catch (error) {
    throw new Error('Could not fetch photos by type');
  }
};

export const createPhoto = async (data: Omit<Photo, 'id'>): Promise<Photo> => {
  try {
    return await prisma.photo.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        Lease: {
          select: {
            id: true,
            name: true,
            address: true,
            capacity: true,
            status: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not create photo');
  }
};

export const updatePhoto = async (id: string, data: Partial<Omit<Photo, 'id'>>): Promise<Photo | null> => {
  try {
    return await prisma.photo.update({
      where: { id },
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            userType: true
          }
        },
        Lease: {
          select: {
            id: true,
            name: true,
            address: true,
            capacity: true,
            status: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not update photo');
  }
};

export const deletePhoto = async (id: string): Promise<Photo | null> => {
  try {
    return await prisma.photo.delete({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        Lease: {
          select: {
            id: true,
            name: true,
            address: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not delete photo');
  }
};