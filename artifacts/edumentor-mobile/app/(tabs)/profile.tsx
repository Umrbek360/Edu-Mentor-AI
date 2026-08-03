import React from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useGetMe } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import { useAuth } from '@/contexts/AuthContext';
import CosmicBackground from '@/components/CosmicBackground';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signOut } = useAuth();
  const { data: user } = useGetMe();

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  const handleLogout = () => {
    Alert.alert('Chiqish', 'Hisobdan chiqishni xohlaysizmi?', [
      { text: 'Bekor qilish', style: 'cancel' },
      { text: 'Chiqish', style: 'destructive', onPress: async () => { await signOut(); router.replace('/login'); } },
    ]);
  };

  const menuItems: { label: string; icon: keyof typeof Feather.glyphMap; route?: string; action?: () => void }[] = [
    { label: 'Video darslar', icon: 'play-circle', route: '/video/index' },
    { label: 'Mening rejam', icon: 'calendar', route: '/scheduler' },
    { label: 'Yutuqlar', icon: 'award', route: '/gamification' },
    { label: 'Ota-ona paneli', icon: 'users', route: '/parent' },
    { label: 'Maxfiylik', icon: 'shield', route: '/coming-soon/Maxfiylik' },
    { label: 'Yordam', icon: 'help-circle', route: '/coming-soon/Yordam' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]} showsVerticalScrollIndicator={false}>
        {/* User card */}
        <GlassCard style={styles.userCard}>
          <View style={[styles.avatarCircle, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{(user?.name ?? 'U').charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={[styles.userName, { color: colors.foreground }]}>{user?.name ?? 'Foydalanuvchi'}</Text>
          <View style={[styles.levelBadge, { backgroundColor: colors.gold + '22' }]}>
            <Feather name="star" size={12} color={colors.gold} />
            <Text style={[styles.levelText, { color: colors.gold }]}>Level {user?.level ?? 1}</Text>
          </View>
          <View style={styles.xpRow}>
            <Text style={[styles.xpText, { color: colors.mutedForeground }]}>
              {user?.xp ?? 0} / {((user?.level ?? 1) * 500 + 500)} XP
            </Text>
          </View>
          <ProgressBar
            progress={((user?.xp ?? 0) % 500) / 5}
            color={colors.primary}
            height={6}
            style={{ marginTop: 8 }}
          />
        </GlassCard>

        {/* Menu */}
        <GlassCard style={styles.menuCard}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => item.route ? router.push(item.route as any) : item.action?.()}
              style={[styles.menuRow, { borderBottomColor: colors.border, borderBottomWidth: idx < menuItems.length - 1 ? 1 : 0 }]}
              testID={`button-menu-${item.label}`}
            >
              <View style={[styles.menuIcon, { backgroundColor: colors.primary + '20' }]}>
                <Feather name={item.icon} size={16} color={colors.primary} />
              </View>
              <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          ))}
        </GlassCard>

        {/* Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          style={[styles.logoutBtn, { borderColor: colors.destructive, borderRadius: colors.radius }]}
          testID="button-logout"
        >
          <Feather name="log-out" size={16} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Chiqish</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16 },
  userCard: { alignItems: 'center', marginBottom: 16 },
  avatarCircle: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: '700' },
  userName: { fontSize: 20, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold', marginBottom: 8 },
  levelBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginBottom: 8 },
  levelText: { fontSize: 12, fontWeight: '700' },
  xpRow: { alignItems: 'center' },
  xpText: { fontSize: 12 },
  menuCard: { marginBottom: 16, padding: 0, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  menuIcon: { width: 34, height: 34, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 14 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 14, borderWidth: 1 },
  logoutText: { fontSize: 14, fontWeight: '600' },
});
