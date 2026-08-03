import { Router, type IRouter } from "express";

const router: IRouter = Router();

const mockUser = {
  id: "u1",
  name: "Umbrek",
  email: "umbrek@edumentor.uz",
  role: "student",
  level: 12,
  xp: 2450,
  streak: 15,
  grade: 10,
  avatar: null,
};

const teacherUser = {
  id: "t1",
  name: "Aziza Karimova",
  email: "aziza@edumentor.uz",
  role: "teacher",
  level: 5,
  xp: 1200,
  streak: 30,
  grade: 10,
  avatar: null,
};

const adminUser = {
  id: "a1",
  name: "Admin",
  email: "admin@edumentor.uz",
  role: "admin",
  level: 10,
  xp: 9999,
  streak: 100,
  grade: 0,
  avatar: null,
};

function getUserByRole(role?: string) {
  if (role === "teacher") return teacherUser;
  if (role === "admin") return adminUser;
  return mockUser;
}

router.post("/auth/login", async (req, res): Promise<void> => {
  const { email, password, role } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Email va parol kerak" });
    return;
  }
  const user = getUserByRole(role);
  const responseUser = { ...user, email };
  res.json({ user: responseUser, token: "mock-token-" + Date.now() });
});

router.post("/auth/register", async (req, res): Promise<void> => {
  const { email, password, name, grade } = req.body;
  if (!email || !password || !name) {
    res.status(400).json({ error: "Barcha maydonlarni to'ldiring" });
    return;
  }
  const user = {
    id: "u" + Date.now(),
    name: name as string,
    email: email as string,
    role: "student",
    level: 1,
    xp: 0,
    streak: 0,
    grade: (grade as number) || 10,
    avatar: null,
  };
  res.status(201).json({ user, token: "mock-token-" + Date.now() });
});

router.get("/auth/me", async (_req, res): Promise<void> => {
  res.json(mockUser);
});

export default router;
