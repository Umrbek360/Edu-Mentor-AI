import 'package:flutter/foundation.dart';
import '../domain/homework_models.dart';
import '../data/mock_ai_service.dart';

enum HomeworkState { initial, scanning, processing, result, error, empty }

class HomeworkController extends ChangeNotifier {
  final MockAiService _aiService = MockAiService();
  
  HomeworkState _state = HomeworkState.initial;
  String? _currentImagePath;
  String? _recognizedText;
  HomeworkGrade? _currentGrade;
  List<HomeworkSubmission> _submissions = [];
  List<XPEvent> _xpEvents = [];
  int _totalXP = 0;
  String? _errorMessage;
  bool _isOffline = false;
  
  // Getters
  HomeworkState get state => _state;
  String? get currentImagePath => _currentImagePath;
  String? get recognizedText => _recognizedText;
  HomeworkGrade? get currentGrade => _currentGrade;
  List<HomeworkSubmission> get submissions => _submissions;
  List<XPEvent> get xpEvents => _xpEvents;
  int get totalXP => _totalXP;
  String? get errorMessage => _errorMessage;
  bool get isOffline => _isOffline;
  bool get isLoading => _state == HomeworkState.scanning || _state == HomeworkState.processing;
  
  /// Kameradan rasm olish va OCR boshlash
  Future<void> captureAndScan(String imagePath) async {
    if (_isOffline) {
      _errorMessage = 'Internet aloqasi yo\'q. Iltimos, ulanishni tekshiring.';
      _state = HomeworkState.error;
      notifyListeners();
      return;
    }
    
    try {
      _state = HomeworkState.scanning;
      _currentImagePath = imagePath;
      _errorMessage = null;
      notifyListeners();
      
      // OCR orqali matnni tanish
      _recognizedText = await _aiService.recognizeTextFromImage(imagePath);
      
      _state = HomeworkState.processing;
      notifyListeners();
      
      // AI baholash
      _currentGrade = await _aiService.gradeHomework(_recognizedText!);
      
      // Submission yaratish
      final submission = HomeworkSubmission(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        taskId: 'task_${DateTime.now().millisecond}',
        recognizedText: _recognizedText!,
        submittedAt: DateTime.now(),
        grade: _currentGrade,
        imagePath: imagePath,
      );
      
      _submissions.insert(0, submission);
      
      // XP qo'shish
      if (_currentGrade != null) {
        _totalXP += _currentGrade!.xpEarned;
        _xpEvents.insert(0, XPEvent(
          id: submission.id,
          amount: _currentGrade!.xpEarned,
          reason: 'Vazifa bajarildi: ${_currentGrade!.badge}',
          timestamp: DateTime.now(),
        ));
      }
      
      _state = HomeworkState.result;
      notifyListeners();
      
    } on LowConfidenceException catch (e) {
      _errorMessage = e.message;
      _state = HomeworkState.error;
      notifyListeners();
      rethrow;
    } catch (e) {
      _errorMessage = 'Xatolik yuz berdi: $e';
      _state = HomeworkState.error;
      notifyListeners();
    }
  }
  
  /// Qayta skanerlash
  void reset() {
    _currentImagePath = null;
    _recognizedText = null;
    _currentGrade = null;
    _errorMessage = null;
    _state = HomeworkState.initial;
    notifyListeners();
  }
  
  /// Offline rejimini o'rnatish (test uchun)
  void setOffline(bool value) {
    _isOffline = value;
    notifyListeners();
  }
  
  /// Xatolikni tozalash
  void clearError() {
    _errorMessage = null;
    if (_state == HomeworkState.error) {
      _state = HomeworkState.initial;
    }
    notifyListeners();
  }
}
