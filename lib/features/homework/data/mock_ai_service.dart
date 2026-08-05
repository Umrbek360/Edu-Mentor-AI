import 'dart:async';
import 'dart:math';

import '../domain/homework_models.dart';

/// Mock AI xizmati - vazifalarni baholash
class MockAiService {
  // Mock OCR natijalari (o'zbek tilida)
  static const List<String> _mockOcrTexts = [
    '''Masala: 2x + 5 = 15 tenglamani yeching.
Yechim:
2x = 15 - 5
2x = 10
x = 5
Javob: x = 5''',
    '''Masala: To'g'ri burchakli uchburchakning gipotenuzasini toping.
Katetlar: a = 3 sm, b = 4 sm.
Pyefagor teoremasi: c² = a² + b²
c² = 9 + 16 = 25
c = 5 sm''',
    '''Masala: (x+3)² ni ochib yozing.
(x+3)² = x² + 2·x·3 + 3²
= x² + 6x + 9''',
    '''Masala: 3/4 + 2/5 ni hisoblang.
Umumiy maxraj: 20
3/4 = 15/20
2/5 = 8/20
15/20 + 8/20 = 23/20 = 1 3/20''',
    '''Masala: Funksiyaning hosilasini toping: f(x) = x³ - 2x + 1
f'(x) = 3x² - 2''',
  ];

  /// OCR orqali matnni tanish (mock)
  Future<String> recognizeTextFromImage(String imagePath) async {
    await Future.delayed(const Duration(seconds: 2)); // Simulyatsiya
    
    final random = Random();
    final confidence = 0.65 + (random.nextDouble() * 0.35); // 65%-100%
    
    if (confidence < 0.60) {
      throw LowConfidenceException('Rasmni aniqroq oling (ishonch: ${(confidence * 100).toInt()}%)');
    }
    
    return _mockOcrTexts[random.nextInt(_mockOcrTexts.length)];
  }

  /// Vazifani baholash (mock AI)
  Future<HomeworkGrade> gradeHomework(String recognizedText) async {
    await Future.delayed(const Duration(seconds: 2)); // Simulyatsiya
    
    final random = Random();
    final score = 8.5 + (random.nextDouble() * 1.5); // 8.5-10.0
    final roundedScore = (score * 2).round() / 2; // 0.5 ga yaxlitlash
    
    int errorsCount;
    String badge;
    int xpEarned;
    
    if (roundedScore >= 9.5) {
      errorsCount = 0;
      badge = "A'lo!";
      xpEarned = 150;
    } else if (roundedScore >= 8.5) {
      errorsCount = 1;
      badge = "Yaxshi!";
      xpEarned = 100;
    } else if (roundedScore >= 7.0) {
      errorsCount = 2;
      badge = "Qoniqarli";
      xpEarned = 50;
    } else {
      errorsCount = 3;
      badge = "Harakat qil";
      xpEarned = 20;
    }
    
    // Bosqichma-bosqich yechim generatsiya
    final steps = _generateSteps(recognizedText, roundedScore);
    
    return HomeworkGrade(
      score: roundedScore,
      feedback: _getFeedback(roundedScore),
      steps: steps,
      errorsCount: errorsCount,
      xpEarned: xpEarned,
      badge: badge,
    );
  }

  List<SolutionStep> _generateSteps(String text, double score) {
    final steps = <SolutionStep>[];
    
    if (text.contains('tenglama') || text.contains('x =')) {
      steps.addAll([
        const SolutionStep(
          stepNumber: 1,
          description: 'Tenglamani koʻrinishini aniqlash',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 2,
          description: 'Noma\'lumni chap tomonga, ma\'lum sonlarni oʻng tomonga oʻtkazish',
          latexFormula: '2x = 15 - 5',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 3,
          description: 'Hisoblash va javobni topish',
          latexFormula: 'x = 10 / 2 = 5',
          isCorrect: score >= 9.0,
        ),
      ]);
    } else if (text.contains('uchburchak') || text.contains('gipotenuza')) {
      steps.addAll([
        const SolutionStep(
          stepNumber: 1,
          description: 'Pyefagor teoremasini qoʻllash',
          latexFormula: 'c² = a² + b²',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 2,
          description: 'Qiymatlarni qoʻyish',
          latexFormula: 'c² = 3² + 4² = 9 + 16',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 3,
          description: 'Gipotenuzani hisoblash',
          latexFormula: 'c = √25 = 5',
          isCorrect: score >= 8.5,
        ),
      ]);
    } else if (text.contains('funksiya') || text.contains('hosila')) {
      steps.addAll([
        const SolutionStep(
          stepNumber: 1,
          description: 'Darajali funksiya hosilasi formulasini qoʻllash',
          latexFormula: '(xⁿ)\' = n·xⁿ⁻¹',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 2,
          description: 'Har bir hadning hosilasini alohida topish',
          latexFormula: '(x³)\' = 3x², (-2x)\' = -2, (1)\' = 0',
          isCorrect: score >= 9.0,
        ),
        const SolutionStep(
          stepNumber: 3,
          description: 'Natijalarni qoʻshish',
          latexFormula: 'f\'(x) = 3x² - 2',
          isCorrect: score >= 8.5,
        ),
      ]);
    } else {
      // Umumiy shablon
      steps.addAll([
        const SolutionStep(
          stepNumber: 1,
          description: 'Masala shartini tahlil qilish',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 2,
          description: 'Kerakli formulalarni tanlash',
          isCorrect: true,
        ),
        const SolutionStep(
          stepNumber: 3,
          description: 'Hisoblash va javobni tekshirish',
          isCorrect: score >= 8.0,
        ),
      ]);
    }
    
    return steps;
  }

  String _getFeedback(double score) {
    if (score >= 9.5) {
      return 'Mukammal! Barcha bosqichlar toʻgʻri bajarildi.';
    } else if (score >= 8.5) {
      return 'Juda yaxshi! Kichik xatolar bor, lekin asosiysi toʻgʻri.';
    } else if (score >= 7.0) {
      return 'Yomon emas. Biroz e\'tiborli boʻlsangiz, yanada yaxshiroq natija koʻrsatasiz.';
    } else {
      return 'Xatolar koʻp. Qayta urinib koʻring yoki AI yordam soʻrang.';
    }
  }
}

/// Ishonch darajasi past boʻlganda uloqtiriladigan istisno
class LowConfidenceException implements Exception {
  final String message;
  
  const LowConfidenceException(this.message);
  
  @override
  String toString() => message;
}
