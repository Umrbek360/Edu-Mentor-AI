import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useGetChildren } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function ParentScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { data: children, isLoading } = useGetChildren();
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 20 }]}>
        {isLoading ? (
          <View style={{ gap: 12 }}>
            <SkeletonLoader height={100} borderRadius={12} />
            <SkeletonLoader height={200} borderRadius={12} />
          </View>
        ) : (children ?? []).length === 0 ? (
          <View style={styles.empty}>
            <Feather name="users" size={40} color={colors.mutedForeground} />
            <Text style={{ color: colors.mutedForeground, marginTop: 8 }}>Farzandlar topilmadi</Text>
          </View>
        ) : (
          (children ?? []).map((child) => (
            <View key={child.id}>
              {/* Child header */}
              <GlassCard style={styles.childHeader}>
                <View style={styles.childRow}>
                  <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                    <Text style={styles.avatarText}>{child.name.charAt(0)}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.childName, { color: colors.foreground }]}>{child.name}</Text>
                    <Text style={[styles.childGrade, { color: colors.mutedForeground }]}>{child.grade}-sinf</Text>
                  </View>
                  <View style={[styles.progressBadge, { backgroundColor: colors.success + '22' }]}>
                    <Text style={[styles.progressNum, { color: colors.success }]}>{child.overall_progress}%</Text>
                    {(child.progress_change ?? 0) > 0 && (
                      <Text style={{ color: colors.success, fontSize: 10 }}>+{child.progress_change}%</Text>
                    )}
                  </View>
                </View>
              </GlassCard>

              {/* Donut-like overall */}
              <GlassCard style={styles.overallCard}>
                <View style={styles.ringRow}>
                  <View style={[styles.ring, { borderColor: colors.primary }]}>
                    <Text style={[styles.ringNum, { color: colors.primary }]}>{child.overall_progress}%</Text>
                    <Text style={[styles.ringLabel, { color: colors.mutedForeground }]}>Umumiy</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.changeBadge, { color: colors.success }]}>+{child.progress_change}% o'sish</Text>
                    <Text style={[styles.changeDesc, { color: colors.mutedForeground }]}>Bu hafta yaxshi ishladi</Text>
                  </View>
                </View>
              </GlassCard>

              {/* Subject bars */}
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Fanlar bo'yicha</Text>
              <GlassCard>
                {child.subjects.map((s) => (
                  <View key={s.id} style={styles.subjectRow}>
                    <View style={[styles.subjectDot, { backgroundColor: s.color }]} />
                    <Text style={[styles.subjectName, { color: colors.foreground }]}>{s.name}</Text>
                    <View style={{ flex: 1, marginHorizontal: 10 }}>
                      <ProgressBar progress={s.progress} color={s.color} height={6} />
                    </View>
                    <Text style={[styles.subjectPct, { color: s.color }]}>{s.progress}%</Text>
                  </View>
                ))}
              </GlassCard>

              {/* AI comment */}
              <GlassCard style={styles.aiCard}>
                <View style={styles.aiRow}>
                  <Feather name="cpu" size={16} color={colors.primary} />
                  <Text style={[styles.aiTitle, { color: colors.primary }]}>AI tahlil</Text>
                </View>
                <Text style={[styles.aiComment, { color: colors.foreground }]}>{child.ai_comment}</Text>
              </GlassCard>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  empty: { alignItems: 'center', paddingVertical: 60 },
  childHeader: { marginBottom: 12 },
  childRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  childName: { fontSize: 18, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  childGrade: { fontSize: 13, marginTop: 2 },
  progressBadge: { alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  progressNum: { fontSize: 20, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  overallCard: { marginBottom: 16 },
  ringRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  ring: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
  ringNum: { fontSize: 18, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  ringLabel: { fontSize: 10 },
  changeBadge: { fontSize: 16, fontWeight: '700' },
  changeDesc: { fontSize: 12, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  subjectRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  subjectDot: { width: 8, height: 8, borderRadius: 4 },
  subjectName: { width: 90, fontSize: 13, marginLeft: 8 },
  subjectPct: { width: 36, textAlign: 'right', fontSize: 12, fontWeight: '700' },
  aiCard: { marginTop: 8 },
  aiRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  aiTitle: { fontWeight: '700', fontSize: 14 },
  aiComment: { fontSize: 14, lineHeight: 21 },
});
