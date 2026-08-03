import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getGetTasksQueryKey, useCompleteTask, useGetTasks } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import TaskItem from '@/components/TaskItem';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function TasksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: tasks, isLoading, refetch } = useGetTasks();
  const completeTask = useCompleteTask();

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  const done = (tasks ?? []).filter((t) => t.completed).length;
  const total = (tasks ?? []).length;

  const handleComplete = (id: string) => {
    completeTask.mutate({ id }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() }),
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.foreground }]}>Vazifalar</Text>

        {/* Progress card */}
        <GlassCard style={styles.progressCard}>
          <View style={styles.progressRow}>
            <View>
              <Text style={[styles.progressNum, { color: colors.primary }]}>{done}/{total}</Text>
              <Text style={[styles.progressLabel, { color: colors.mutedForeground }]}>Bajarildi</Text>
            </View>
            <View style={[styles.scanBtn, { backgroundColor: colors.primary, borderRadius: colors.radius }]}>
              <TouchableOpacity
                style={styles.scanBtnInner}
                onPress={() => router.push('/homework-scanner')}
                testID="button-homework-scanner"
              >
                <Feather name="camera" size={16} color="#fff" />
                <Text style={styles.scanBtnText}>Vazifani skanerlash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        {/* Task list */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Bugungi vazifalar</Text>
        <GlassCard>
          {isLoading ? (
            <View style={{ gap: 12 }}>
              {[1, 2, 3].map((i) => <SkeletonLoader key={i} height={44} borderRadius={8} />)}
            </View>
          ) : (tasks ?? []).length === 0 ? (
            <View style={styles.empty}>
              <Feather name="check-circle" size={40} color={colors.success} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>Barcha vazifalar bajarildi!</Text>
            </View>
          ) : (
            (tasks ?? []).map((t) => (
              <TaskItem key={t.id} id={t.id} title={t.title} xp={t.xp} completed={t.completed} onComplete={handleComplete} />
            ))
          )}
        </GlassCard>

        {/* Upcoming features */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Qo'shimcha imkoniyatlar</Text>
        {[
          { label: 'Exam Simulator', icon: 'file-text' as const },
          { label: 'AI Flashcards', icon: 'layers' as const },
          { label: 'Homework Battle', icon: 'zap' as const },
        ].map((item) => (
          <TouchableOpacity
            key={item.label}
            onPress={() => router.push(`/coming-soon/${encodeURIComponent(item.label)}` as any)}
            style={[styles.featureRow, { borderColor: colors.border, backgroundColor: colors.card, borderRadius: colors.radius }]}
            testID={`button-feature-${item.label}`}
          >
            <View style={[styles.featureIcon, { backgroundColor: colors.primary + '22' }]}>
              <Feather name={item.icon} size={16} color={colors.primary} />
            </View>
            <Text style={[styles.featureLabel, { color: colors.foreground }]}>{item.label}</Text>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, fontFamily: 'SpaceGrotesk_700Bold' },
  progressCard: { marginBottom: 20 },
  progressRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressNum: { fontSize: 28, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  progressLabel: { fontSize: 12, marginTop: 2 },
  scanBtn: { overflow: 'hidden' },
  scanBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10 },
  scanBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  empty: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  emptyText: { fontSize: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderWidth: 1, marginBottom: 8 },
  featureIcon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  featureLabel: { flex: 1, fontSize: 14 },
});
