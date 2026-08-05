import 'package:flutter/material.dart';
import '../theme/design_tokens.dart';

/// Shisha (glass) effektli karta widgeti
class GlassCard extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final double? borderRadius;
  final VoidCallback? onTap;
  
  const GlassCard({
    super.key,
    required this.child,
    this.padding,
    this.borderRadius,
    this.onTap,
  });
  
  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius ?? DesignTokens.cardRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 10, sigmaY: 10),
        child: Container(
          decoration: BoxDecoration(
            color: DesignTokens.glassWhite,
            borderRadius: BorderRadius.circular(borderRadius ?? DesignTokens.cardRadius),
            border: Border.all(
              color: DesignTokens.glassBorder,
              width: 1,
            ),
            boxShadow: DesignTokens.cardShadow,
          ),
          child: Material(
            color: Colors.transparent,
            child: InkWell(
              onTap: onTap,
              borderRadius: BorderRadius.circular(borderRadius ?? DesignTokens.cardRadius),
              child: Padding(
                padding: padding ?? const EdgeInsets.all(DesignTokens.md),
                child: child,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
