import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: number;
  userRole?: string;
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token kerak" });
    return;
  }
  const token = authHeader.slice(7);
  const secret = process.env["SESSION_SECRET"];
  if (!secret) {
    res.status(500).json({ error: "Server xatosi: JWT secret yo'q" });
    return;
  }
  try {
    const payload = jwt.verify(token, secret) as { sub: number; role: string };
    req.userId = payload.sub;
    req.userRole = payload.role;
    next();
  } catch {
    res.status(401).json({ error: "Token yaroqsiz yoki muddati o'tgan" });
  }
}

export function requireRole(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      res.status(403).json({ error: "Ruxsat yo'q" });
      return;
    }
    next();
  };
}
