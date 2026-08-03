import React from 'react';
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useGetVideos } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function VideoListScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: videos, isLoading } = useGetVideos();
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <FlatList
        data={isLoading ? [] : (videos ?? [])}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: bottomPad + 16 }]}
        ListEmptyComponent={
          isLoading ? (
            <View style={{ gap: 12 }}>
              {[1, 2, 3].map((i) => <SkeletonLoader key={i} height={100} borderRadius={12} />)}
            </View>
          ) : (
            <View style={styles.empty}>
              <Feather name="video-off" size={40} color={colors.mutedForeground} />
              <Text style={{ color: colors.mutedForeground, marginTop: 8 }}>Videolar topilmadi</Text>
            </View>
          )
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/video/${item.id}`)}
            activeOpacity={0.8}
            testID={`video-card-${item.id}`}
          >
            <GlassCard style={styles.videoCard}>
              <View style={[styles.thumbnail, { backgroundColor: colors.muted }]}>
                <Feather name="play-circle" size={32} color={colors.primary} />
                {item.watched_seconds != null && item.watched_seconds > 0 && (
                  <View style={[styles.watchedBadge, { backgroundColor: colors.success }]}>
                    <Text style={styles.watchedText}>Davom ettirilmoqda</Text>
                  </View>
                )}
              </View>
              <View style={styles.videoInfo}>
                <Text style={[styles.videoTitle, { color: colors.foreground }]} numberOfLines={2}>{item.title}</Text>
                <View style={styles.videoMeta}>
                  <View style={[styles.subjectTag, { backgroundColor: colors.primary + '22' }]}>
                    <Text style={{ color: colors.primary, fontSize: 11 }}>{item.subject}</Text>
                  </View>
                  <View style={styles.durationRow}>
                    <Feather name="clock" size={11} color={colors.mutedForeground} />
                    <Text style={{ color: colors.mutedForeground, fontSize: 11 }}>{item.duration}</Text>
                  </View>
                </View>
                {item.chapters && (
                  <Text style={{ color: colors.mutedForeground, fontSize: 11, marginTop: 4 }}>{item.chapters.length} ta bo'lim</Text>
                )}
              </View>
            </GlassCard>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, paddingTop: 8 },
  videoCard: { flexDirection: 'row', marginBottom: 12, padding: 0, overflow: 'hidden' },
  thumbnail: { width: 100, height: 80, alignItems: 'center', justifyContent: 'center' },
  watchedBadge: { position: 'absolute', bottom: 4, left: 4, paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4 },
  watchedText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  videoInfo: { flex: 1, padding: 12 },
  videoTitle: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  videoMeta: { flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' },
  subjectTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  durationRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  empty: { alignItems: 'center', paddingVertical: 40 },
});
