import { Router, type IRouter } from "express";

const router: IRouter = Router();

const chatHistory = [
  {
    id: "c1",
    role: "user",
    content: "Menga kvadrat tenglama haqida tushuntirib ber",
    created_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "c2",
    role: "assistant",
    content:
      "Kvadrat tenglama — ax² + bx + c = 0 ko'rinishidagi tenglama (a ≠ 0).\n\nYechish usuli:\n1. Diskriminantni hisoblang: **D = b² - 4ac**\n2. Agar D > 0: ikkita ildiz mavjud: **x = (-b ± √D) / 2a**\n3. Agar D = 0: bitta ildiz: **x = -b / 2a**\n4. Agar D < 0: haqiqiy ildiz yo'q\n\nMisol: x² - 5x + 6 = 0\nD = 25 - 24 = 1 > 0\nx₁ = (5 + 1)/2 = 3, x₂ = (5 - 1)/2 = 2 ✓",
    created_at: new Date(Date.now() - 3500000).toISOString(),
  },
];

function getMockAiResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("kvadrat") || q.includes("tenglama")) {
    return "Kvadrat tenglama ax² + bx + c = 0 ko'rinishida bo'ladi (a ≠ 0).\n\nYechish uchun:\n1. D = b² - 4ac (diskriminant)\n2. x = (-b ± √D) / 2a\n\nD > 0 → 2 ta ildiz, D = 0 → 1 ta ildiz, D < 0 → ildiz yo'q";
  }
  if (q.includes("fizik") || q.includes("nyuton") || q.includes("qonun")) {
    return "Nyutonning qonunlari:\n\n1-qonun (Inersiya): Tashqi kuch ta'sir etmasa, jism tinch turadi yoki tekis to'g'ri chiziqli harakatda bo'ladi.\n\n2-qonun: **F = ma** — kuch massa va tezlanish ko'paytmasiga teng.\n\n3-qonun: Har bir ta'sirga teng va qarama-qarshi yo'nalishli aks ta'sir mavjud.";
  }
  if (q.includes("ingliz") || q.includes("grammar") || q.includes("present")) {
    return "Present Perfect (Hozirgi tugallangan zamon):\n\n**Tuzilishi:** Subject + have/has + V3 (past participle)\n\n**Misol:**\n- I have studied English. (Men ingliz tili o'rgandim)\n- She has visited Paris. (U Parijga borgan)\n\n**Qachon ishlatiladi:**\n1. Tugatilgan harakatlar uchun\n2. Tajriba bildirish uchun (ever, never)\n3. Yaqinda bo'lgan hodisalar (just, already, yet)";
  }
  return "Bu mavzuni tushunish uchun quyidagi bosqichlarni ko'rib chiqamiz:\n\n1. Asosiy tushunchani aniqlash\n2. Formulalar va qoidalarni o'rganish\n3. Misollar yechish\n4. Amaliyot va mustahkamlash\n\nQaysi qismida yordam kerak? Aniqroq savol bering, men batafsil tushuntiraman!";
}

router.get("/chat/history", async (_req, res): Promise<void> => {
  res.json(chatHistory);
});

router.post("/chat/send", async (req, res): Promise<void> => {
  const { message } = req.body;
  if (!message) {
    res.status(400).json({ error: "Xabar matni kerak" });
    return;
  }

  const userMsg = {
    id: "c" + Date.now(),
    role: "user",
    content: message as string,
    created_at: new Date().toISOString(),
  };
  chatHistory.push(userMsg);

  const aiContent = getMockAiResponse(message as string);
  const aiMsg = {
    id: "c" + (Date.now() + 1),
    role: "assistant",
    content: aiContent,
    created_at: new Date().toISOString(),
  };
  chatHistory.push(aiMsg);

  res.json(aiMsg);
});

export default router;
