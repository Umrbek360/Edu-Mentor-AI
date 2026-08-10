import 'package:flutter/foundation.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

/// Environment variables manager
class Env {
  static bool _isLoaded = false;

  /// Load environment variables from .env file
  static Future<void> load() async {
    if (_isLoaded) return;

    try {
      await dotenv.load(fileName: '.env');
      _isLoaded = true;
      debugPrint('✅ .env fayl yuklandi');
    } catch (e) {
      // .env fayl yo'q bo'lsa ham crash qilmasin
      debugPrint('⚠️ .env fayl topilmadi yoki yuklanmadi: $e');
      _isLoaded = true;
    }
  }

  /// Get Gemini API key
  static String? get geminiApiKey => 
      dotenv.env['GEMINI_API_KEY']?.trim().isNotEmpty == true 
          ? dotenv.env['GEMINI_API_KEY'] 
          : null;

  /// Get OpenAI API key
  static String? get openAiApiKey => 
      dotenv.env['OPENAI_API_KEY']?.trim().isNotEmpty == true 
          ? dotenv.env['OPENAI_API_KEY'] 
          : null;

  /// Get Supabase URL
  static String? get supabaseUrl => 
      dotenv.env['SUPABASE_URL']?.trim().isNotEmpty == true 
          ? dotenv.env['SUPABASE_URL'] 
          : null;

  /// Get Supabase Anon Key
  static String? get supabaseAnonKey => 
      dotenv.env['SUPABASE_ANON_KEY']?.trim().isNotEmpty == true 
          ? dotenv.env['SUPABASE_ANON_KEY'] 
          : null;

  /// Check if any AI service is configured
  static bool get hasAiService => geminiApiKey != null || openAiApiKey != null;

  /// Get active AI service type: 'gemini', 'openai', or 'mock'
  static String get activeAiService {
    if (openAiApiKey != null) return 'openai';
    if (geminiApiKey != null) return 'gemini';
    return 'mock';
  }
}
