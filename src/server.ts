import express from 'express';
import cors from 'cors';

import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import { authMiddleware } from './middleware/auth.middleware';

import authRoutes from './routes/auth.route';
import userRoutes from './routes/user.route';
import serviceRoutes from './routes/service.route';
import leaseRoutes from './routes/lease.route';
import guestRoutes from './routes/guest.route';
import reservationRoutes from './routes/reservation.route';
import decorationRoutes from './routes/decoration.route';
import itemRoutes from './routes/item.route';
import photoRoutes from './routes/photo.route';
import dashboardRoutes from './routes/dashboard.route';

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'GuestCare API',
      version: '1.0.0',
      description: 'API para gerenciar serviços de hospedagem e locação',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/schemas/*.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/auth', authRoutes);
app.use('/users', authMiddleware, userRoutes);
app.use('/services', authMiddleware, serviceRoutes);
app.use('/leases', authMiddleware, leaseRoutes);
app.use('/guests', authMiddleware, guestRoutes);
app.use('/reservations', authMiddleware, reservationRoutes);
app.use('/decorations', authMiddleware, decorationRoutes);
app.use('/items', authMiddleware, itemRoutes);
app.use('/photos', authMiddleware, photoRoutes);
app.use('/dashboard', authMiddleware, dashboardRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});