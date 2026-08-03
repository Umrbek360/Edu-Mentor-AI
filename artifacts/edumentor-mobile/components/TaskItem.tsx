import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';

interface TaskItemProps {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
  onComplete: (id: string) => void;
}

export default function TaskItem({ id, title, xp, completed, onComplete }: TaskItemProps) {
  const colors = useColors();

  const handlePress = () => {
    if (!completed) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onComplete(id);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[styles.row, { borderBottomColor: colors.border }]}
      testID={`task-item-${id}`}
    >
      <TouchableOpacity
        onPress={handlePress}
        style={[styles.checkbox, { borderColor: completed ? colors.primary : colors.border, backgroundColor: completed ? colors.primary : 'transparent' }]}
        testID={`task-checkbox-${id}`}
      >
        {completed && <Feather name="check" size={12} color="#fff" />}
      </TouchableOpacity>
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.foreground, textDecorationLine: completed ? 'line-through' : 'none', opacity: completed ? 0.5 : 1 }]}>
          {title}
        </Text>
      </View>
      <View style={[styles.xpBadge, { backgroundColor: colors.gold + '22' }]}>
        <Feather name="star" size={10} color={colors.gold} />
        <Text style={[styles.xpText, { color: colors.gold }]}>{xp} XP</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 14 },
  xpBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  xpText: { fontSize: 11, fontWeight: '700' },
});
