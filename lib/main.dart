import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'edumentor.dart';
import 'features/home/presentation/home_screen.dart';
import 'features/homework/presentation/homework_controller.dart';

void main() {
  runApp(const EduMentorApp());
}

class EduMentorApp extends StatelessWidget {
  const EduMentorApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => HomeworkController()),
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
