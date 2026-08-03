import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  res.json({
    overall_progress: 85,
    progress_change: 12,
    lessons: 24,
    tests: 18,
    homeworks: 32,
    subjects: [
      { id: "s1", name: "Matematika", color: "#6B46C1", progress: 92, icon: "calculator" },
      { id: "s2", name: "Fizika", color: "#3B82F6", progress: 76, icon: "atom" },
      { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 66, icon: "globe" },
      { id: "s4", name: "Kimyo", color: "#A855F7", progress: 70, icon: "flask" },
      { id: "s5", name: "Biologiya", color: "#10B981", progress: 88, icon: "leaf" },
    ],
  });
});

export default router;
