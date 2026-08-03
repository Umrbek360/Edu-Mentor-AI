import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useLogin } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import { useAuth } from '@/contexts/AuthContext';
import CosmicBackground from '@/components/CosmicBackground';

export default function LoginScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signIn } = useAuth();
  const loginMutation = useLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  const handleLogin = async (preEmail?: string, prePassword?: string) => {
    const e = preEmail ?? email;
    const p = prePassword ?? password;
    if (!e || !p) { setError('Email va parolni kiriting'); return; }
    setError('');
    loginMutation.mutate(
      { data: { email: e, password: p } },
      {
        onSuccess: async (res) => {
          await signIn(res.user as any, res.token);
          router.replace('/(tabs)');
        },
        onError: () => setError('Kirish muvaffaqiyatsiz. Qaytadan urinib ko\'ring.'),
      }
    );
  };

  const handleDemo = () => handleLogin('demo@edumentor.uz', 'demo123');

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0C1A' }}>
      <CosmicBackground />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: bottomPad + 20 }]}>
          {/* Logo */}
          <View style={styles.logoArea}>
            <View style={[styles.logoCircle, { backgroundColor: '#6B46C1' }]}>
              <Feather name="cpu" size={28} color="#fff" />
            </View>
            <Text style={styles.logoText}>EduMentor AI</Text>
            <Text style={styles.tagline}>Har bir o'quvchi uchun shaxsiy AI o'qituvchi</Text>
          </View>

          {/* Form */}
          <View style={[styles.formCard, { backgroundColor: 'rgba(26,21,53,0.9)', borderColor: '#2E2259' }]}>
            <Text style={styles.formTitle}>Kirish</Text>

            {error ? <Text style={[styles.errorText, { color: '#EF4444' }]}>{error}</Text> : null}

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Email</Text>
              <View style={[styles.inputRow, { backgroundColor: '#282250', borderColor: '#2E2259' }]}>
                <Feather name="mail" size={16} color="#9BA8BB" />
                <TextInput
                  style={styles.input}
                  placeholder="email@example.com"
                  placeholderTextColor="#9BA8BB"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  testID="input-email"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Parol</Text>
              <View style={[styles.inputRow, { backgroundColor: '#282250', borderColor: '#2E2259' }]}>
                <Feather name="lock" size={16} color="#9BA8BB" />
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#9BA8BB"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPass}
                  testID="input-password"
                />
                <TouchableOpacity onPress={() => setShowPass((v) => !v)} testID="button-toggle-password">
                  <Feather name={showPass ? 'eye-off' : 'eye'} size={16} color="#9BA8BB" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => handleLogin()}
              disabled={loginMutation.isPending}
              style={{ borderRadius: 12, overflow: 'hidden', marginTop: 8 }}
              testID="button-login"
            >
              <LinearGradient colors={['#6B46C1', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.loginBtn}>
                {loginMutation.isPending
                  ? <Text style={styles.loginBtnText}>Kutilmoqda...</Text>
                  : <Text style={styles.loginBtnText}>Kirish</Text>}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleDemo} style={[styles.demoBtn, { borderColor: '#2E2259' }]} testID="button-demo">
              <Text style={{ color: '#9BA8BB', fontSize: 14 }}>Demo kirish</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => router.push('/register')} style={styles.registerLink} testID="link-register">
            <Text style={{ color: '#9BA8BB', fontSize: 14 }}>
              Hisobingiz yo'qmi? <Text style={{ color: '#7C5BE0', fontWeight: '700' }}>Ro'yxatdan o'ting</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24 },
  logoArea: { alignItems: 'center', marginBottom: 32 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  logoText: { color: '#F8FAFC', fontSize: 24, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold', marginBottom: 6 },
  tagline: { color: '#9BA8BB', fontSize: 13, textAlign: 'center' },
  formCard: { borderRadius: 20, borderWidth: 1, padding: 20, marginBottom: 16 },
  formTitle: { color: '#F8FAFC', fontSize: 20, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold', marginBottom: 16 },
  errorText: { fontSize: 13, marginBottom: 12 },
  field: { marginBottom: 14 },
  fieldLabel: { color: '#9BA8BB', fontSize: 12, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  input: { color: '#F8FAFC', fontSize: 14, flex: 1 },
  loginBtn: { paddingVertical: 14, alignItems: 'center' },
  loginBtnText: { color: '#fff', fontSize: 15, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold' },
  demoBtn: { borderWidth: 1, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  registerLink: { alignItems: 'center' },
});
