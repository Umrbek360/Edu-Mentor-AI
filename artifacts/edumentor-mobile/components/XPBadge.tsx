import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';

interface XPBadgeProps {
  xp: number;
  streak: number;
}

export default function XPBadge({ xp, streak }: XPBadgeProps) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      <View style={[styles.pill, { backgroundColor: colors.primary + '22', borderColor: colors.primary + '44' }]}>
        <Feather name="star" size={13} color={colors.gold} />
        <Text style={[styles.text, { color: colors.gold }]}>{xp.toLocaleString()} XP</Text>
      </View>
      <View style={[styles.pill, { backgroundColor: '#EF4444' + '22', borderColor: '#EF4444' + '44' }]}>
        <Feather name="zap" size={13} color="#EF4444" />
        <Text style={[styles.text, { color: '#EF4444' }]}>{streak} kun</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1,
  },
  text: { fontSize: 13, fontWeight: '700' },
});
