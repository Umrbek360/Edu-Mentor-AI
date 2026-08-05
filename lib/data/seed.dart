import 'package:flutter/material.dart';
import '../core/models/models.dart';

/// Mock ma'lumotlar bazasi (seed data)
/// Keyin .env to'ldirilsa real backend (Supabase + OpenAI) yoqiladi
class Seed {
  // Joriy o'quvchi: Umbrek, xp 2450, streak 15
  static const Student student = Student(
    id: 'student_001',
    name: 'Umbrek',
    xp: 2450,
    streak: 15,
    avatarUrl: null, // NetworkImage uchun null qoldiramiz
    level: 3,
  );
  
  // 6 ta fan
  static List<Subject> get subjects => [
    const Subject(
      id: 'math',
      name: 'Matematika',
      icon: '📐',
      color: Color(0xFF3B82F6),
      progress: 75,
      totalLessons: 20,
      completedLessons: 15,
    ),
    const Subject(
      id: 'physics',
      name: 'Fizika',
      icon: '⚡',
      color: Color(0xFF8B5CF6),
      progress: 60,
      totalLessons: 15,
      completedLessons: 9,
    ),
    const Subject(
      id: 'chemistry',
      name: 'Kimyo',
      icon: '🧪',
      color: Color(0xFF10B981),
      progress: 45,
      totalLessons: 18,
      completedLessons: 8,
    ),
    const Subject(
      id: 'biology',
      name: 'Biologiya',
      icon: '🧬',
      color: Color(0xFFF59E0B),
      progress: 80,
      totalLessons: 12,
      completedLessons: 9,
    ),
    const Subject(
      id: 'history',
      name: 'Tarix',
      icon: '📜',
      color: Color(0xFFEF4444),
      progress: 55,
      totalLessons: 25,
      completedLessons: 13,
    ),
    const Subject(
      id: 'literature',
      name: 'Adabiyot',
      icon: '📚',
      color: Color(0xFFEC4899),
      progress: 90,
      totalLessons: 10,
      completedLessons: 9,
    ),
  ];
  
  // Vazifalar
  static List<Task> get tasks => [
    Task(
      id: 'task_001',
      title: 'Algebra: Kvadrat tenglamalar',
      subjectId: 'math',
      subjectName: 'Matematika',
      deadline: DateTime.now().add(const Duration(hours: 5)),
      description: '§4.2-4.5 mashqlarini yechish',
      priority: TaskPriority.high,
      xpReward: 100,
    ),
    Task(
      id: 'task_002',
      title: 'Mexanika: Nyuton qonunlari',
      subjectId: 'physics',
      subjectName: 'Fizika',
      deadline: DateTime.now().add(const Duration(days: 1)),
      description: '1-3 qonunlar bo\'yicha masalalar',
      priority: TaskPriority.medium,
      xpReward: 80,
    ),
    Task(
      id: 'task_003',
      title: 'Organik kimyo: Uglevodorodlar',
      subjectId: 'chemistry',
      subjectName: 'Kimyo',
      deadline: DateTime.now().add(const Duration(days: 2)),
      priority: TaskPriority.low,
      xpReward: 60,
    ),
    Task(
      id: 'task_004',
      title: 'Hujayra tuzilishi',
      subjectId: 'biology',
      subjectName: 'Biologiya',
      deadline: DateTime.now().add(const Duration(hours: 2)),
      isCompleted: true,
      priority: TaskPriority.urgent,
      xpReward: 120,
    ),
    Task(
      id: 'task_005',
      title: 'Amir Temur tarixi',
      subjectId: 'history',
      subjectName: 'Tarix',
      deadline: DateTime.now().add(const Duration(days: 3)),
      priority: TaskPriority.medium,
      xpReward: 70,
    ),
  ];
  
  // Leaderboard (top 10)
  static List<LeaderboardEntry> get leaderboard => [
    const LeaderboardEntry(
      rank: '1',
      name: 'Aziza K.',
      xp: 3200,
      streak: 25,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '2',
      name: 'Rustam B.',
      xp: 2980,
      streak: 20,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '3',
      name: 'Umbrek',
      xp: 2450,
      streak: 15,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '4',
      name: 'Dilnoza M.',
      xp: 2300,
      streak: 18,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '5',
      name: 'Jamshid A.',
      xp: 2100,
      streak: 12,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '6',
      name: 'Malika S.',
      xp: 1950,
      streak: 10,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '7',
      name: 'Bobur T.',
      xp: 1800,
      streak: 8,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '8',
      name: 'Nargiza R.',
      xp: 1650,
      streak: 14,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '9',
      name: 'Sardor Q.',
      xp: 1500,
      streak: 6,
      avatarUrl: null,
    ),
    const LeaderboardEntry(
      rank: '10',
      name: 'Gulnora O.',
      xp: 1350,
      streak: 9,
      avatarUrl: null,
    ),
  ];
  
  // Video darsliklar
  static List<VideoLesson> get videoLessons => [
    const VideoLesson(
      id: 'video_001',
      title: 'Kvadrat tenglamalarni yechish',
      subjectId: 'math',
      thumbnailUrl: '',
      duration: Duration(minutes: 15, seconds: 30),
      isWatched: true,
      isDownloaded: false,
      description: 'To\'liq kvadrat usuli va diskriminant',
    ),
    const VideoLesson(
      id: 'video_002',
      title: 'Nyutonning ikkinchi qonuni',
      subjectId: 'physics',
      thumbnailUrl: '',
      duration: Duration(minutes: 12, seconds: 45),
      isWatched: false,
      isDownloaded: true,
      description: 'F=ma formulasi va masalalar',
    ),
    const VideoLesson(
      id: 'video_003',
      title: 'Metan va uning xossalari',
      subjectId: 'chemistry',
      thumbnailUrl: '',
      duration: Duration(minutes: 18, seconds: 20),
      isWatched: false,
      isDownloaded: false,
    ),
    const VideoLesson(
      id: 'video_004',
      title: 'DNK tuzilishi',
      subjectId: 'biology',
      thumbnailUrl: '',
      duration: Duration(minutes: 20, seconds: 10),
      isWatched: true,
      isDownloaded: true,
    ),
  ];
  
  // Statistika
  static Stats get stats => const Stats(
    totalXp: 2450,
    currentStreak: 15,
    tasksCompleted: 42,
    videosWatched: 28,
    subjectProgress: {
      'math': 0.75,
      'physics': 0.60,
      'chemistry': 0.45,
      'biology': 0.80,
      'history': 0.55,
      'literature': 0.90,
    },
    weeklyActivity: [3, 5, 2, 7, 4, 6, 5], // Yakshanba-Shanba
  );
  
  // Boshlang'ich chat xabarlari
  static List<ChatMessage> get chatMessages => [
    ChatMessage(
      id: 'msg_001',
      content: 'Assalomu alaykum, Umbrek! 👋 Men AI Teacherman. Sizga qanday yordam bera olaman?',
      sender: MessageSender.ai,
      timestamp: DateTime(2025, 1, 15, 9, 0),
    ),
    ChatMessage(
      id: 'msg_002',
      content: 'Salom! Kvadrat tenglamalarni tushuntirib bering.',
      sender: MessageSender.user,
      timestamp: DateTime(2025, 1, 15, 9, 1),
    ),
    ChatMessage(
      id: 'msg_003',
      content: 'Albatta! Kvadrat tenglama - bu ko\'rinishdagi tenglama:\n\n**ax² + bx + c = 0**\n\nBu yerda:\n• a, b, c - koeffitsiyentlar\n• x - o\'zgaruvchi\n• a ≠ 0\n\n**Diskriminant:** D = b² - 4ac\n\n**Yechim formulasi:**\nx = (-b ± √D) / 2a\n\nMisol yechib ko\'ramizmi? 📐',
      sender: MessageSender.ai,
      timestamp: DateTime(2025, 1, 15, 9, 2),
    ),
  ];
  
  // Mock chat javoblari (AI uchun)
  static Map<String, String> get mockChatResponses => {
    'salom': 'Assalomu alaykum, Umbrek! Men EduMentor AI yordamchisiman. Sizga qanday yordam bera olaman?',
    'matematika': 'Matematika bo\'yicha qaysi mavzuda yordam kerak? Algebra, geometriya yoki hisoblashmi?',
    'fizika': 'Fizika - ajoyib tanlov! Mexanika, elektr yoki optika bo\'yicha savollaringiz bormi?',
    'yechim': 'Albatta! Masalani bosqichma-bosqich yechib beraman. Quyidagi formuladan foydalanamiz...',
    'default': 'Qiziqarli savol! Keling, buni birgalikda tahlil qilaylik. Avval asosiy tushunchalarni ko\'rib chiqamiz...',
  };
}
