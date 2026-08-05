import 'package:flutter/material.dart';
import '../theme/design_tokens.dart';

/// Asosiy tugma widgeti (gradient + glow)
class AppButton extends StatelessWidget {
  final String text;
  final VoidCallback? onPressed;
  final bool isLoading;
  final bool isOutlined;
  final IconData? icon;
  final Color? backgroundColor;
  
  const AppButton({
    super.key,
    required this.text,
    this.onPressed,
    this.isLoading = false,
    this.isOutlined = false,
    this.icon,
    this.backgroundColor,
  });
  
  @override
  Widget build(BuildContext context) {
    if (isOutlined) {
      return _buildOutlinedButton();
    }
    return _buildFilledButton();
  }
  
  Widget _buildFilledButton() {
    return Container(
      decoration: BoxDecoration(
        gradient: backgroundColor != null
            ? null
            : DesignTokens.primaryGradient,
        borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
        boxShadow: backgroundColor == null ? DesignTokens.glowShadow : null,
      ),
      child: Material(
        color: backgroundColor ?? Colors.transparent,
        borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
        child: InkWell(
          onTap: isLoading ? null : onPressed,
          borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          child: Padding(
            padding: const EdgeInsets.symmetric(
              horizontal: DesignTokens.lg,
              vertical: DesignTokens.md,
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                if (isLoading)
                  const SizedBox(
                    width: 20,
                    height: 20,
                    child: CircularProgressIndicator(
                      strokeWidth: 2,
                      valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                    ),
                  )
                else ...[
                  if (icon != null) ...[
                    Icon(icon, size: 20),
                    const SizedBox(width: DesignTokens.sm),
                  ],
                  Text(
                    text,
                    style: const TextStyle(
                      fontFamily: DesignTokens.fontBody,
                      fontSize: DesignTokens.fontSizeMD,
                      fontWeight: DesignTokens.weightSemiBold,
                      color: DesignTokens.textPrimary,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
  
  Widget _buildOutlinedButton() {
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
        border: Border.all(color: DesignTokens.glassBorder),
      ),
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
        child: InkWell(
          onTap: isLoading ? null : onPressed,
          borderRadius: BorderRadius.circular(DesignTokens.buttonRadius),
          child: Padding(
            padding: const EdgeInsets.symmetric(
              horizontal: DesignTokens.lg,
              vertical: DesignTokens.md,
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                if (isLoading)
                  const SizedBox(
                    width: 20,
                    height: 20,
                    child: CircularProgressIndicator(
                      strokeWidth: 2,
                      valueColor: AlwaysStoppedAnimation<Color>(DesignTokens.primary),
                    ),
                  )
                else ...[
                  if (icon != null) ...[
                    Icon(icon, size: 20, color: DesignTokens.primary),
                    const SizedBox(width: DesignTokens.sm),
                  ],
                  Text(
                    text,
                    style: const TextStyle(
                      fontFamily: DesignTokens.fontBody,
                      fontSize: DesignTokens.fontSizeMD,
                      fontWeight: DesignTokens.weightSemiBold,
                      color: DesignTokens.primary,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}
