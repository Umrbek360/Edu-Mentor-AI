import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * width,
  y: Math.random() * height,
  size: Math.random() * 2 + 0.5,
  opacity: Math.random() * 0.6 + 0.2,
  delay: Math.random() * 3000,
}));

function Star({ star }: { star: typeof STARS[0] }) {
  const anim = useRef(new Animated.Value(star.opacity)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: star.opacity * 0.2,
          duration: 2000 + Math.random() * 2000,
          delay: star.delay,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: star.opacity,
          duration: 2000 + Math.random() * 2000,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim, star.delay, star.opacity]);

  return (
    <Animated.View
      style={[
        styles.star,
        {
          left: star.x,
          top: star.y,
          width: star.size,
          height: star.size,
          borderRadius: star.size / 2,
          opacity: anim,
        },
      ]}
    />
  );
}

export default function CosmicBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={['#0D0C1A', '#1A1535', '#0D0C1A']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {STARS.map((star) => (
        <Star key={star.id} star={star} />
      ))}
      {/* Nebula glow */}
      <View style={styles.nebulaLeft} />
      <View style={styles.nebulaRight} />
    </View>
  );
}

const styles = StyleSheet.create({
  star: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
  nebulaLeft: {
    position: 'absolute',
    left: -60,
    top: height * 0.15,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(107, 70, 193, 0.08)',
  },
  nebulaRight: {
    position: 'absolute',
    right: -40,
    top: height * 0.5,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(59, 130, 246, 0.06)',
  },
});
