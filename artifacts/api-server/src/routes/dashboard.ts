import { Router, type IRouter } from "express";

const router: IRouter = Router();

const seedSubjects = [
  { id: "s1", name: "Matematika", color: "#6B46C1", progress: 92, icon: "calculator" },
  { id: "s2", name: "Fizika", color: "#3B82F6", progress: 76, icon: "atom" },
  { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 66, icon: "globe" },
  { id: "s4", name: "Kimyo", color: "#A855F7", progress: 70, icon: "flask" },
  { id: "s5", name: "Biologiya", color: "#10B981", progress: 88, icon: "leaf" },
  { id: "s6", name: "Tarix", color: "#EF4444", progress: 72, icon: "book" },
];

const seedTasks = [
  { id: "t1", title: "Matematika: 5-misolni yechish", xp: 50, completed: false, subject: "Matematika" },
  { id: "t2", title: "Fizika: elektr zanjiri tushuntirish", xp: 40, completed: false, subject: "Fizika" },
  { id: "t3", title: "Ingliz tili: Present Perfect quiz", xp: 30, completed: false, subject: "Ingliz tili" },
];

const seedUser = {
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

router.get("/dashboard", async (_req, res): Promise<void> => {
  res.json({
    user: seedUser,
    subjects: seedSubjects,
    tasks: seedTasks,
    notification_count: 3,
  });
});

export default router;
