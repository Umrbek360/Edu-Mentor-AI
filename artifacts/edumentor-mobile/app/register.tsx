import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useRegister } from '@workspace/api-client-react';
import { useAuth } from '@/contexts/AuthContext';
import CosmicBackground from '@/components/CosmicBackground';

const SUBJECTS = ['Matematika', 'Fizika', 'Ingliz tili', 'Kimyo', 'Biologiya', 'Tarix'];

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signIn } = useAuth();
  const registerMutation = useRegister();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [grade, setGrade] = useState('10');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [error, setError] = useState('');

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  const toggleSubject = (s: string) => {
    setSelectedSubjects((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const handleRegister = () => {
    if (!name || !email || !password) { setError('Barcha maydonlarni to\'ldiring'); return; }
    setError('');
    registerMutation.mutate(
      { data: { name, email, password, grade: Number(grade), subjects: selectedSubjects } },
      {
        onSuccess: async (res) => {
          await signIn(res.user as any, res.token);
          router.replace('/(tabs)');
        },
        onError: () => setError('Ro\'yxatdan o\'tish muvaffaqiyatsiz.'),
      }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0C1A' }}>
      <CosmicBackground />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: bottomPad + 20 }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.back} testID="button-back">
            <Feather name="arrow-left" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          <Text style={styles.title}>Ro'yxatdan o'tish</Text>

          <View style={[styles.card, { backgroundColor: 'rgba(26,21,53,0.9)', borderColor: '#2E2259' }]}>
            {error ? <Text style={{ color: '#EF4444', marginBottom: 12, fontSize: 13 }}>{error}</Text> : null}

            {[
              { label: 'Ismingiz', value: name, set: setName, placeholder: 'Umbrek', icon: 'user' as const, testID: 'input-name' },
              { label: 'Email', value: email, set: setEmail, placeholder: 'email@example.com', icon: 'mail' as const, testID: 'input-email', keyboard: 'email-address' as const },
              { label: 'Parol', value: password, set: setPassword, placeholder: '••••••••', icon: 'lock' as const, testID: 'input-password', secure: true },
              { label: 'Sinf', value: grade, set: setGrade, placeholder: '10', icon: 'book' as const, testID: 'input-grade', keyboard: 'numeric' as const },
            ].map((f) => (
              <View key={f.label} style={{ marginBottom: 14 }}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <View style={[styles.inputRow, { backgroundColor: '#282250', borderColor: '#2E2259' }]}>
                  <Feather name={f.icon} size={16} color="#9BA8BB" />
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder={f.placeholder}
                    placeholderTextColor="#9BA8BB"
                    value={f.value}
                    onChangeText={f.set}
                    secureTextEntry={f.secure}
                    keyboardType={f.keyboard}
                    autoCapitalize="none"
                    testID={f.testID}
                  />
                </View>
              </View>
            ))}

            <Text style={styles.fieldLabel}>Qiziqli fanlar</Text>
            <View style={styles.subjectsRow}>
              {SUBJECTS.map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => toggleSubject(s)}
                  style={[styles.chip, { backgroundColor: selectedSubjects.includes(s) ? '#6B46C1' : '#282250', borderColor: selectedSubjects.includes(s) ? '#6B46C1' : '#2E2259' }]}
                  testID={`chip-subject-${s}`}
                >
                  <Text style={{ color: selectedSubjects.includes(s) ? '#fff' : '#9BA8BB', fontSize: 12 }}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={registerMutation.isPending}
              style={{ borderRadius: 12, overflow: 'hidden', marginTop: 16 }}
              testID="button-register"
            >
              <LinearGradient colors={['#6B46C1', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.registerBtn}>
                <Text style={styles.registerBtnText}>{registerMutation.isPending ? 'Kutilmoqda...' : 'Ro\'yxatdan o\'tish'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => router.back()} style={styles.loginLink} testID="link-login">
            <Text style={{ color: '#9BA8BB', fontSize: 14 }}>
              Hisobingiz bormi? <Text style={{ color: '#7C5BE0', fontWeight: '700' }}>Kirish</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24 },
  back: { marginBottom: 16 },
  title: { color: '#F8FAFC', fontSize: 24, fontWeight: '700', fontFamily: 'SpaceGrotesk_700Bold', marginBottom: 20 },
  card: { borderRadius: 20, borderWidth: 1, padding: 20, marginBottom: 16 },
  fieldLabel: { color: '#9BA8BB', fontSize: 12, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  input: { color: '#F8FAFC', fontSize: 14 },
  subjectsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  registerBtn: { paddingVertical: 14, alignItems: 'center' },
  registerBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  loginLink: { alignItems: 'center' },
});
