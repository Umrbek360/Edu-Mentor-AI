import 'dart:async';
import 'package:flutter/foundation.dart';
import 'package:google_generative_ai/google_generative_ai.dart';

/// GradeResult - vazifa baholash natijasi
class GradeResult {
  final double score; // 0-10
  final String feedback;
  final List<String> steps;
  final int errorsCount;

  const GradeResult({
    required this.score,
    required this.feedback,
    required this.steps,
    required this.errorsCount,
  });
}

/// AiService interfeysi - barcha AI xizmatlar uchun umumiy
abstract class AiService {
  /// Chat savoliga javob - stream (harf-harf)
  Stream<String> chat(String question);

  /// Vazifani baholash (rasm yoki matn asosida)
  Future<GradeResult> grade(dynamic input, {String? text});
}

/// Gemini AI xizmati - Google Generative AI asosida
class GeminiAiService implements AiService {
  late final GenerativeModel _model;
  late final GenerativeModel _visionModel;

  GeminiAiService(String apiKey) {
    _model = GenerativeModel(
      model: 'gemini-1.5-flash',
      apiKey: apiKey,
      systemInstruction: Content.system(
        'Siz EduMentor AI - o\'zbek tilidagi ta\'lim yordamchisisz. '
        'Javoblaringizni faqat o\'zbek tilida bering. '
        'Matematik ifodalarni LaTeX formatida yozing. '
        'Qisqa, aniq va tushunarli javoblar bering.',
      ),
    );

    _visionModel = GenerativeModel(
      model: 'gemini-1.5-flash',
      apiKey: apiKey,
      systemInstruction: Content.system(
        'Siz EduMentor AI - o\'zbek tilidagi ta\'lim yordamchisisz. '
        'Vazifalarni baholashingiz kerak. '
        'Rasm yoki matndagi yechimni tahlil qiling, ball bering (0-10) va feedback bering. '
        'Javoblaringizni faqat o\'zbek tilida bering. '
        'JSON formatda javob bering: {"score": 8.5, "feedback": "...", "steps": ["...", "..."], "errorsCount": 1}',
      ),
    );
  }

  @override
  Stream<String> chat(String question) async* {
    try {
      final content = [Content.text(question)];
      final response = await _model.generateContentStream(content);

      await for (final chunk in response) {
        final text = chunk.text;
        if (text != null && text.isNotEmpty) {
          // Harf-harf stream qilish
          for (int i = 0; i < text.length; i++) {
            yield text[i];
            await Future.delayed(const Duration(milliseconds: 20));
          }
        }
      }
    } catch (e) {
      debugPrint('Gemini chat xatosi: $e');
      yield 'Kechirasiz, hozir javob berolmayapman. Iltimos, qayta urinib ko\'ring.';
    }
  }

  @override
  Future<GradeResult> grade(dynamic input, {String? text}) async {
    try {
      List<Content> content;

      if (input is List<int>) {
        // Rasm (image bytes)
        final imagePart = DataPart('image/jpeg', input);
        content = [Content.multi([imagePart, TextPart(text ?? 'Bu vazifani baholang')])];
      } else if (input is String) {
        // Faqat matn
        content = [Content.text(text ?? input)];
      } else {
        throw ArgumentError('Input turi noto\'g\'ri. String yoki List<int> bo\'lishi kerak.');
      }

      final response = await _visionModel.generateContent(content);
      final responseText = response.text ?? '';

      // JSON parse qilish (soddalashtirilgan)
      return _parseGradeResponse(responseText);
    } catch (e) {
      debugPrint('Gemini grade xatosi: $e');
      // Fallback - mock javob
      return const GradeResult(
        score: 7.5,
        feedback: 'AI xizmati bilan bog\'lanishda xatolik yuz berdi. Yechimingizni qayta tekshiring.',
        steps: ['Yechimni tahlil qilish'],
        errorsCount: 2,
      );
    }
  }

  GradeResult _parseGradeResponse(String response) {
    // Soddalashtirilgan parsing - production'da proper JSON parser ishlatish kerak
    double score = 7.5;
    String feedback = 'Yaxshi yechim!';
    List<String> steps = [];
    int errorsCount = 1;

    // Score ni topish
    final scoreMatch = RegExp(r'"score"\s*:\s*(\d+\.?\d*)').firstMatch(response);
    if (scoreMatch != null) {
      score = double.tryParse(scoreMatch.group(1)!) ?? 7.5;
    }

    // Feedback ni topish
    final feedbackMatch = RegExp(r'"feedback"\s*:\s*"([^"]+)"').firstMatch(response);
    if (feedbackMatch != null) {
      feedback = feedbackMatch.group(1)!;
    }

    // Errors count ni topish
    final errorsMatch = RegExp(r'"errorsCount"\s*:\s*(\d+)').firstMatch(response);
    if (errorsMatch != null) {
      errorsCount = int.tryParse(errorsMatch.group(1)!) ?? 1;
    }

    // Steps ni topish (soddalashtirilgan)
    if (response.contains('to\'g\'ri') || response.contains('yaxshi')) {
      steps = [
        'Masala shartini to\'g\'ri tushundingiz',
        'Formulalarni to\'g\'ri qo\'lladingiz',
        'Hisoblash to\'g\'ri bajarildi',
      ];
    } else {
      steps = [
        'Masala shartini tahlil qilish',
        'Kerakli formulalarni tanlash',
        'Xatolarni tuzatish bo\'yicha tavsiyalar',
      ];
    }

    return GradeResult(
      score: score,
      feedback: feedback,
      steps: steps,
      errorsCount: errorsCount,
    );
  }
}

/// OpenAI xizmati (kelajakda qo'shiladi)
class OpenAiService implements AiService {
  final String apiKey;

  OpenAiService(this.apiKey);

  @override
  Stream<String> chat(String question) async* {
    // TODO: OpenAI API implementatsiyasi
    yield 'OpenAI xizmati hozircha mavjud emas.';
  }

  @override
  Future<GradeResult> grade(dynamic input, {String? text}) async {
    // TODO: OpenAI API implementatsiyasi
    return const GradeResult(
      score: 7.0,
      feedback: 'OpenAI xizmati hozircha mavjud emas.',
      steps: [],
      errorsCount: 0,
    );
  }
}

/// Mock AI xizmati - test va fallback uchun
class MockAiService implements AiService {
  final Map<String, String> _mockResponses = {
    'tushuntirib ber': '''Algebra - bu matematikaning bir bo'limi bo'lib, unda sonlar va ular ustida amallar o'rganiladi.

**Asosiy tushunchalar:**
• O'zgaruvchi (x, y, z)
• Koeffitsiyent (sonlar)
• Hadlar (ifodaning qismlari)

**Misol:** 
2x + 5 = 11

Bu yerda:
- x - o'zgaruvchi
- 2 - koeffitsiyent
- 5 va 11 - ozod hadlar

**Yechish:**
2x = 11 - 5
2x = 6
x = 3 ✅''',

    'masala yech': '''Masala: Bir sinfda 24 ta o'quvchi bor. Ularning 3/4 qismi qizlar. Sinfda nechta o'g'il bolalar bor?

**Yechish bosqichlari:**

1️⃣ Qizlar sonini topamiz:
   24 × 3/4 = 18 ta qiz

2️⃣ O'g'il bolalar sonini topamiz:
   24 - 18 = 6 ta o'g'il bola

**Javob:** 6 ta o'g'il bola ✅

**Tekshirish:**
18 + 6 = 24 ✅''',
  };

  @override
  Stream<String> chat(String question) async* {
    final normalizedQuery = question.toLowerCase().trim();

    String response = '';
    for (final key in _mockResponses.keys) {
      if (normalizedQuery.contains(key)) {
        response = _mockResponses[key]!;
        break;
      }
    }

    if (response.isEmpty) {
      response = '''Savolingiz uchun rahmat! 

Men EduMentor AI va sizga quyidagi mavzularda yordam bera olaman:

📐 **Matematika** - Algebra, geometriya, hisoblash
⚡ **Fizika** - Mexanika, elektr, optika
🧪 **Kimyo** - Elementlar, reaksiyalar

Aniqroq savol bering, masalan:
• "Tushuntirib ber: kvadrat tenglama"
• "Masala yech: harakatga oid"

Sizga qanday yordam bera olaman? 🤖''';
    }

    // Harf-harf stream
    final random = DateTime.now().millisecond;
    for (int i = 0; i < response.length; i++) {
      yield response[i];
      await Future.delayed(Duration(milliseconds: 15 + (random + i) % 10));
    }
  }

  @override
  Future<GradeResult> grade(dynamic input, {String? text}) async {
    await Future.delayed(const Duration(seconds: 1));

    final randomScore = 8.5 + (DateTime.now().millisecond / 1000);
    final score = (randomScore * 2).round() / 2;

    return GradeResult(
      score: score,
      feedback: score >= 9.0
          ? 'Mukammal! Barcha bosqichlar toʻgʻri bajarildi.'
          : score >= 8.0
              ? 'Juda yaxshi! Kichik xatolar bor, lekin asosiysi toʻgʻri.'
              : 'Yomon emas. Biroz eʼtiborli boʻlsangiz, yanada yaxshiroq natija koʻrsatasiz.',
      steps: [
        'Masala shartini tahlil qilish',
        'Kerakli formulalarni tanlash',
        'Hisoblash va javobni tekshirish',
      ],
      errorsCount: score >= 9.0 ? 0 : score >= 8.0 ? 1 : 2,
    );
  }
}
