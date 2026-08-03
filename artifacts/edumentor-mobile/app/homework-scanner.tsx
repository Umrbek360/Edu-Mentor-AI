import React, { useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useGradeHomework } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';

export default function HomeworkScannerScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const gradeHomework = useGradeHomework();
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  const handleGrade = () => {
    if (!text.trim()) return;
    gradeHomework.mutate({ data: { text } });
  };

  const result = gradeHomework.data;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 20 }]}>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Vazifangizni kiriting va AI tekshirsin</Text>

        {/* Text input area */}
        <GlassCard style={styles.inputCard}>
          <TextInput
            style={[styles.textInput, { color: colors.foreground }]}
            placeholder="Vazifa matnini shu yerga yozing yoki joylashtiring..."
            placeholderTextColor={colors.mutedForeground}
            value={text}
            onChangeText={setText}
            multiline
            numberOfLines={6}
            testID="input-homework-text"
          />
        </GlassCard>

        {/* Grade button */}
        <TouchableOpacity
          onPress={handleGrade}
          disabled={!text.trim() || gradeHomework.isPending}
          style={[styles.gradeBtn, { backgroundColor: text.trim() && !gradeHomework.isPending ? colors.primary : colors.muted, borderRadius: colors.radius }]}
          testID="button-grade-homework"
        >
          {gradeHomework.isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Feather name="cpu" size={18} color="#fff" />
              <Text style={styles.gradeBtnText}>AI tekshiruvi</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Result */}
        {result && (
          <View>
            <GlassCard style={styles.resultCard}>
              <View style={styles.scoreRow}>
                <View>
                  <Text style={[styles.scoreNum, { color: colors.primary }]}>{result.score}/{result.max_score}</Text>
                  <Text style={[styles.scoreLabel, { color: colors.mutedForeground }]}>Ball</Text>
                </View>
                <View style={[styles.gradeBadge, { backgroundColor: colors.success + '22' }]}>
                  <Feather name="award" size={16} color={colors.success} />
                  <Text style={[styles.gradeBadgeText, { color: colors.success }]}>A'lo!</Text>
                </View>
                <View style={[styles.errorBadge, { backgroundColor: colors.destructive + '22' }]}>
                  <Text style={[styles.errorBadgeText, { color: colors.destructive }]}>{result.errors} xato</Text>
                </View>
              </View>
              <Text style={[styles.feedback, { color: colors.foreground }]}>{result.feedback}</Text>
            </GlassCard>

            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Baholash mezonlari</Text>
            <GlassCard>
              {Object.entries(result.criteria).map(([key, val]) => (
                <View key={key} style={styles.criteriaRow}>
                  <Text style={[styles.criteriaLabel, { color: colors.foreground }]}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </Text>
                  <View style={{ flex: 1, marginHorizontal: 12 }}>
                    <ProgressBar progress={val as number} color={colors.primary} height={6} />
                  </View>
                  <Text style={[styles.criteriaPct, { color: colors.primary }]}>{val}%</Text>
                </View>
              ))}
            </GlassCard>

            <TouchableOpacity
              onPress={() => { gradeHomework.reset(); setText(''); }}
              style={[styles.retryBtn, { borderColor: colors.primary, borderRadius: colors.radius }]}
              testID="button-retry-grade"
            >
              <Feather name="refresh-ccw" size={16} color={colors.primary} />
              <Text style={[styles.retryBtnText, { color: colors.primary }]}>Yana yuborish</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 12 },
  subtitle: { fontSize: 14, marginBottom: 16 },
  inputCard: { marginBottom: 16 },
  textInput: { fontSize: 14, minHeight: 120, textAlignVertical: 'top', lineHeight: 20 },
  gradeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, marginBottom: 20 },
  gradeBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  resultCard: { marginBottom: 16 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  scoreNum: { fontSize: 32, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  scoreLabel: { fontSize: 12 },
  gradeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  gradeBadgeText: { fontSize: 13, fontWeight: '700' },
  errorBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  errorBadgeText: { fontSize: 12, fontWeight: '600' },
  feedback: { fontSize: 14, lineHeight: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  criteriaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  criteriaLabel: { width: 80, fontSize: 13 },
  criteriaPct: { width: 36, textAlign: 'right', fontSize: 12, fontWeight: '700' },
  retryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderWidth: 1, marginTop: 8 },
  retryBtnText: { fontSize: 14, fontWeight: '600' },
});
