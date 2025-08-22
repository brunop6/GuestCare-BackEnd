import { PrismaClient } from '../generated/prisma';
import argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding...");

  const pswHash = await argon2.hash('admin123');
  const maintenancePswHash = await argon2.hash('maintenance123');
  const cleaningPswHash = await argon2.hash('cleaning123');
  
  // Create a Photo
  const photo = await prisma.photo.create({
    data: {
      photo: 'https://example.com/photo.jpg',
    },
  });

  // Create a Photo for Maintenance User
  const maintenancePhoto = await prisma.photo.create({
    data: {
      photo: 'https://example.com/maintenance-photo.jpg',
    },
  });

  // Create an Administrator User
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: pswHash,
      name: 'Admin User',
      cellphone: '+123456789',
      userType: 'ADMINISTRATOR',
      availableDays: ['MONDAY', 'FRIDAY'],
      cnpj: '12.345.678/0001-99',
      workshift: ['08:00-17:00'],
      photoId: photo.id,
    },
  });

  // Create a Maintenance User
  const maintenanceUser = await prisma.user.create({
    data: {
      email: 'maintenance@example.com',
      password: maintenancePswHash,
      name: 'Maintenance Worker',
      cellphone: '+111222333',
      userType: 'MAINTENANCE',
      availableDays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
      workshift: ['08:00-17:00'],
      photoId: maintenancePhoto.id,
      adminId: admin.id, // Funcionário pertence ao administrador
    },
  });

  // Create a Photo for Cleaning User
  const cleaningPhoto = await prisma.photo.create({
    data: {
      photo: 'https://example.com/cleaning-photo.jpg',
    },
  });

  // Create a Cleaning User
  const cleaningUser = await prisma.user.create({
    data: {
      email: 'cleaning@example.com',
      password: cleaningPswHash,
      name: 'Cleaning Staff',
      cellphone: '+444555666',
      userType: 'CLEANING',
      availableDays: ['MONDAY', 'WEDNESDAY', 'FRIDAY'],
      workshift: ['09:00-18:00'],
      photoId: cleaningPhoto.id,
      adminId: admin.id,
    },
  });

  // Create a Lease
  const lease = await prisma.lease.create({
    data: {
      acceptAnimals: true,
      address: '123 Main St',
      capacity: 4,
      name: 'Lease 1',
      status: 'ACTIVE',
      adminId: admin.id,
      photoId: photo.id,
    },
  });

  // Create a Guest
  const guest = await prisma.guest.create({
    data: {
      name: 'John Doe',
      cellphone: '+987654321',
      cpf: '12345678900',
      adminId: admin.id,
    },
  });

  // Create a Reservation
  const reservation = await prisma.reservation.create({
    data: {
      origin: 'Online',
      status: 'CONFIRMED',
      start: new Date(),
      end: new Date(new Date().setDate(new Date().getDate() + 7)),
      adminId: admin.id,
      guests: {
        connect: [{ id: guest.id }],
      },
    },
  });

  // Create a Decoration
  const decoration = await prisma.decoration.create({
    data: {
      observation: 'Decoration for a party',
      type: 'Party',
      adminId: admin.id,
      reservationId: reservation.id,
    },
  });

  // Create an Item
  const item = await prisma.item.create({
    data: {
      name: 'Balloon',
      quantity: 50,
      description: 'Colorful balloons for decoration',
      adminId: admin.id,
      decorationId: decoration.id,
    },
  });

  // Create a Service (requested by admin)
  const adminService = await prisma.service.create({
    data: {
      observations: 'Fixing air conditioning',
      priority: 'HIGH',
      status: 'PENDING',
      timeEstimate: 2.5,
      type: 'MAINTENANCE',
      requesterId: admin.id,
      leaseId: lease.id,
      workers: {
        connect: [{ id: maintenanceUser.id }], // Atribuído ao funcionário de manutenção
      },
    },
  });

  // Create a Service (requested by maintenance worker)
  const maintenanceService = await prisma.service.create({
    data: {
      observations: 'Need to check electrical wiring in room 101',
      priority: 'MEDIUM',
      status: 'PENDING',
      timeEstimate: 1.5,
      type: 'MAINTENANCE',
      requesterId: maintenanceUser.id, // Solicitado pelo próprio funcionário
      leaseId: lease.id,
    },
  });

  console.log('Seed data created successfully!');
  console.log('Admin user:', { email: 'admin@example.com', password: 'admin123' });
  console.log('Maintenance user:', { email: 'maintenance@example.com', password: 'maintenance123' });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });