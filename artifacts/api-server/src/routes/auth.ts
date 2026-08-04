import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../lib/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { requireAuth, type AuthRequest } from "../middlewares/auth";

const router: IRouter = Router();

function getSecret(): string {
  const secret = process.env["SESSION_SECRET"];
  if (!secret) throw new Error("SESSION_SECRET env var is missing");
  return secret;
}

function makeToken(userId: number, role: string): string {
  return jwt.sign({ sub: userId, role }, getSecret(), { expiresIn: "7d" });
}

function publicUser(u: typeof usersTable.$inferSelect) {
  return {
    id: String(u.id),
    name: u.name,
    email: u.email,
    role: u.role,
    level: u.level,
    xp: u.xp,
    streak: u.streak,
    grade: u.grade,
    avatar: u.avatar ?? null,
  };
}

// POST /api/auth/login
router.post("/auth/login", async (req, res): Promise<void> => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };
  if (!email || !password) {
    res.status(400).json({ error: "Email va parol kerak" });
    return;
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email.toLowerCase().trim()))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "Email yoki parol noto'g'ri" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Email yoki parol noto'g'ri" });
    return;
  }

  res.json({ user: publicUser(user), token: makeToken(user.id, user.role) });
});

// POST /api/auth/register
router.post("/auth/register", async (req, res): Promise<void> => {
  const { email, password, name, grade } = req.body as {
    email?: string;
    password?: string;
    name?: string;
    grade?: number;
  };
  if (!email || !password || !name) {
    res.status(400).json({ error: "Barcha maydonlarni to'ldiring" });
    return;
  }

  const existing = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.email, email.toLowerCase().trim()))
    .limit(1);

  if (existing.length > 0) {
    res.status(409).json({ error: "Bu email allaqachon ro'yxatdan o'tgan" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db
    .insert(usersTable)
    .values({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: "student",
      grade: grade ?? 10,
    })
    .returning();

  res
    .status(201)
    .json({ user: publicUser(user), token: makeToken(user.id, user.role) });
});

// GET /api/auth/me  (requires token)
router.get("/auth/me", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, req.userId!))
    .limit(1);

  if (!user) {
    res.status(404).json({ error: "Foydalanuvchi topilmadi" });
    return;
  }

  res.json(publicUser(user));
});

export default router;
