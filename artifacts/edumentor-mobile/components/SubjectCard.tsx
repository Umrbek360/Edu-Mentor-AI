import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import ProgressBar from './ProgressBar';

interface SubjectCardProps {
  name: string;
  color: string;
  progress: number;
  onPress?: () => void;
}

const SUBJECT_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  Matematika: 'triangle',
  Fizika: 'zap',
  'Ingliz tili': 'globe',
  Kimyo: 'droplet',
  Biologiya: 'feather',
  Tarix: 'book',
};

export default function SubjectCard({ name, color, progress, onPress }: SubjectCardProps) {
  const colors = useColors();
  const icon = SUBJECT_ICONS[name] ?? 'book-open';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}
      testID={`subject-card-${name}`}
    >
      <View style={[styles.iconBg, { backgroundColor: color + '22' }]}>
        <Feather name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>{name}</Text>
      <ProgressBar progress={progress} color={color} height={4} style={styles.bar} />
      <Text style={[styles.pct, { color: color }]}>{progress}%</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
    borderWidth: 1,
    padding: 12,
    margin: 4,
    shadowColor: '#6B46C1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconBg: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  name: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  bar: { marginBottom: 4 },
  pct: { fontSize: 12, fontWeight: '700' },
});
