import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.post("/homework/grade", async (_req, res): Promise<void> => {
  // Simulate processing delay then return mock grade result
  res.json({
    score: 9.5,
    max_score: 10,
    errors: 1,
    feedback: "A'lo! Juda yaxshi ishladingiz. Faqat 1 ta kichik xato bor: formulada belgini e'tiborsiz qoldirgansiz. Keyingi safar diqqatliroq bo'ling!",
    criteria: {
      aniqlik: 92,
      grammatika: 85,
      lugat: 84,
      tuzilma: 86,
    },
  });
});

export default router;
