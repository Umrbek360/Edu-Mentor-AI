import 'package:flutter/material.dart';
import 'package:camera/camera.dart';
import 'package:provider/provider.dart';
import '../../../core/theme/design_tokens.dart';
import '../../../core/widgets/glass_card.dart';
import '../../../core/widgets/app_button.dart';
import '../../../core/widgets/progress_bar.dart';
import '../presentation/homework_controller.dart';
import '../widgets/solution_step_card.dart';

/// Vazifa skaneri ekrani
class HomeworkScreen extends StatefulWidget {
  const HomeworkScreen({super.key});

  @override
  State<HomeworkScreen> createState() => _HomeworkScreenState();
}

class _HomeworkScreenState extends State<HomeworkScreen> with TickerProviderStateMixin {
  CameraController? _cameraController;
  bool _isCameraInitialized = false;
  bool _isFlashOn = false;
  
  @override
  void initState() {
    super.initState();
    _initializeCamera();
  }
  
  Future<void> _initializeCamera() async {
    try {
      final cameras = await availableCameras();
      if (cameras.isEmpty) return;
      
      _cameraController = CameraController(
        cameras.first,
        ResolutionPreset.high,
        enableAudio: false,
      );
      
      await _cameraController!.initialize();
      
      if (!mounted) return;
      setState(() {
        _isCameraInitialized = true;
      });
    } catch (e) {
      debugPrint('Kamera xatoligi: $e');
    }
  }
  
  @override
  void dispose() {
    _cameraController?.dispose();
    super.dispose();
  }
  
  Future<void> _takePicture() async {
    if (!_isCameraInitialized || _cameraController == null) return;
    
    try {
      final image = await _cameraController!.takePicture();
      
      if (!mounted) return;
      
      // Controller orqali OCR va baholashni boshlash
      await context.read<HomeworkController>().captureAndScan(image.path);
      
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Rasm olishda xatolik: $e'),
          backgroundColor: DesignTokens.error,
        ),
      );
    }
  }
  
  void _toggleFlash() {
    if (_cameraController == null) return;
    
    setState(() {
      _isFlashOn = !_isFlashOn;
    });
    
    _cameraController!.setFlash(_isFlashOn ? FlashMode.torch : FlashMode.off);
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent,
      body: Consumer<HomeworkController>(
        builder: (context, controller, child) {
          return Stack(
            children: [
              // Asosiy kontent
              AnimatedSwitcher(
                duration: const Duration(milliseconds: 300),
                switchInCurve: Curves.easeInOut,
                switchOutCurve: Curves.easeInOut,
                child: _buildContent(controller),
              ),
              
              // Offline banner
              if (controller.isOffline)
                Positioned(
                  top: 0,
                  left: 0,
                  right: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 16),
                    color: DesignTokens.warning,
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.wifi_off, size: 16, color: Colors.white),
                        const SizedBox(width: 8),
                        Text(
                          'Offline rejim',
                          style: DesignTokens.caption.copyWith(
                            color: Colors.white,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          );
        },
      ),
    );
  }
  
  Widget _buildContent(HomeworkController controller) {
    switch (controller.state) {
      case HomeworkState.initial:
      case HomeworkState.scanning:
        return _buildCameraView(controller);
        
      case HomeworkState.processing:
        return _buildProcessingView();
        
      case HomeworkState.result:
        return _buildResultView(controller);
        
      case HomeworkState.error:
        return _buildErrorView(controller);
        
      case HomeworkState.empty:
        return _buildEmptyView();
    }
  }
  
  /// (a) Kamera ko'rinishi
  Widget _buildCameraView(HomeworkController controller) {
    return Column(
      children: [
        // Top bar
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 48, 16, 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(
                onPressed: () => Navigator.pop(context),
                icon: const Icon(Icons.arrow_back, color: Colors.white),
              ),
              GlassCard(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                child: Row(
                  children: [
                    Icon(
                      Icons.flash_on,
                      color: _isFlashOn ? DesignTokens.accent : Colors.white54,
                      size: 20,
                    ),
                    const SizedBox(width: 4),
                    Text(
                      'Flesh',
                      style: DesignTokens.caption.copyWith(color: Colors.white),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        
        // Kamera preview
        Expanded(
          child: _isCameraInitialized && _cameraController != null
              ? Stack(
                  children: [
                    CameraPreview(_cameraController!),
                    
                    // Yashil fokus-ramka (pulsatsiya)
                    Center(
                      child: TweenAnimationBuilder<double>(
                        tween: Tween(begin: 0.8, end: 1.2),
                        duration: const Duration(milliseconds: 1500),
                        onRepeat: (value) {},
                        builder: (context, value, child) {
                          return Transform.scale(
                            scale: value,
                            child: child,
                          );
                        },
                        child: Container(
                          width: 280,
                          height: 280,
                          decoration: BoxDecoration(
                            border: Border.all(
                              color: DesignTokens.success.withOpacity(0.8),
                              width: 3,
                            ),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: CustomPaint(
                            painter: CornerPainter(),
                          ),
                        ),
                      ),
                    ),
                    
                    // OCR% badge (scanning holatida)
                    if (controller.state == HomeworkState.scanning)
                      Positioned(
                        bottom: 100,
                        left: 0,
                        right: 0,
                        child: Center(
                          child: GlassCard(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 16,
                              vertical: 8,
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                SizedBox(
                                  width: 16,
                                  height: 16,
                                  child: CircularProgressIndicator(
                                    strokeWidth: 2,
                                    color: DesignTokens.success,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  'Skanerlanmoqda...',
                                  style: DesignTokens.bodySmall.copyWith(
                                    color: Colors.white,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                  ],
                )
              : const Center(
                  child: CircularProgressIndicator(
                    color: DesignTokens.primary,
                  ),
                ),
        ),
        
        // Pastki panel
        Container(
          padding: const EdgeInsets.fromLTRB(24, 24, 24, 48),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [
                Colors.transparent,
                DesignTokens.backgroundDark.withOpacity(0.9),
              ],
            ),
          ),
          child: Column(
            children: [
              Text(
                'Vazifa rasmini joylashtiring',
                style: DesignTokens.headlineSmall.copyWith(
                  color: Colors.white,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Matn avtomatik taniladi va tekshiriladi',
                style: DesignTokens.bodyMedium.copyWith(
                  color: Colors.white70,
                ),
              ),
              const SizedBox(height: 24),
              AppButton(
                text: '📸 Skanerlash',
                onPressed: controller.isLoading ? null : _takePicture,
                isLoading: controller.state == HomeworkState.scanning,
                fullWidth: true,
              ),
            ],
          ),
        ),
      ],
    );
  }
  
  /// (b) Jarayon ko'rinishi
  Widget _buildProcessingView() {
    return Center(
      child: GlassCard(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            SizedBox(
              width: 64,
              height: 64,
              child: CircularProgressIndicator(
                strokeWidth: 4,
                color: DesignTokens.primary,
                valueColor: AlwaysStoppedAnimation<Color>(
                  DesignTokens.accent,
                ),
              ),
            ),
            const SizedBox(height: 24),
            Text(
              'AI tahlil qilmoqda...',
              style: DesignTokens.headlineSmall.copyWith(
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Bosqichma-bosqich yechim tayyorlanmoqda',
              style: DesignTokens.bodyMedium.copyWith(
                color: Colors.white70,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
  
  /// (b) Natija ko'rinishi
  Widget _buildResultView(HomeworkController controller) {
    final grade = controller.currentGrade;
    if (grade == null) return const SizedBox.shrink();
    
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 48, 16, 32),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Back button
          IconButton(
            onPressed: () => controller.reset(),
            icon: const Icon(Icons.arrow_back, color: Colors.white),
          ),
          
          // Ball va badge
          Center(
            child: Column(
              children: [
                TweenAnimationBuilder<double>(
                  tween: Tween(begin: 0.0, end: grade.score),
                  duration: const Duration(milliseconds: 1500),
                  curve: Curves.elasticOut,
                  builder: (context, value, child) {
                    return Text(
                      '${value.toStringAsFixed(1)}/10 ⭐',
                      style: DesignTokens.displayLarge.copyWith(
                        color: value >= 9.0 
                            ? DesignTokens.gold 
                            : value >= 7.0 
                                ? DesignTokens.accent 
                                : DesignTokens.textPrimary,
                        fontSize: 48,
                      ),
                    );
                  },
                ),
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 20,
                    vertical: 8,
                  ),
                  decoration: BoxDecoration(
                    color: grade.score >= 9.0 
                        ? DesignTokens.success.withOpacity(0.2)
                        : grade.score >= 7.0
                            ? DesignTokens.accent.withOpacity(0.2)
                            : DesignTokens.warning.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(
                      color: grade.score >= 9.0 
                          ? DesignTokens.success
                          : grade.score >= 7.0
                              ? DesignTokens.accent
                              : DesignTokens.warning,
                      width: 2,
                    ),
                  ),
                  child: Text(
                    grade.badge,
                    style: DesignTokens.titleMedium.copyWith(
                      color: grade.score >= 9.0 
                          ? DesignTokens.success
                          : grade.score >= 7.0
                              ? DesignTokens.accent
                              : DesignTokens.warning,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ],
            ),
          ),
          
          const SizedBox(height: 24),
          
          // Feedback
          GlassCard(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                Icon(
                  grade.errorsCount == 0 
                      ? Icons.celebration 
                      : grade.errorsCount <= 1
                          ? Icons.thumb_up
                          : Icons.info_outline,
                  color: grade.errorsCount == 0 
                      ? DesignTokens.gold 
                      : DesignTokens.accent,
                  size: 32,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        grade.feedback,
                        style: DesignTokens.bodyMedium.copyWith(
                          color: Colors.white,
                        ),
                      ),
                      if (grade.errorsCount > 0) ...[
                        const SizedBox(height: 4),
                        Text(
                          'Xatolar soni: ${grade.errorsCount}',
                          style: DesignTokens.caption.copyWith(
                            color: Colors.white70,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              ],
            ),
          ),
          
          const SizedBox(height: 24),
          
          // XP qo'shilishi animatsiyasi
          if (controller.xpEvents.isNotEmpty)
            TweenAnimationBuilder<int>(
              tween: IntTween(begin: 0, end: controller.xpEvents.first.amount),
              duration: const Duration(milliseconds: 1200),
              curve: Curves.easeOutBack,
              builder: (context, value, child) {
                return GlassCard(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(Icons.star, color: DesignTokens.gold, size: 24),
                      const SizedBox(width: 8),
                      Text(
                        '+$value XP',
                        style: DesignTokens.titleLarge.copyWith(
                          color: DesignTokens.gold,
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
          
          const SizedBox(height: 24),
          
          // Tanilgan matn
          if (controller.recognizedText != null) ...[
            Text(
              'Tanilgan matn:',
              style: DesignTokens.titleMedium.copyWith(
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 8),
            GlassCard(
              padding: const EdgeInsets.all(16),
              child: Text(
                controller.recognizedText!,
                style: DesignTokens.bodyMedium.copyWith(
                  color: Colors.white70,
                ),
              ),
            ),
            const SizedBox(height: 24),
          ],
          
          // Bosqichma-bosqich yechim
          Text(
            'Yechim bosqichlari:',
            style: DesignTokens.titleMedium.copyWith(
              color: Colors.white,
            ),
          ),
          const SizedBox(height: 12),
          
          ...grade.steps.asMap().entries.map((entry) {
            final index = entry.key;
            final step = entry.value;
            return Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: SolutionStepCard(
                stepNumber: step.stepNumber,
                description: step.description,
                latexFormula: step.latexFormula,
                isCorrect: step.isCorrect,
                delay: Duration(milliseconds: index * 200),
              ),
            );
          }),
          
          const SizedBox(height: 32),
          
          // Progress bar
          LinearProgressIndicator(
            value: grade.score / 10,
            backgroundColor: Colors.white24,
            valueColor: AlwaysStoppedAnimation<Color>(
              grade.score >= 9.0 
                  ? DesignTokens.success
                  : grade.score >= 7.0
                      ? DesignTokens.accent
                      : DesignTokens.warning,
            ),
            minHeight: 8,
            borderRadius: BorderRadius.circular(4),
          ),
          
          const SizedBox(height: 32),
          
          // Qayta skanerlash tugmasi
          AppButton(
            text: '🔄 Yana yuborish',
            onPressed: () => controller.reset(),
            variant: ButtonVariant.outlined,
            fullWidth: true,
          ),
        ],
      ),
    );
  }
  
  /// Xatolik ko'rinishi
  Widget _buildErrorView(HomeworkController controller) {
    return Center(
      child: GlassCard(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.error_outline,
              size: 64,
              color: DesignTokens.error,
            ),
            const SizedBox(height: 24),
            Text(
              'Xatolik yuz berdi',
              style: DesignTokens.headlineSmall.copyWith(
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              controller.errorMessage ?? 'Noma\'lum xatolik',
              style: DesignTokens.bodyMedium.copyWith(
                color: Colors.white70,
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 24),
            Row(
              children: [
                Expanded(
                  child: AppButton(
                    text: 'Qayta urinish',
                    onPressed: () {
                      controller.clearError();
                      controller.reset();
                    },
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: AppButton(
                    text: 'Bekor qilish',
                    onPressed: () => controller.reset(),
                    variant: ButtonVariant.outlined,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
  
  /// Bo'sh holat
  Widget _buildEmptyView() {
    return Center(
      child: GlassCard(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.folder_open,
              size: 64,
              color: DesignTokens.textSecondary,
            ),
            const SizedBox(height: 24),
            Text(
              'Hali vazifalar yo\'q',
              style: DesignTokens.headlineSmall.copyWith(
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Yangi vazifa yuklanganida shu yerda ko\'rinadi',
              style: DesignTokens.bodyMedium.copyWith(
                color: Colors.white70,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}

/// Burchaklar chizuvchi CustomPainter
class CornerPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = DesignTokens.success
      ..strokeWidth = 4
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
    
    final cornerLength = 30.0;
    
    // Chap yuqori
    canvas.drawLine(
      Offset(0, cornerLength),
      Offset(0, 0),
      paint,
    );
    canvas.drawLine(
      Offset(0, 0),
      Offset(cornerLength, 0),
      paint,
    );
    
    // O'ng yuqori
    canvas.drawLine(
      Offset(size.width - cornerLength, 0),
      Offset(size.width, 0),
      paint,
    );
    canvas.drawLine(
      Offset(size.width, 0),
      Offset(size.width, cornerLength),
      paint,
    );
    
    // O'ng pastki
    canvas.drawLine(
      Offset(size.width, size.height - cornerLength),
      Offset(size.width, size.height),
      paint,
    );
    canvas.drawLine(
      Offset(size.width, size.height),
      Offset(size.width - cornerLength, size.height),
      paint,
    );
    
    // Chap pastki
    canvas.drawLine(
      Offset(cornerLength, size.height),
      Offset(0, size.height),
      paint,
    );
    canvas.drawLine(
      Offset(0, size.height),
      Offset(0, size.height - cornerLength),
      paint,
    );
  }
  
  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
