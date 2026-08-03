import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useGetGamification, useGetLeaderboard } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function GamificationScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { data: gami, isLoading: gamiLoading } = useGetGamification();
  const { data: leaderboard } = useGetLeaderboard();
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 20 }]}>
        {/* XP & Level */}
        <GlassCard style={styles.heroCard}>
          {gamiLoading ? <SkeletonLoader height={80} /> : (
            <View style={styles.heroRow}>
              <View style={[styles.levelCircle, { borderColor: colors.gold }]}>
                <Text style={[styles.levelNum, { color: colors.gold }]}>{gami?.level ?? 1}</Text>
                <Text style={[styles.levelLabel, { color: colors.mutedForeground }]}>Daraja</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.xpRow}>
                  <Feather name="star" size={14} color={colors.gold} />
                  <Text style={[styles.xpNum, { color: colors.foreground }]}>{gami?.xp?.toLocaleString() ?? 0} XP</Text>
                </View>
                <ProgressBar
                  progress={Math.min(100, ((gami?.xp ?? 0) % 500) / 5)}
                  color={colors.gold}
                  height={8}
                  style={{ marginTop: 6, marginBottom: 4 }}
                />
                <Text style={{ color: colors.mutedForeground, fontSize: 11 }}>
                  Keyingi darajaga {gami?.xp_to_next_level ?? 0} XP
                </Text>
              </View>
            </View>
          )}
        </GlassCard>

        {/* Streak calendar */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Streak: {gami?.streak ?? 0} kun</Text>
        <GlassCard>
          <View style={styles.streakGrid}>
            {(gami?.streak_calendar ?? Array(30).fill(false)).map((active, i) => (
              <View
                key={i}
                style={[styles.streakDay, { backgroundColor: active ? colors.destructive : colors.muted }]}
              />
            ))}
          </View>
        </GlassCard>

        {/* Badges */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Nishonlar</Text>
        <View style={styles.badgesGrid}>
          {(gami?.badges ?? []).map((badge) => (
            <View
              key={badge.id}
              style={[styles.badgeItem, {
                backgroundColor: badge.earned ? colors.primary + '22' : colors.muted,
                borderColor: badge.earned ? colors.primary + '44' : colors.border,
                opacity: badge.earned ? 1 : 0.5,
              }]}
            >
              <Feather name="award" size={22} color={badge.earned ? colors.gold : colors.mutedForeground} />
              <Text style={[styles.badgeName, { color: colors.foreground }]} numberOfLines={2}>{badge.name}</Text>
            </View>
          ))}
        </View>

        {/* Leaderboard */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Liderlar jadvali</Text>
        <GlassCard>
          {(leaderboard ?? []).slice(0, 5).map((entry, idx) => (
            <View
              key={entry.rank}
              style={[styles.leaderRow, {
                borderBottomColor: colors.border,
                borderBottomWidth: idx < 4 ? 1 : 0,
                backgroundColor: entry.is_me ? colors.primary + '15' : 'transparent',
              }]}
            >
              <Text style={[styles.rank, { color: idx < 3 ? colors.gold : colors.mutedForeground }]}>#{entry.rank}</Text>
              <View style={[styles.leaderAvatar, { backgroundColor: entry.is_me ? colors.primary : colors.muted }]}>
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{entry.name.charAt(0)}</Text>
              </View>
              <Text style={[styles.leaderName, { color: colors.foreground, fontWeight: entry.is_me ? '700' : '400' }]}>
                {entry.is_me ? 'Siz' : entry.name}
              </Text>
              <View style={styles.leaderXp}>
                <Feather name="star" size={11} color={colors.gold} />
                <Text style={{ color: colors.gold, fontSize: 12, fontWeight: '700' }}>{entry.xp.toLocaleString()}</Text>
              </View>
            </View>
          ))}
        </GlassCard>

        {/* Rewards */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Mukofotlar</Text>
        {(gami?.rewards ?? []).map((reward) => (
          <GlassCard key={reward.id} style={styles.rewardCard}>
            <View style={styles.rewardRow}>
              <View style={[styles.rewardIcon, { backgroundColor: colors.gold + '22' }]}>
                <Feather name="gift" size={18} color={colors.gold} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rewardName, { color: colors.foreground }]}>{reward.name}</Text>
                <Text style={[styles.rewardDesc, { color: colors.mutedForeground }]}>{reward.description}</Text>
              </View>
              <View style={[styles.xpCost, { backgroundColor: colors.gold + '22' }]}>
                <Feather name="star" size={10} color={colors.gold} />
                <Text style={{ color: colors.gold, fontSize: 11, fontWeight: '700' }}>{reward.xp_cost.toLocaleString()}</Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  heroCard: { marginBottom: 16 },
  heroRow: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  levelCircle: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  levelNum: { fontSize: 24, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  levelLabel: { fontSize: 11 },
  xpRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  xpNum: { fontSize: 18, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, marginTop: 4, fontFamily: 'SpaceGrotesk_700Bold' },
  streakGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  streakDay: { width: 18, height: 18, borderRadius: 4 },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  badgeItem: { width: '30%', alignItems: 'center', padding: 10, borderRadius: 12, borderWidth: 1, gap: 6 },
  badgeName: { fontSize: 11, textAlign: 'center' },
  leaderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  rank: { width: 28, fontSize: 13, fontWeight: '700' },
  leaderAvatar: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  leaderName: { flex: 1, fontSize: 14 },
  leaderXp: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rewardCard: { marginBottom: 10 },
  rewardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rewardIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rewardName: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  rewardDesc: { fontSize: 12 },
  xpCost: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 12 },
});
