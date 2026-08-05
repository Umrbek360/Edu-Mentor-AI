import 'package:flutter/material.dart';
import 'dart:math' as math;
import '../theme/design_tokens.dart';

/// Kosmik fon widgeti
/// To'q binafsha gradient + yulduzlar + xira glow
class CosmicBackground extends StatefulWidget {
  final Widget? child;
  
  const CosmicBackground({super.key, this.child});
  
  @override
  State<CosmicBackground> createState() => _CosmicBackgroundState();
}

class _CosmicBackgroundState extends State<CosmicBackground>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  final List<_Star> _stars = [];
  final math.Random _random = math.Random();
  
  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 3),
    )..repeat();
    
    // 100 ta yulduz yaratish
    for (int i = 0; i < 100; i++) {
      _stars.add(_Star(
        x: _random.nextDouble(),
        y: _random.nextDouble(),
        size: _random.nextDouble() * 2 + 0.5,
        opacity: _random.nextDouble() * 0.5 + 0.3,
        twinkleSpeed: _random.nextDouble() * 2 + 1,
      ));
    }
  }
  
  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }
  
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(gradient: DesignTokens.cosmicGradient),
      child: Stack(
        children: [
          // Glow effekti (orqa fon)
          Positioned(
            top: -100,
            right: -100,
            child: Container(
              width: 300,
              height: 300,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: RadialGradient(
                  colors: [
                    DesignTokens.primary.withOpacity(0.15),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
          ),
          Positioned(
            bottom: -150,
            left: -150,
            child: Container(
              width: 400,
              height: 400,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: RadialGradient(
                  colors: [
                    DesignTokens.accent.withOpacity(0.1),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
          ),
          
          // Yulduzlar
          AnimatedBuilder(
            animation: _controller,
            builder: (context, child) {
              return CustomPaint(
                painter: _StarPainter(
                  stars: _stars,
                  animationValue: _controller.value,
                ),
                size: Size.infinite,
              );
            },
          ),
          
          // Asosiy kontent
          if (widget.child != null) widget.child!,
        ],
      ),
    );
  }
}

class _Star {
  final double x;
  final double y;
  final double size;
  final double opacity;
  final double twinkleSpeed;
  
  _Star({
    required this.x,
    required this.y,
    required this.size,
    required this.opacity,
    required this.twinkleSpeed,
  });
}

class _StarPainter extends CustomPainter {
  final List<_Star> stars;
  final double animationValue;
  
  _StarPainter({required this.stars, required this.animationValue});
  
  @override
  void paint(Canvas canvas, Size size) {
    for (final star in stars) {
      final twinkle = (math.sin(animationValue * math.pi * 2 * star.twinkleSpeed) + 1) / 2;
      final opacity = star.opacity * (0.5 + twinkle * 0.5);
      
      final paint = Paint()
        ..color = Colors.white.withOpacity(opacity)
        ..style = PaintingStyle.fill;
      
      final x = star.x * size.width;
      final y = star.y * size.height;
      
      canvas.drawCircle(Offset(x, y), star.size, paint);
      
      // Glow around star
      final glowPaint = Paint()
        ..color = Colors.white.withOpacity(opacity * 0.3)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, star.size * 2);
      
      canvas.drawCircle(Offset(x, y), star.size * 2, glowPaint);
    }
  }
  
  @override
  bool shouldRepaint(covariant _StarPainter oldDelegate) {
    return oldDelegate.animationValue != animationValue;
  }
}
