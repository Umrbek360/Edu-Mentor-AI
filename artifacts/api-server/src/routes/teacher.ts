import { Router, type IRouter } from "express";

const router: IRouter = Router();

const students = [
  {
    id: "u1",
    name: "Umbrek Toshmatov",
    grade: 10,
    progress: 85,
    streak: 15,
    avatar: null,
    subjects: [
      { id: "s1", name: "Matematika", color: "#6B46C1", progress: 92, icon: null },
      { id: "s2", name: "Fizika", color: "#3B82F6", progress: 76, icon: null },
      { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 66, icon: null },
    ],
  },
  {
    id: "u2",
    name: "Kamola Yusupova",
    grade: 10,
    progress: 78,
    streak: 8,
    avatar: null,
    subjects: [
      { id: "s1", name: "Matematika", color: "#6B46C1", progress: 82, icon: null },
      { id: "s2", name: "Fizika", color: "#3B82F6", progress: 70, icon: null },
      { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 80, icon: null },
    ],
  },
  {
    id: "u3",
    name: "Jasur Abdullayev",
    grade: 10,
    progress: 72,
    streak: 5,
    avatar: null,
    subjects: [
      { id: "s1", name: "Matematika", color: "#6B46C1", progress: 68, icon: null },
      { id: "s2", name: "Fizika", color: "#3B82F6", progress: 75, icon: null },
      { id: "s3", name: "Ingliz tili", color: "#F59E0B", progress: 72, icon: null },
    ],
  },
];

router.get("/teacher/dashboard", async (_req, res): Promise<void> => {
  res.json({
    class_name: "10-A sinf",
    avg_progress: 85,
    student_count: 28,
    homework_count: 45,
    donut_data: [
      { label: "A'lo (90-100%)", value: 35, color: "#10B981" },
      { label: "Yaxshi (75-89%)", value: 40, color: "#3B82F6" },
      { label: "O'rta (60-74%)", value: 18, color: "#F59E0B" },
      { label: "Past (<60%)", value: 7, color: "#EF4444" },
    ],
    ai_grading_available: true,
  });
});

router.get("/teacher/students", async (_req, res): Promise<void> => {
  res.json(students);
});

router.post("/teacher/grade", async (_req, res): Promise<void> => {
  res.json({
    score: 9.0,
    max_score: 10,
    errors: 2,
    feedback:
      "Yaxshi ish! Insho aniq va mantiqli yozilgan. Grammatika bo'yicha 2 ta kichik xato bor. Lug'at boyligini kengaytiring va xulosani mustahkamlash zarur.",
    criteria: {
      aniqlik: 90,
      grammatika: 80,
      lugat: 78,
      tuzilma: 88,
    },
  });
});

export default router;
