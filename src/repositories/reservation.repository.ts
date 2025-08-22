import { PrismaClient, Reservation, ReservationStatus } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getAllReservations = async (): Promise<Reservation[]> => {
  try {
    return await prisma.reservation.findMany({
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true,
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
    throw new Error('Could not fetch reservations');
  }
};

export const getReservationsByAdmin = async (adminId: string): Promise<Reservation[]> => {
  try {
    return await prisma.reservation.findMany({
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
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch admin reservations');
  }
};

export const getReservationsByReceptionist = async (receptionistId: string): Promise<Reservation[]> => {
  try {
    return await prisma.reservation.findMany({
      where: {
        receptionistId: receptionistId,
      },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch receptionist reservations');
  }
};

export const getReservationById = async (id: string): Promise<Reservation | null> => {
  try {
    return await prisma.reservation.findUnique({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true,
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
    throw new Error('Could not fetch reservation');
  }
};

export const getReservationsByLease = async (leaseId: string): Promise<Reservation[]> => {
  try {
    return await prisma.reservation.findMany({
      where: {
        leaseId: leaseId,
      },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not fetch lease reservations');
  }
};

export const addGuestToReservation = async (reservationId: string, guestId: string): Promise<Reservation | null> => {
  try {
    return await prisma.reservation.update({
      where: { id: reservationId },
      data: {
        guests: {
          connect: { id: guestId }
        }
      },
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
    });
  } catch (error) {
    throw new Error('Could not add guest to reservation');
  }
};

export const removeGuestFromReservation = async (reservationId: string, guestId: string): Promise<Reservation | null> => {
  try {
    return await prisma.reservation.update({
      where: { id: reservationId },
      data: {
        guests: {
          disconnect: { id: guestId }
        }
      },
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
    });
  } catch (error) {
    throw new Error('Could not remove guest from reservation');
  }
};

export const createReservation = async (data: Omit<Reservation, 'id'>): Promise<Reservation> => {
  try {
    // Validar se a locação está disponível no período
    if (data.leaseId) {
      const conflictingReservations = await prisma.reservation.findMany({
        where: {
          leaseId: data.leaseId,
          status: 'CONFIRMED',
          OR: [
            {
              start: { lte: data.start },
              end: { gte: data.start }
            },
            {
              start: { lte: data.end },
              end: { gte: data.end }
            },
            {
              start: { gte: data.start },
              end: { lte: data.end }
            }
          ]
        }
      });

      if (conflictingReservations.length > 0) {
        throw new Error('Lease not available for the selected period');
      }
    }

    return await prisma.reservation.create({
      data,
      include: {
        admin: { select: { id: true, name: true, email: true } },
        receptionist: { select: { id: true, name: true, email: true } },
        guests: true,
        lease: true
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Lease not available for the selected period') {
      throw error;
    }
    throw new Error('Could not create reservation');
  }
};

export const updateReservation = async (id: string, data: Partial<Omit<Reservation, 'id'>>): Promise<Reservation | null> => {
  try {
    return await prisma.reservation.update({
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
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        guests: true,
        decoration: {
          include: {
            items: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not update reservation');
  }
};

export const deleteReservation = async (id: string): Promise<Reservation | null> => {
  try {
    return await prisma.reservation.delete({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        receptionist: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error('Could not delete reservation');
  }
};