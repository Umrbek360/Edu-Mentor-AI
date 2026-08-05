import 'package:flutter/material.dart';

/// O'quvchi modeli
class Student {
  final String id;
  final String name;
  final int xp;
  final int streak;
  final String avatarUrl;
  final int level;
  
  const Student({
    required this.id,
    required this.name,
    required this.xp,
    required this.streak,
    required this.avatarUrl,
    required this.level,
  });
  
  int get xpToNextLevel => 3000;
  double get progress => xp / xpToNextLevel;
  
  Student copyWith({
    String? id,
    String? name,
    int? xp,
    int? streak,
    String? avatarUrl,
    int? level,
  }) {
    return Student(
      id: id ?? this.id,
      name: name ?? this.name,
      xp: xp ?? this.xp,
      streak: streak ?? this.streak,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      level: level ?? this.level,
    );
  }
}

/// Fan modeli
class Subject {
  final String id;
  final String name;
  final String icon;
  final Color color;
  final int progress;
  final int totalLessons;
  final int completedLessons;
  
  const Subject({
    required this.id,
    required this.name,
    required this.icon,
    required this.color,
    required this.progress,
    required this.totalLessons,
    required this.completedLessons,
  });
  
  double get progressRatio => completedLessons / totalLessons;
}

/// Vazifa modeli
class Task {
  final String id;
  final String title;
  final String subjectId;
  final String subjectName;
  final DateTime deadline;
  final bool isCompleted;
  final String? description;
  final TaskPriority priority;
  final int xpReward;
  
  const Task({
    required this.id,
    required this.title,
    required this.subjectId,
    required this.subjectName,
    required this.deadline,
    this.isCompleted = false,
    this.description,
    this.priority = TaskPriority.medium,
    this.xpReward = 50,
  });
  
  bool get isOverdue => !isCompleted && deadline.isBefore(DateTime.now());
  
  String get timeUntilDeadline {
    final now = DateTime.now();
    final difference = deadline.difference(now);
    
    if (difference.inDays > 0) {
      return '${difference.inDays} kun';
    } else if (difference.inHours > 0) {
      return '${difference.inHours} soat';
    } else if (difference.inMinutes > 0) {
      return '${difference.inMinutes} daqiqa';
    } else {
      return 'hozir';
    }
  }
  
  Task copyWith({
    String? id,
    String? title,
    String? subjectId,
    String? subjectName,
    DateTime? deadline,
    bool? isCompleted,
    String? description,
    TaskPriority? priority,
    int? xpReward,
  }) {
    return Task(
      id: id ?? this.id,
      title: title ?? this.title,
      subjectId: subjectId ?? this.subjectId,
      subjectName: subjectName ?? this.subjectName,
      deadline: deadline ?? this.deadline,
      isCompleted: isCompleted ?? this.isCompleted,
      description: description ?? this.description,
      priority: priority ?? this.priority,
      xpReward: xpReward ?? this.xpReward,
    );
  }
}

enum TaskPriority { low, medium, high, urgent }

/// Leaderboard entry modeli
class LeaderboardEntry {
  final String rank;
  final String name;
  final int xp;
  final int streak;
  final String avatarUrl;
  
  const LeaderboardEntry({
    required this.rank,
    required this.name,
    required this.xp,
    required this.streak,
    required this.avatarUrl,
  });
}

/// Chat xabari modeli
enum MessageSender { user, ai }

class ChatMessage {
  final String id;
  final String content;
  final MessageSender sender;
  final DateTime timestamp;
  final String? latexContent;
  final bool isStreaming;
  
  const ChatMessage({
    required this.id,
    required this.content,
    required this.sender,
    required this.timestamp,
    this.latexContent,
    this.isStreaming = false,
  });
  
  bool get isUser => sender == MessageSender.user;
  
  ChatMessage copyWith({
    String? id,
    String? content,
    MessageSender? sender,
    DateTime? timestamp,
    String? latexContent,
    bool? isStreaming,
  }) {
    return ChatMessage(
      id: id ?? this.id,
      content: content ?? this.content,
      sender: sender ?? this.sender,
      timestamp: timestamp ?? this.timestamp,
      latexContent: latexContent ?? this.latexContent,
      isStreaming: isStreaming ?? this.isStreaming,
    );
  }
}

/// Video darslik modeli
class VideoLesson {
  final String id;
  final String title;
  final String subjectId;
  final String thumbnailUrl;
  final Duration duration;
  final bool isWatched;
  final bool isDownloaded;
  final String? description;
  
  const VideoLesson({
    required this.id,
    required this.title,
    required this.subjectId,
    required this.thumbnailUrl,
    required this.duration,
    this.isWatched = false,
    this.isDownloaded = false,
    this.description,
  });
}

/// Statistika modeli
class Stats {
  final int totalXp;
  final int currentStreak;
  final int tasksCompleted;
  final int videosWatched;
  final Map<String, double> subjectProgress;
  final List<int> weeklyActivity; // 7 kunlik activity
  
  const Stats({
    required this.totalXp,
    required this.currentStreak,
    required this.tasksCompleted,
    required this.videosWatched,
    required this.subjectProgress,
    required this.weeklyActivity,
  });
}
