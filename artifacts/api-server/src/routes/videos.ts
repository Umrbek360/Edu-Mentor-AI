import { Router, type IRouter } from "express";

const router: IRouter = Router();

const videos = [
  {
    id: "v1",
    title: "Kvadrat tenglama",
    duration: "12:45",
    subject: "Matematika",
    thumbnail: "https://picsum.photos/seed/math/320/180",
    watched_seconds: 450,
    chapters: [
      { title: "Kirish", timestamp: "00:00" },
      { title: "Diskriminant", timestamp: "02:10" },
      { title: "Ildizlar", timestamp: "07:45" },
      { title: "Mashqlar", timestamp: "09:12" },
    ],
  },
  {
    id: "v2",
    title: "Elektr zanjiri asoslari",
    duration: "18:30",
    subject: "Fizika",
    thumbnail: "https://picsum.photos/seed/physics/320/180",
    watched_seconds: null,
    chapters: [
      { title: "Kirish", timestamp: "00:00" },
      { title: "Ohm qonuni", timestamp: "04:00" },
      { title: "Zanjir sxemasi", timestamp: "09:30" },
      { title: "Amaliy mashq", timestamp: "14:00" },
    ],
  },
  {
    id: "v3",
    title: "Present Perfect ishlatish",
    duration: "09:20",
    subject: "Ingliz tili",
    thumbnail: "https://picsum.photos/seed/english/320/180",
    watched_seconds: 0,
    chapters: [
      { title: "Kirish", timestamp: "00:00" },
      { title: "Struktura", timestamp: "01:30" },
      { title: "Misollar", timestamp: "04:45" },
      { title: "Quiz", timestamp: "07:30" },
    ],
  },
  {
    id: "v4",
    title: "Kimyoviy reaksiyalar",
    duration: "15:10",
    subject: "Kimyo",
    thumbnail: "https://picsum.photos/seed/chemistry/320/180",
    watched_seconds: null,
    chapters: [
      { title: "Kirish", timestamp: "00:00" },
      { title: "Reaksiya turlari", timestamp: "03:20" },
      { title: "Tenglamalar", timestamp: "08:00" },
      { title: "Mashqlar", timestamp: "12:00" },
    ],
  },
];

router.get("/videos", async (_req, res): Promise<void> => {
  res.json(videos);
});

router.get("/videos/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const video = videos.find((v) => v.id === raw);
  if (!video) {
    res.status(404).json({ error: "Video topilmadi" });
    return;
  }
  res.json(video);
});

export default router;
