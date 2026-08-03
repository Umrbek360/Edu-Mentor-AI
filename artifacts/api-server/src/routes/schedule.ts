import { Router, type IRouter } from "express";

const router: IRouter = Router();

const scheduleItems = [
  {
    id: "sc1",
    day: "Dushanba",
    time: "16:00",
    subject: "Matematika",
    duration_min: 25,
    color: "#6B46C1",
    is_ai_suggested: false,
  },
  {
    id: "sc2",
    day: "Dushanba",
    time: "18:00",
    subject: "Fizika",
    duration_min: 20,
    color: "#3B82F6",
    is_ai_suggested: false,
  },
  {
    id: "sc3",
    day: "Dushanba",
    time: "20:00",
    subject: "Ingliz tili",
    duration_min: 15,
    color: "#F59E0B",
    is_ai_suggested: false,
  },
  {
    id: "sc4",
    day: "Seshanba",
    time: "17:00",
    subject: "Kimyo",
    duration_min: 30,
    color: "#A855F7",
    is_ai_suggested: true,
  },
  {
    id: "sc5",
    day: "Chorshanba",
    time: "16:30",
    subject: "Biologiya",
    duration_min: 20,
    color: "#10B981",
    is_ai_suggested: false,
  },
];

router.get("/schedule", async (_req, res): Promise<void> => {
  res.json(scheduleItems);
});

router.post("/schedule", async (req, res): Promise<void> => {
  const { day, time, subject, duration_min, color } = req.body;
  if (!day || !time || !subject || !duration_min) {
    res.status(400).json({ error: "Barcha maydonlarni to'ldiring" });
    return;
  }
  const newItem = {
    id: "sc" + Date.now(),
    day: day as string,
    time: time as string,
    subject: subject as string,
    duration_min: duration_min as number,
    color: (color as string) || "#6B46C1",
    is_ai_suggested: false,
  };
  scheduleItems.push(newItem);
  res.status(201).json(newItem);
});

export default router;
