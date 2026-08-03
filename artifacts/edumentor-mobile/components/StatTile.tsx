import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import GlassCard from './GlassCard';

interface StatTileProps {
  label: string;
  value: number | string;
  color?: string;
}

export default function StatTile({ label, value, color }: StatTileProps) {
  const colors = useColors();
  return (
    <GlassCard style={styles.tile} padding={12}>
      <Text style={[styles.value, { color: color ?? colors.primary }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', flex: 1 },
  value: { fontSize: 24, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  label: { fontSize: 12, marginTop: 2, textAlign: 'center' },
});
