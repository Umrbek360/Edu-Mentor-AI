import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useGetVideo } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function VideoDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: video, isLoading } = useGetVideo(id ?? '');
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 20 }]}>
        {/* Video player placeholder */}
        <View style={[styles.player, { backgroundColor: colors.muted }]}>
          <Feather name="play-circle" size={56} color={colors.primary} />
          {isLoading
            ? <SkeletonLoader height={14} width={100} style={{ marginTop: 8 }} />
            : <Text style={{ color: colors.mutedForeground, marginTop: 8 }}>{video?.duration}</Text>
          }
        </View>

        {isLoading ? (
          <View style={{ padding: 16, gap: 12 }}>
            <SkeletonLoader height={24} width="70%" />
            <SkeletonLoader height={14} width="40%" />
            <SkeletonLoader height={100} />
          </View>
        ) : (
          <>
            <Text style={[styles.title, { color: colors.foreground }]}>{video?.title}</Text>
            <View style={styles.metaRow}>
              <View style={[styles.subjectTag, { backgroundColor: colors.primary + '22' }]}>
                <Text style={{ color: colors.primary, fontSize: 12 }}>{video?.subject}</Text>
              </View>
              <Feather name="clock" size={13} color={colors.mutedForeground} />
              <Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{video?.duration}</Text>
            </View>

            {/* Controls */}
            <View style={styles.controlsRow}>
              {[0.5, 1, 1.5, 2].map((speed) => (
                <TouchableOpacity
                  key={speed}
                  style={[styles.speedBtn, { borderColor: speed === 1 ? colors.primary : colors.border, backgroundColor: speed === 1 ? colors.primary + '22' : 'transparent' }]}
                  testID={`button-speed-${speed}`}
                >
                  <Text style={{ color: speed === 1 ? colors.primary : colors.mutedForeground, fontSize: 12 }}>{speed}x</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={[styles.speedBtn, { borderColor: colors.border }]} testID="button-subtitles">
                <Feather name="type" size={13} color={colors.mutedForeground} />
                <Text style={{ color: colors.mutedForeground, fontSize: 12 }}>Subtitr</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.speedBtn, { borderColor: colors.border }]} testID="button-offline-download">
                <Feather name="download" size={13} color={colors.mutedForeground} />
                <Text style={{ color: colors.mutedForeground, fontSize: 12 }}>Offline</Text>
              </TouchableOpacity>
            </View>

            {/* Chapters */}
            {video?.chapters && video.chapters.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Bo'limlar</Text>
                <GlassCard>
                  {video.chapters.map((ch, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={[styles.chapterRow, { borderBottomColor: colors.border, borderBottomWidth: idx < video.chapters!.length - 1 ? 1 : 0 }]}
                      testID={`chapter-${idx}`}
                    >
                      <View style={[styles.chapterNum, { backgroundColor: colors.primary + '22' }]}>
                        <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '700' }}>{idx + 1}</Text>
                      </View>
                      <Text style={[styles.chapterTitle, { color: colors.foreground }]}>{ch.title}</Text>
                      <Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{ch.timestamp}</Text>
                    </TouchableOpacity>
                  ))}
                </GlassCard>
              </>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { },
  player: { height: 200, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold', paddingHorizontal: 16, marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginBottom: 16 },
  subjectTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  controlsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 16, marginBottom: 20 },
  speedBtn: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, paddingHorizontal: 16, fontFamily: 'SpaceGrotesk_700Bold' },
  chapterRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  chapterNum: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  chapterTitle: { flex: 1, fontSize: 14 },
});
