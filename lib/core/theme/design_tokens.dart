import 'package:flutter/material.dart';

/// EduMentor AI Design Tokens
/// Kosmik tema: to'q binafsha gradient, shisha kartalar, neon glow
class DesignTokens {
  // Asosiy ranglar
  static const Color primary = Color(0xFF6B46C1);
  static const Color accent = Color(0xFF3B82F6);
  static const Color gold = Color(0xFFFBBF24);
  static const Color success = Color(0xFF10B981);
  
  // Fon gradientlari (kosmik)
  static const Color backgroundStart = Color(0xFF1E1B4B);
  static const Color backgroundEnd = Color(0xFF0B0716);
  
  // Shisha (glass) effektlar
  static const Color glassWhite = Color(0x1AFFFFFF);
  static const Color glassBorder = Color(0x33FFFFFF);
  
  // Matn ranglari
  static const Color textPrimary = Color(0xFFFFFFFF);
  static const Color textSecondary = Color(0xB3FFFFFF);
  static const Color textMuted = Color(0x66FFFFFF);
  
  // Gradientlar
  static const LinearGradient cosmicGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [backgroundStart, backgroundEnd],
  );
  
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [primary, accent],
  );
  
  static const LinearGradient goldGradient = LinearGradient(
    colors: [gold, Color(0xFFF59E0B)],
  );
  
  // Shadow va glow
  static List<BoxShadow> get glowShadow => [
    BoxShadow(
      color: primary.withOpacity(0.3),
      blurRadius: 20,
      spreadRadius: 5,
    ),
  ];
  
  static List<BoxShadow> get cardShadow => [
    BoxShadow(
      color: Colors.black.withOpacity(0.2),
      blurRadius: 10,
      spreadRadius: 0,
    ),
  ];
  
  // Border radius
  static const double cardRadius = 16.0;
  static const double buttonRadius = 12.0;
  static const double smallRadius = 8.0;
  
  // Spacing
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
  
  // Font families
  static const String fontHeading = 'SpaceGrotesk';
  static const String fontBody = 'Inter';
  
  // Font sizes
  static const double fontSizeXS = 10.0;
  static const double fontSizeSM = 12.0;
  static const double fontSizeMD = 14.0;
  static const double fontSizeLG = 18.0;
  static const double fontSizeXL = 24.0;
  static const double fontSize2XL = 32.0;
  static const double fontSize3XL = 40.0;
  
  // Font weights
  static const FontWeight weightRegular = FontWeight.w400;
  static const FontWeight weightMedium = FontWeight.w500;
  static const FontWeight weightSemiBold = FontWeight.w600;
  static const FontWeight weightBold = FontWeight.w700;
}
