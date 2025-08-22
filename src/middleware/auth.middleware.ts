import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface JwtPayload {
  id: string;
  email: string;
  userType: string;
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    
    console.log('Authorization header:', authHeader); // Log para debug

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Token não fornecido ou formato inválido.' });
      return;
    }

    const token = authHeader.substring(7); // Remove "Bearer " do início
    
    console.log('Token extraído:', token); // Log para debug

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET não está definido');
      res.status(500).json({ message: 'Erro de configuração do servidor.' });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;
    
    console.log('Token decodificado:', decoded); // Log para debug

    // Adicionar os dados do usuário ao request
    (req as any).user = {
      id: decoded.id,
      email: decoded.email,
      userType: decoded.userType
    };

    console.log('User adicionado ao request:', (req as any).user); // Log para debug

    next();
  } catch (error) {
    console.error('Erro na verificação do token:', error);
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({ message: 'Token expirado.' });
    } else if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({ message: 'Token inválido.' });
    } else {
      res.status(500).json({ message: 'Erro na verificação do token.' });
    }
  }
};