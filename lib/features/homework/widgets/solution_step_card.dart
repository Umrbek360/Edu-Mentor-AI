import 'package:flutter/material.dart';
import '../../../core/theme/design_tokens.dart';
import '../../../core/widgets/glass_card.dart';

/// Vazifa yechimi bosqichi kartasi
class SolutionStepCard extends StatelessWidget {
  final int stepNumber;
  final String description;
  final String? latexFormula;
  final bool isCorrect;
  final Duration delay;

  const SolutionStepCard({
    super.key,
    required this.stepNumber,
    required this.description,
    this.latexFormula,
    required this.isCorrect,
    this.delay = Duration.zero,
  });

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0.0, end: 1.0),
      duration: const Duration(milliseconds: 400) + delay,
      builder: (context, value, child) {
        return Transform.translate(
          offset: Offset(0, 20 * (1 - value)),
          child: Opacity(
            opacity: value,
            child: child,
          ),
        );
      },
      child: GlassCard(
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Step raqami va status
            Container(
              width: 36,
              height: 36,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: isCorrect 
                    ? DesignTokens.success.withOpacity(0.2)
                    : DesignTokens.error.withOpacity(0.2),
                border: Border.all(
                  color: isCorrect 
                      ? DesignTokens.success 
                      : DesignTokens.error,
                  width: 2,
                ),
              ),
              child: Center(
                child: isCorrect
                    ? const Icon(
                        Icons.check,
                        size: 20,
                        color: DesignTokens.success,
                      )
                    : const Icon(
                        Icons.close,
                        size: 20,
                        color: DesignTokens.error,
                      ),
              ),
            ),
            const SizedBox(width: 12),
            
            // Kontent
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '$stepNumber-qadam',
                    style: DesignTokens.caption.copyWith(
                      color: DesignTokens.textSecondary,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    description,
                    style: DesignTokens.bodyMedium.copyWith(
                      color: DesignTokens.textPrimary,
                    ),
                  ),
                  if (latexFormula != null) ...[
                    const SizedBox(height: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 8,
                      ),
                      decoration: BoxDecoration(
                        color: DesignTokens.primary.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        latexFormula!,
                        style: DesignTokens.code.copyWith(
                          color: DesignTokens.primary,
                          fontFamily: 'monospace',
                        ),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
