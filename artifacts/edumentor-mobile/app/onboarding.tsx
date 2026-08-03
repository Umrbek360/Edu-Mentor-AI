import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    icon: 'cpu' as const,
    title: 'Har bir o\'quvchi uchun\nshaxsiy AI o\'qituvchi',
    desc: 'Sun\'iy intellekt sizning o\'rganish uslubingizga mos ravishda qo\'llanma tayyorlaydi.',
  },
  {
    id: '2',
    icon: 'bar-chart-2' as const,
    title: 'Natijalarni\nreal vaqtda kuzating',
    desc: 'Fanlar bo\'yicha progress, streak va yutuqlaringizni har kuni kuzatib boring.',
  },
  {
    id: '3',
    icon: 'star' as const,
    title: 'O\'rganishni\no\'yinga aylantiring',
    desc: 'XP yig\'ing, darajaga chiqing va liderlar jadvalidagi o\'rningizni mustahkamlang.',
  },
];

export default function OnboardingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
      setCurrentIndex((prev) => prev + 1);
    } else {
      router.push('/login');
    }
  };

  const handleSkip = () => router.push('/login');

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0C1A' }}>
      <CosmicBackground />
      {/* Logo */}
      <View style={[styles.logoRow, { paddingTop: topPad + 12 }]}>
        <View style={[styles.logoIcon, { backgroundColor: '#6B46C1' }]}>
          <Feather name="cpu" size={20} color="#fff" />
        </View>
        <Text style={styles.logoText}>EduMentor AI</Text>
        <TouchableOpacity onPress={handleSkip} testID="button-skip">
          <Text style={styles.skipText}>O'tkazib yuborish</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.iconCircle, { backgroundColor: '#6B46C1' + '22', borderColor: '#6B46C1' + '44' }]}>
              <Feather name={item.icon} size={48} color="#6B46C1" />
            </View>
            <Text style={styles.slideTitle}>{item.title}</Text>
            <Text style={styles.slideDesc}>{item.desc}</Text>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: i === currentIndex ? '#7C5BE0' : 'rgba(255,255,255,0.3)', width: i === currentIndex ? 24 : 8 },
            ]}
          />
        ))}
      </View>

      {/* CTA */}
      <View style={[styles.cta, { paddingBottom: bottomPad + 20 }]}>
        <TouchableOpacity onPress={handleNext} style={styles.nextBtn} testID="button-next">
          <LinearGradient colors={['#6B46C1', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextGradient}>
            <Text style={styles.nextText}>
              {currentIndex === SLIDES.length - 1 ? 'Boshlash' : 'Keyingi'}
            </Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  logoIcon: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  logoText: { flex: 1, color: '#F8FAFC', fontSize: 16, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  skipText: { color: '#9BA8BB', fontSize: 14 },
  slide: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, paddingVertical: 20 },
  iconCircle: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginBottom: 32 },
  slideTitle: { color: '#F8FAFC', fontSize: 26, fontWeight: '700', textAlign: 'center', lineHeight: 34, marginBottom: 16, fontFamily: 'SpaceGrotesk_700Bold' },
  slideDesc: { color: '#9BA8BB', fontSize: 15, textAlign: 'center', lineHeight: 22 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 24 },
  dot: { height: 8, borderRadius: 4 },
  cta: { paddingHorizontal: 24 },
  nextBtn: { borderRadius: 14, overflow: 'hidden' },
  nextGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
});
