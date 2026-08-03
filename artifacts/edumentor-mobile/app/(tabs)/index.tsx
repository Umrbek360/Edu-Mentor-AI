import React from 'react';
import { FlatList, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useGetDashboard } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import SubjectCard from '@/components/SubjectCard';
import TaskItem from '@/components/TaskItem';
import XPBadge from '@/components/XPBadge';
import SkeletonLoader, { SkeletonCard } from '@/components/SkeletonLoader';
import { useQueryClient } from '@tanstack/react-query';
import { getGetDashboardQueryKey, useCompleteTask } from '@workspace/api-client-react';

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useGetDashboard();
  const completeTask = useCompleteTask();

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  const handleCompleteTask = (id: string) => {
    completeTask.mutate({ id }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetDashboardQueryKey() }),
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.topLeft}>
            {isLoading ? (
              <SkeletonLoader height={22} width={160} />
            ) : (
              <Text style={[styles.greeting, { color: colors.foreground }]}>
                Salom, {data?.user?.name ?? 'Foydalanuvchi'}!
              </Text>
            )}
          </View>
          <TouchableOpacity style={[styles.notifBtn, { borderColor: colors.border, backgroundColor: colors.card }]} testID="button-notifications">
            <Feather name="bell" size={18} color={colors.foreground} />
            {data?.notification_count ? (
              <View style={[styles.notifDot, { backgroundColor: colors.destructive }]} />
            ) : null}
          </TouchableOpacity>
        </View>

        {/* XP + Streak */}
        <View style={styles.xpRow}>
          {isLoading ? (
            <SkeletonLoader height={36} width="60%" borderRadius={20} />
          ) : (
            <XPBadge xp={data?.user?.xp ?? 0} streak={data?.user?.streak ?? 0} />
          )}
        </View>

        {/* Subjects */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Fanlar</Text>
        {isLoading ? (
          <View style={styles.subjectGrid}>
            {[1, 2, 3, 4].map((i) => <SkeletonLoader key={i} height={100} style={{ flex: 1, margin: 4, borderRadius: 12 }} />)}
          </View>
        ) : isError ? (
          <GlassCard><Text style={{ color: colors.destructive }}>Xatolik yuz berdi</Text></GlassCard>
        ) : (
          <View style={styles.subjectGrid}>
            {(data?.subjects ?? []).map((s) => (
              <SubjectCard
                key={s.id}
                name={s.name}
                color={s.color}
                progress={s.progress}
                onPress={() => router.push(`/coming-soon/${encodeURIComponent(s.name)}`)}
              />
            ))}
          </View>
        )}

        {/* Today's tasks */}
        <View style={styles.tasksHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Bugungi vazifalar</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/tasks')} testID="link-all-tasks">
            <Text style={{ color: colors.primary, fontSize: 13 }}>Barchasi</Text>
          </TouchableOpacity>
        </View>
        <GlassCard>
          {isLoading ? (
            <SkeletonCard />
          ) : (data?.tasks ?? []).length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="check-circle" size={32} color={colors.success} />
              <Text style={{ color: colors.mutedForeground, marginTop: 8 }}>Barcha vazifalar bajarildi!</Text>
            </View>
          ) : (
            (data?.tasks ?? []).map((t) => (
              <TaskItem
                key={t.id}
                id={t.id}
                title={t.title}
                xp={t.xp}
                completed={t.completed}
                onComplete={handleCompleteTask}
              />
            ))
          )}
        </GlassCard>

        {/* Quick actions */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Tez harakatlar</Text>
        <View style={styles.quickRow}>
          {[
            { label: 'Video darslar', icon: 'play-circle' as const, route: '/video/index' as const },
            { label: 'Rejalashtirish', icon: 'calendar' as const, route: '/scheduler' as const },
            { label: 'Yutuqlar', icon: 'award' as const, route: '/gamification' as const },
            { label: 'Ota-ona', icon: 'users' as const, route: '/parent' as const },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => router.push(item.route as any)}
              style={[styles.quickBtn, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}
              testID={`button-quick-${item.label}`}
            >
              <Feather name={item.icon} size={20} color={colors.primary} />
              <Text style={[styles.quickLabel, { color: colors.mutedForeground }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  topLeft: { flex: 1 },
  greeting: { fontSize: 20, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  notifBtn: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  notifDot: { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4 },
  xpRow: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, marginTop: 4, fontFamily: 'SpaceGrotesk_700Bold' },
  subjectGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginBottom: 8 },
  tasksHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  emptyState: { alignItems: 'center', paddingVertical: 16 },
  quickRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  quickBtn: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderWidth: 1 },
  quickLabel: { fontSize: 12, flex: 1 },
});
