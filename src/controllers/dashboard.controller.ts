import { Request, Response } from "express";
import { PrismaClient } from '../../generated/prisma';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  const { adminId } = req.params;
  try {
    const [
      totalLeases,
      totalGuests,
      activeReservations,
      pendingServices,
      totalDecorations
    ] = await Promise.all([
      prisma.lease.count({ where: { adminId } }),
      prisma.guest.count({ where: { adminId } }),
      prisma.reservation.count({
        where: { adminId, status: 'CONFIRMED' }
      }),
      prisma.service.count({
        where: {
          requesterId: adminId,
          status: { not: 'COMPLETED' }
        }
      }),
      prisma.decoration.count({ where: { adminId } })
    ]);

    res.status(200).json({
      totalLeases,
      totalGuests,
      activeReservations,
      pendingServices,
      totalDecorations
    });
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar estatísticas." });
  }
};