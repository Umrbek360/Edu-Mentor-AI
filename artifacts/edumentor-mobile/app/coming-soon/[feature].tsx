import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';

const FEATURE_INFO: Record<string, { icon: keyof typeof Feather.glyphMap; desc: string }> = {
  'Virtual lab': { icon: 'cpu', desc: 'Virtual laboratoriyada tajribalar o\'tkazing' },
  'AR Field Trips': { icon: 'map', desc: 'Kengaytirilgan reallik bilan sayohat qiling' },
  'Exam Simulator': { icon: 'file-text', desc: 'Haqiqiy imtihon sharoitida mashq qiling' },
  'AI Flashcards': { icon: 'layers', desc: 'AI yaratgan kartochkalar bilan o\'rganing' },
  'AI Mind Map': { icon: 'share-2', desc: 'Mavzularni vizual xaritalarda tushunib oling' },
  'Study Groups': { icon: 'users', desc: 'Do\'stlar bilan birga o\'rganish guruhlariga qo\'shiling' },
  'Blockchain sertifikat': { icon: 'shield', desc: 'Rasmiy, tekshiriladigan sertifikatlar oling' },
  'Holographic teacher': { icon: 'video', desc: 'Golografik o\'qituvchi bilan interaktiv dars' },
  'Metaverse kampus': { icon: 'globe', desc: 'Virtual kampusda o\'qiш va muloqot' },
  'Daily Quests': { icon: 'zap', desc: 'Har kuni yangi topshiriqlar va mukofotlar' },
  'Homework Battle': { icon: 'zap', desc: 'Do\'stlar bilan vazifa musobaqasiga kiring' },
  default: { icon: 'clock', desc: 'Bu funksiya tez kunda ishga tushiriladi' },
};

export default function ComingSoonScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { feature } = useLocalSearchParams<{ feature: string }>();
  const decoded = feature ? decodeURIComponent(feature) : 'Funksiya';

  const info = FEATURE_INFO[decoded] ?? FEATURE_INFO.default;
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0C1A' }}>
      <CosmicBackground />
      <View style={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]}>
        {/* Icon */}
        <View style={[styles.iconCircle, { borderColor: '#6B46C1' + '66', backgroundColor: '#6B46C1' + '15' }]}>
          <Feather name={info.icon} size={52} color="#7C5BE0" />
        </View>

        {/* Badge */}
        <View style={[styles.badge, { backgroundColor: '#FBBF24' + '22', borderColor: '#FBBF24' + '44' }]}>
          <Feather name="clock" size={12} color="#FBBF24" />
          <Text style={[styles.badgeText, { color: '#FBBF24' }]}>Tez kunda</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{decoded}</Text>
        <Text style={styles.desc}>{info.desc}</Text>

        {/* Subscribe button */}
        <TouchableOpacity style={styles.subscribeBtn} testID="button-notify-me">
          <LinearGradient colors={['#6B46C1', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.subscribeBtnGradient}>
            <Feather name="bell" size={16} color="#fff" />
            <Text style={styles.subscribeBtnText}>Menga xabar ber</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Back */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} testID="button-go-back">
          <Text style={{ color: '#9BA8BB', fontSize: 14 }}>Orqaga qaytish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  iconCircle: { width: 128, height: 128, borderRadius: 64, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginBottom: 24 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, marginBottom: 20 },
  badgeText: { fontSize: 13, fontWeight: '700' },
  title: { color: '#F8FAFC', fontSize: 26, fontWeight: '700', textAlign: 'center', marginBottom: 12, fontFamily: 'SpaceGrotesk_700Bold' },
  desc: { color: '#9BA8BB', fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  subscribeBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: 16, alignSelf: 'stretch' },
  subscribeBtnGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14 },
  subscribeBtnText: { color: '#fff', fontSize: 15, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  backBtn: { paddingVertical: 8 },
});
