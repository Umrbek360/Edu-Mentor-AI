import { Router, type IRouter } from "express";

const router: IRouter = Router();

const tasks = [
  { id: "t1", title: "Matematika: 5-misolni yechish", xp: 50, completed: false, subject: "Matematika" },
  { id: "t2", title: "Fizika: elektr zanjiri tushuntirish", xp: 40, completed: false, subject: "Fizika" },
  { id: "t3", title: "Ingliz tili: Present Perfect quiz", xp: 30, completed: false, subject: "Ingliz tili" },
];

router.get("/tasks", async (_req, res): Promise<void> => {
  res.json(tasks);
});

router.patch("/tasks/:id/complete", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const task = tasks.find((t) => t.id === raw);
  if (!task) {
    res.status(404).json({ error: "Vazifa topilmadi" });
    return;
  }
  task.completed = true;
  res.json(task);
});

export default router;
