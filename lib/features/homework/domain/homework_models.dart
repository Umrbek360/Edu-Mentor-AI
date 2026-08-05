import 'package:flutter/foundation.dart';

/// Vazifa yechimi bosqichi
class SolutionStep {
  final int stepNumber;
  final String description;
  final String? latexFormula;
  final bool isCorrect;

  const SolutionStep({
    required this.stepNumber,
    required this.description,
    this.latexFormula,
    this.isCorrect = true,
  });
}

/// Vazifa baholash natijasi
class HomeworkGrade {
  final double score; // 0-10
  final String feedback;
  final List<SolutionStep> steps;
  final int errorsCount;
  final int xpEarned;
  final String badge; // "A'lo!", "Yaxshi", "Harakat qil"

  const HomeworkGrade({
    required this.score,
    required this.feedback,
    required this.steps,
    required this.errorsCount,
    required this.xpEarned,
    required this.badge,
  });
}

/// Vazifa topshirig'i (submission)
class HomeworkSubmission {
  final String id;
  final String taskId;
  final String recognizedText;
  final DateTime submittedAt;
  final HomeworkGrade? grade;
  final String? imagePath;

  const HomeworkSubmission({
    required this.id,
    required this.taskId,
    required this.recognizedText,
    required this.submittedAt,
    this.grade,
    this.imagePath,
  });
}

/// XP hodisasi
class XPEvent {
  final String id;
  final int amount;
  final String reason;
  final DateTime timestamp;

  const XPEvent({
    required this.id,
    required this.amount,
    required this.reason,
    required this.timestamp,
  });
}
