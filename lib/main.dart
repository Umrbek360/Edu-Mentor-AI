import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'edumentor.dart';
import 'features/home/presentation/home_screen.dart';
import 'features/homework/presentation/homework_controller.dart';
import 'core/services/env.dart';
import 'core/services/gemini_ai_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Load environment variables (won't crash if .env is missing)
  await Env.load();
  
  runApp(const EduMentorApp());
}

class EduMentorApp extends StatelessWidget {
  const EduMentorApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => HomeworkController()),
        // AI Service provider - avtomatik tanlaydi
        Provider<AiService>(
          create: (_) {
            final activeService = Env.activeAiService;
            debugPrint('🤖 Active AI Service: $activeService');
            
            if (activeService == 'openai') {
              // TODO: OpenAI implementatsiyasi kelajakda
              return MockAiService();
            } else if (activeService == 'gemini') {
              final apiKey = Env.geminiApiKey;
              if (apiKey != null) {
                return GeminiAiService(apiKey);
              }
            }
            // Default: Mock service
            return MockAiService();
          },
        ),
      ],
      child: MaterialApp(
        title: 'EduMentor AI',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        home: const CosmicBackground(
          child: HomeScreen(),
        ),
      ),
    );
  }
}
