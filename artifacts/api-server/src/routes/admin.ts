import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/admin/kpis", async (_req, res): Promise<void> => {
  res.json({
    total_users: 12560,
    students: 1256,
    schools: 320,
    revenue_usd: 45230,
    users_change: 12,
    students_change: 18,
    schools_change: 8,
    revenue_change: 25,
  });
});

router.get("/admin/activity", async (_req, res): Promise<void> => {
  const points = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    points.push({
      date: dateStr,
      active_users: Math.floor(3000 + Math.random() * 2000 + i * 30),
      new_users: Math.floor(80 + Math.random() * 120),
    });
  }
  res.json(points);
});

router.get("/admin/resources", async (_req, res): Promise<void> => {
  res.json([
    { name: "AI Chat", value: 35, color: "#6B46C1" },
    { name: "Video darslar", value: 28, color: "#3B82F6" },
    { name: "Vazifalar", value: 20, color: "#10B981" },
    { name: "Testlar", value: 12, color: "#F59E0B" },
    { name: "Boshqa", value: 5, color: "#94A3B8" },
  ]);
});

export default router;
