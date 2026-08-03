import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/gamification", async (_req, res): Promise<void> => {
  res.json({
    xp: 2450,
    level: 12,
    xp_to_next_level: 550,
    streak: 15,
    badges: [
      { id: "b1", name: "Birinchi qadam", icon: "star", earned: true },
      { id: "b2", name: "7 kun streak", icon: "flame", earned: true },
      { id: "b3", name: "Matematika ustasi", icon: "calculator", earned: true },
      { id: "b4", name: "30 kun streak", icon: "trophy", earned: false },
      { id: "b5", name: "Top 3 lider", icon: "crown", earned: false },
      { id: "b6", name: "100 ta vazifa", icon: "check-circle", earned: false },
    ],
    rewards: [
      { id: "r1", name: "Premium shablon", xp_cost: 5000, description: "Maxsus o'qish shablonini oching", unlocked: false },
      { id: "r2", name: "AI bonus dars", xp_cost: 10000, description: "Qo'shimcha AI suhbat sessiyalari", unlocked: false },
      { id: "r3", name: "Sertifikat", xp_cost: 25000, description: "Rasmiy EduMentor sertifikati", unlocked: false },
    ],
    streak_calendar: [
      true, true, true, false, true, true, true,
      true, false, true, true, true, true, false,
      true, true, true, true, true, true, true,
      false, false, true, true, true, true, true,
      true, true
    ],
  });
});

router.get("/leaderboard", async (_req, res): Promise<void> => {
  res.json([
    { rank: 1, name: "Shohruh", xp: 3200, is_me: false, avatar: null },
    { rank: 2, name: "Umbrek", xp: 2450, is_me: true, avatar: null },
    { rank: 3, name: "Dilshod", xp: 2100, is_me: false, avatar: null },
    { rank: 4, name: "Kamola", xp: 1980, is_me: false, avatar: null },
    { rank: 5, name: "Jasur", xp: 1750, is_me: false, avatar: null },
    { rank: 6, name: "Malika", xp: 1600, is_me: false, avatar: null },
    { rank: 7, name: "Bobur", xp: 1450, is_me: false, avatar: null },
    { rank: 8, name: "Zulfiya", xp: 1320, is_me: false, avatar: null },
    { rank: 9, name: "Otabek", xp: 1200, is_me: false, avatar: null },
    { rank: 10, name: "Gulnora", xp: 1100, is_me: false, avatar: null },
  ]);
});

export default router;
