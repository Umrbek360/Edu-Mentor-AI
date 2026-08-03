import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/parent/children", async (_req, res): Promise<void> => {
  res.json([
    {
      id: "u1",
      name: "Umbrek",
      grade: 10,
      overall_progress: 85,
      progress_change: 12,
      subjects: [
        { id: "s1", name: "Matematika", color: "#6B46C1", progress: 92, icon: "calculator" },
        { id: "s2", name: "Fizika", color: "#3B82F6", progress: 76, icon: "atom" },
        { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 66, icon: "globe" },
        { id: "s4", name: "Kimyo", color: "#A855F7", progress: 70, icon: "flask" },
        { id: "s5", name: "Biologiya", color: "#10B981", progress: 88, icon: "leaf" },
      ],
      ai_comment:
        "Umbrek bu hafta juda yaxshi ishladi. Matematika va Biologiyada katta o'sish ko'rsatdi. Ingliz tiliga ko'proq vaqt ajratish tavsiya etiladi — hozir 66% da turibdi. Jami progress +12% o'sdi. Ajoyib streak — 15 kun uzluksiz o'qish!",
    },
  ]);
});

export default router;
