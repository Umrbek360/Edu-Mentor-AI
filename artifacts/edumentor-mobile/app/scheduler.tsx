import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { getGetScheduleQueryKey, useAddScheduleItem, useGetSchedule } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import SkeletonLoader from '@/components/SkeletonLoader';

const DAYS = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'];

export default function SchedulerScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const [selectedDay, setSelectedDay] = useState('Dushanba');

  const { data: schedule, isLoading } = useGetSchedule();
  const addItem = useAddScheduleItem();

  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  const dayItems = (schedule ?? []).filter((s) => s.day === selectedDay);

  const handleAcceptAi = () => {
    addItem.mutate(
      { data: { day: 'Seshanba', time: '17:00', subject: 'Kimyo', duration_min: 30, color: '#A855F7' } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetScheduleQueryKey() }) }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 20 }]}>
        {/* Day selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
          {DAYS.map((day) => (
            <TouchableOpacity
              key={day}
              onPress={() => setSelectedDay(day)}
              style={[
                styles.dayPill,
                { backgroundColor: selectedDay === day ? colors.primary : colors.card, borderColor: selectedDay === day ? colors.primary : colors.border },
              ]}
              testID={`button-day-${day}`}
            >
              <Text style={{ color: selectedDay === day ? '#fff' : colors.mutedForeground, fontSize: 12, fontWeight: '600' }}>
                {day.slice(0, 3)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* AI recommendation */}
        <GlassCard style={styles.aiCard}>
          <View style={styles.aiRow}>
            <View style={[styles.aiIcon, { backgroundColor: colors.primary + '22' }]}>
              <Feather name="cpu" size={16} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.aiTitle, { color: colors.foreground }]}>AI Tavsiya</Text>
              <Text style={[styles.aiDesc, { color: colors.mutedForeground }]}>
                Zaif tomoningiz Kimyo, ertaga 17:00 ga qo'shaymi?
              </Text>
            </View>
          </View>
          <View style={styles.aiActions}>
            <TouchableOpacity
              onPress={handleAcceptAi}
              style={[styles.aiBtn, styles.aiAccept, { backgroundColor: colors.success }]}
              testID="button-accept-schedule"
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>Qabul</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.aiBtn, { borderColor: colors.border, borderWidth: 1 }]} testID="button-reject-schedule">
              <Text style={{ color: colors.mutedForeground, fontSize: 12 }}>Yo'q</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Schedule for selected day */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{selectedDay}</Text>
        {isLoading ? (
          <View style={{ gap: 10 }}>
            {[1, 2].map((i) => <SkeletonLoader key={i} height={70} borderRadius={12} />)}
          </View>
        ) : dayItems.length === 0 ? (
          <GlassCard>
            <View style={styles.empty}>
              <Feather name="calendar" size={32} color={colors.mutedForeground} />
              <Text style={{ color: colors.mutedForeground, marginTop: 8 }}>Bu kun uchun reja yo'q</Text>
            </View>
          </GlassCard>
        ) : (
          dayItems.map((item) => (
            <GlassCard key={item.id} style={[styles.scheduleItem, { borderLeftColor: item.color ?? colors.primary } as any]}>
              <View style={styles.scheduleRow}>
                <View>
                  <Text style={[styles.scheduleTime, { color: colors.primary }]}>{item.time}</Text>
                  <Text style={[styles.scheduleSubject, { color: colors.foreground }]}>{item.subject}</Text>
                  <Text style={[styles.scheduleDuration, { color: colors.mutedForeground }]}>{item.duration_min} daqiqa</Text>
                </View>
                {item.is_ai_suggested && (
                  <View style={[styles.aiTag, { backgroundColor: colors.primary + '22' }]}>
                    <Feather name="cpu" size={10} color={colors.primary} />
                    <Text style={{ color: colors.primary, fontSize: 10 }}>AI</Text>
                  </View>
                )}
              </View>
            </GlassCard>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  dayScroll: { marginBottom: 16 },
  dayPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8, marginTop: 4 },
  aiCard: { marginBottom: 20 },
  aiRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  aiIcon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  aiTitle: { fontSize: 14, fontWeight: '700' },
  aiDesc: { fontSize: 13 },
  aiActions: { flexDirection: 'row', gap: 8 },
  aiBtn: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  aiAccept: {},
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  scheduleItem: { marginBottom: 10, borderLeftWidth: 3 },
  scheduleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scheduleTime: { fontSize: 18, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  scheduleSubject: { fontSize: 14, fontWeight: '600' },
  scheduleDuration: { fontSize: 12, marginTop: 2 },
  aiTag: { flexDirection: 'row', gap: 3, alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  empty: { alignItems: 'center', paddingVertical: 20 },
});
