import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

/**
 * Middleware to verify JWT token from Authorization header.
 * If valid, attaches decoded payload to req.user and calls next().
 * If invalid or missing, responds with 401 Unauthorized.
 */
export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1]; // Expect format "Bearer <token>"
  if (!token) {
    return res.status(401).json({ success: false, message: 'Malformed token header' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as Record<string, unknown>;
    // Attach user info (or entire payload) to request for downstream handlers
    (req as any).user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}
