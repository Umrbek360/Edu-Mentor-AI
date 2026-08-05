import 'package:flutter/material.dart';
import 'design_tokens.dart';

/// EduMentor AI App Theme
/// Space Grotesk (sarlavha) + Inter (matn)
class AppTheme {
  static ThemeData get lightTheme {
    return ThemeData(
      brightness: Brightness.dark, // Kosmik tema har doim dark
      primaryColor: DesignTokens.primary,
      scaffoldBackgroundColor: Colors.transparent,
      
      // Font oilasi
      fontFamily: DesignTokens.fontBody,
      
      // Text theme
      textTheme: const TextTheme(
        displayLarge: TextStyle(
          fontFamily: DesignTokens.fontHeading,
          fontSize: DesignTokens.fontSize3XL,
          fontWeight: DesignTokens.weightBold,
          color: DesignTokens.textPrimary,
        ),
        displayMedium: TextStyle(
          fontFamily: DesignTokens.fontHeading,
          fontSize: DesignTokens.fontSize2XL,
          fontWeight: DesignTokens.weightBold,
          color: DesignTokens.textPrimary,
        ),
        displaySmall: TextStyle(
          fontFamily: DesignTokens.fontHeading,
          fontSize: DesignTokens.fontSizeXL,
          fontWeight: DesignTokens.weightSemiBold,
          color: DesignTokens.textPrimary,
        ),
        headlineMedium: TextStyle(
          fontFamily: DesignTokens.fontHeading,
          fontSize: DesignTokens.fontSizeLG,
          fontWeight: DesignTokens.weightSemiBold,
          color: DesignTokens.textPrimary,
        ),
        titleLarge: TextStyle(
          fontFamily: DesignTokens.fontHeading,
          fontSize: DesignTokens.fontSizeLG,
          fontWeight: DesignTokens.weightMedium,
          color: DesignTokens.textPrimary,
        ),
        bodyLarge: TextStyle(
          fontFamily: DesignTokens.fontBody,
          fontSize: DesignTokens.fontSizeMD,
          fontWeight: DesignTokens.weightRegular,
          color: DesignTokens.textPrimary,
        ),
        bodyMedium: TextStyle(
          fontFamily: DesignTokens.fontBody,
          fontSize: DesignTokens.fontSizeMD,
          fontWeight: DesignTokens.weightRegular,
          color: DesignTokens.textSecondary,
        ),
        bodySmall: TextStyle(
          fontFamily: DesignTokens.fontBody,
          fontSize: DesignTokens.fontSizeSM,
          fontWeight: DesignTokens.weightRegular,
          color: DesignTokens.textMuted,
        ),
        labelLarge: TextStyle(
          fontFamily: DesignTokens.fontBody,
          fontSize: DesignTokens.fontSizeMD,
          fontWeight: DesignTokens.weightSemiBold,
          color: DesignTokens.textPrimary,
        ),
      ),
      
      // Elevated button theme
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: DesignTokens.primary,
          foregroundColor: DesignTokens.textPrimary,
          elevation: 0,
          padding: const EdgeInsets.symmetric(
            horizontal: DesignTokens.lg,
            vertical: DesignTokens.md,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          ),
          textStyle: const TextStyle(
            fontFamily: DesignTokens.fontBody,
            fontSize: DesignTokens.fontSizeMD,
            fontWeight: DesignTokens.weightSemiBold,
          ),
        ),
      ),
      
      // Card theme
      cardTheme: CardTheme(
        color: Colors.transparent,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(DesignTokens.cardRadius),
        ),
      ),
      
      // Input decoration theme
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: DesignTokens.glassWhite,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          borderSide: const BorderSide(color: DesignTokens.glassBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          borderSide: const BorderSide(color: DesignTokens.glassBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          borderSide: const BorderSide(color: DesignTokens.accent, width: 2),
        ),
        contentPadding: const EdgeInsets.symmetric(
          horizontal: DesignTokens.md,
          vertical: DesignTokens.md,
        ),
      ),
      
      // Progress bar theme
      progressIndicatorTheme: const ProgressIndicatorThemeData(
        color: DesignTokens.primary,
        linearTrackColor: DesignTokens.glassWhite,
      ),
    );
  }
}
