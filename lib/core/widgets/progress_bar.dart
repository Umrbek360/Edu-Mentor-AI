import 'package:flutter/material.dart';
import '../theme/design_tokens.dart';

/// Progress bar widgeti (gradient + animatsiya)
class AppProgressBar extends StatelessWidget {
  final double progress; // 0.0 - 1.0
  final double height;
  final Color? color;
  final bool showLabel;
  final String? label;
  
  const AppProgressBar({
    super.key,
    required this.progress,
    this.height = 8.0,
    this.color,
    this.showLabel = false,
    this.label,
  });
  
  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (showLabel && label != null) ...[
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                label!,
                style: const TextStyle(
                  fontFamily: DesignTokens.fontBody,
                  fontSize: DesignTokens.fontSizeSM,
                  color: DesignTokens.textSecondary,
                ),
              ),
              Text(
                '${(progress * 100).toInt()}%',
                style: const TextStyle(
                  fontFamily: DesignTokens.fontBody,
                  fontSize: DesignTokens.fontSizeSM,
                  color: DesignTokens.gold,
                  fontWeight: DesignTokens.weightSemiBold,
                ),
              ),
            ],
          ),
          const SizedBox(height: DesignTokens.xs),
        ],
        ClipRRect(
          borderRadius: BorderRadius.circular(height / 2),
          child: Container(
            height: height,
            color: DesignTokens.glassWhite,
            child: FractionallySizedBox(
              widthFactor: progress.clamp(0.0, 1.0),
              alignment: Alignment.centerLeft,
              child: Container(
                decoration: BoxDecoration(
                  gradient: color != null
                      ? null
                      : DesignTokens.primaryGradient,
                  color: color,
                  borderRadius: BorderRadius.circular(height / 2),
                  boxShadow: color == null
                      ? [
                          BoxShadow(
                            color: DesignTokens.primary.withOpacity(0.5),
                            blurRadius: 4,
                            spreadRadius: 0,
                          ),
                        ]
                      : null,
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

/// Circular progress indicator (XP uchun)
class CircularProgress extends StatelessWidget {
  final double progress; // 0.0 - 1.0
  final double size;
  final double strokeWidth;
  final Widget? child;
  
  const CircularProgress({
    super.key,
    required this.progress,
    this.size = 60.0,
    this.strokeWidth = 6.0,
    this.child,
  });
  
  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          // Background circle
          CircularProgressIndicator(
            value: 1.0,
            strokeWidth: strokeWidth,
            backgroundColor: DesignTokens.glassWhite,
            valueColor: const AlwaysStoppedAnimation<Color>(Colors.transparent),
          ),
          // Progress circle
          CircularProgressIndicator(
            value: progress.clamp(0.0, 1.0),
            strokeWidth: strokeWidth,
            backgroundColor: Colors.transparent,
            valueColor: const AlwaysStoppedAnimation<Color>(DesignTokens.primary),
          ),
          // Center child
          if (child != null) child!,
        ],
      ),
    );
  }
}
