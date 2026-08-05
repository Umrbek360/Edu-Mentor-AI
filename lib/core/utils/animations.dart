import 'package:flutter/material.dart';

/// XP hisoblagich animatsiyasi uchun yordamchi klass
class XPCounter extends StatefulWidget {
  final int initialValue;
  final int targetValue;
  final Duration duration;
  final TextStyle? style;

  const XPCounter({
    super.key,
    required this.initialValue,
    required this.targetValue,
    this.duration = const Duration(milliseconds: 800),
    this.style,
  });

  @override
  State<XPCounter> createState() => _XPCounterState();
}

class _XPCounterState extends State<XPCounter> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<int> _animation;
  int _currentXP = 0;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: widget.duration);
    _animation = IntTween(begin: widget.initialValue, end: widget.targetValue).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeOutQuad),
    );
    _controller.addListener(() {
      setState(() {
        _currentXP = _animation.value;
      });
    });
    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Text(
      '⭐ $_currentXP XP',
      style: widget.style,
    );
  }
}

/// Staggered animatsiya uchun yordamchi
class StaggeredAnimation extends StatelessWidget {
  final Widget child;
  final int index;
  final Duration baseDuration;

  const StaggeredAnimation({
    super.key,
    required this.child,
    required this.index,
    this.baseDuration = const Duration(milliseconds: 100),
  });

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0.0, end: 1.0),
      duration: baseDuration * (index + 1),
      curve: Curves.easeOutCubic,
      builder: (context, value, child) {
        return Transform.translate(
          offset: Offset(0, 20 * (1 - value)),
          child: Opacity(
            opacity: value,
            child: child,
          ),
        );
      },
      child: child,
    );
  }
}
