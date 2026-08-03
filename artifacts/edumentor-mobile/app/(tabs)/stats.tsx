import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetStats } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import StatTile from '@/components/StatTile';
import ProgressBar from '@/components/ProgressBar';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { data, isLoading } = useGetStats();

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.foreground }]}>Statistika</Text>

        {/* Overall progress */}
        <GlassCard style={styles.overallCard}>
          {isLoading ? <SkeletonLoader height={80} /> : (
            <View style={styles.overallRow}>
              <View style={[styles.progressCircle, { borderColor: colors.primary }]}>
                <Text style={[styles.circleNum, { color: colors.primary }]}>{data?.overall_progress ?? 0}%</Text>
                <Text style={[styles.circleLabel, { color: colors.mutedForeground }]}>Umumiy</Text>
              </View>
              <View style={styles.overallInfo}>
                <View style={[styles.changeBadge, { backgroundColor: colors.success + '22' }]}>
                  <Text style={[styles.changeText, { color: colors.success }]}>+{data?.progress_change ?? 0}% o'sish</Text>
                </View>
                <Text style={[styles.overallDesc, { color: colors.mutedForeground }]}>Oxirgi oy bilan solishtirganda</Text>
              </View>
            </View>
          )}
        </GlassCard>

        {/* Stat tiles */}
        <View style={styles.tilesRow}>
          {isLoading ? (
            [1, 2, 3].map((i) => <SkeletonLoader key={i} height={70} style={{ flex: 1, margin: 4, borderRadius: 12 }} />)
          ) : (
            <>
              <StatTile label="Darslar" value={data?.lessons ?? 0} color={colors.primary} />
              <StatTile label="Testlar" value={data?.tests ?? 0} color={colors.secondary} />
              <StatTile label="Vazifalar" value={data?.homeworks ?? 0} color={colors.accent} />
            </>
          )}
        </View>

        {/* Per-subject progress */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Fanlar bo'yicha</Text>
        <GlassCard>
          {isLoading ? (
            [1, 2, 3, 4, 5].map((i) => <SkeletonLoader key={i} height={32} style={{ marginBottom: 12, borderRadius: 8 }} />)
          ) : (
            (data?.subjects ?? []).map((s) => (
              <View key={s.id} style={styles.subjectRow}>
                <View style={[styles.subjectDot, { backgroundColor: s.color }]} />
                <Text style={[styles.subjectName, { color: colors.foreground }]}>{s.name}</Text>
                <View style={styles.subjectBar}>
                  <ProgressBar progress={s.progress} color={s.color} height={6} />
                </View>
                <Text style={[styles.subjectPct, { color: s.color }]}>{s.progress}%</Text>
              </View>
            ))
          )}
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, fontFamily: 'SpaceGrotesk_700Bold' },
  overallCard: { marginBottom: 16 },
  overallRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  progressCircle: { width: 90, height: 90, borderRadius: 45, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
  circleNum: { fontSize: 22, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  circleLabel: { fontSize: 11 },
  overallInfo: { flex: 1, gap: 6 },
  changeBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  changeText: { fontSize: 13, fontWeight: '700' },
  overallDesc: { fontSize: 12 },
  tilesRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  subjectRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  subjectDot: { width: 8, height: 8, borderRadius: 4 },
  subjectName: { width: 90, fontSize: 13 },
  subjectBar: { flex: 1 },
  subjectPct: { width: 36, textAlign: 'right', fontSize: 12, fontWeight: '700' },
});
