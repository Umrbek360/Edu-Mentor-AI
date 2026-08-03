import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { useColors } from '@/hooks/useColors';

interface ProgressBarProps {
  progress: number; // 0-100
  color?: string;
  height?: number;
  style?: ViewStyle;
}

export default function ProgressBar({ progress, color, height = 6, style }: ProgressBarProps) {
  const colors = useColors();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: progress / 100,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [anim, progress]);

  const barColor = color ?? colors.primary;

  return (
    <View style={[styles.track, { height, backgroundColor: colors.muted, borderRadius: height }, style]}>
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            borderRadius: height,
            backgroundColor: barColor,
            width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', overflow: 'hidden' },
  fill: {},
});
