import React, { useRef, useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useGetChatHistory, useSendChat } from '@workspace/api-client-react';
import { useColors } from '@/hooks/useColors';
import CosmicBackground from '@/components/CosmicBackground';
import SkeletonLoader from '@/components/SkeletonLoader';

const QUICK_PROMPTS = ['Tushuntirib ber', 'Masala yech', 'Test tuz', 'Taqdim et'];

interface Message { id: string; role: 'user' | 'assistant'; content: string; created_at: string; }

export default function ChatScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState('');
  const [optimisticMsgs, setOptimisticMsgs] = useState<Message[]>([]);
  const listRef = useRef<FlatList>(null);

  const { data: history, isLoading } = useGetChatHistory();
  const sendChat = useSendChat();

  const allMessages: Message[] = [...(history ?? []), ...optimisticMsgs];

  const handleSend = (text?: string) => {
    const msg = text ?? input.trim();
    if (!msg) return;
    setInput('');
    const userMsg: Message = { id: 'opt-' + Date.now(), role: 'user', content: msg, created_at: new Date().toISOString() };
    setOptimisticMsgs((prev) => [...prev, userMsg]);

    sendChat.mutate({ data: { message: msg } }, {
      onSuccess: (aiMsg) => {
        setOptimisticMsgs((prev) => [...prev, aiMsg as unknown as Message]);
      },
    });
  };

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CosmicBackground />
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad, borderBottomColor: colors.border, backgroundColor: colors.card + 'CC' }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Feather name="cpu" size={16} color="#fff" />
          </View>
          <View>
            <Text style={[styles.headerName, { color: colors.foreground }]}>AI O'qituvchi</Text>
            <View style={styles.onlineRow}>
              <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
              <Text style={[styles.onlineText, { color: colors.success }]}>Online</Text>
            </View>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" keyboardVerticalOffset={0}>
        {isLoading ? (
          <View style={{ padding: 16, gap: 12 }}>
            {[1, 2, 3].map((i) => <SkeletonLoader key={i} height={60} borderRadius={12} />)}
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={[...allMessages].reverse()}
            keyExtractor={(item) => item.id}
            inverted
            renderItem={({ item }) => (
              <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.aiBubble]}>
                <Text style={[styles.bubbleText, { color: item.role === 'user' ? '#fff' : colors.foreground }]}>
                  {item.content}
                </Text>
              </View>
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              sendChat.isPending ? (
                <View style={[styles.bubble, styles.aiBubble, { backgroundColor: colors.card }]}>
                  <View style={styles.typingDots}>
                    {[0, 1, 2].map((i) => <View key={i} style={[styles.dot, { backgroundColor: colors.mutedForeground }]} />)}
                  </View>
                </View>
              ) : null
            }
          />
        )}

        {/* Quick prompts */}
        <View style={styles.quickRow}>
          {QUICK_PROMPTS.map((p) => (
            <TouchableOpacity key={p} onPress={() => handleSend(p)} style={[styles.quickChip, { borderColor: colors.primary, backgroundColor: colors.primary + '15' }]} testID={`button-quick-${p}`}>
              <Text style={{ color: colors.primary, fontSize: 12 }}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Input */}
        <View style={[styles.inputRow, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 8) }]}>
          <TextInput
            style={[styles.input, { backgroundColor: colors.muted, color: colors.foreground, borderRadius: colors.radius }]}
            placeholder="Savol yozing…"
            placeholderTextColor={colors.mutedForeground}
            value={input}
            onChangeText={setInput}
            multiline
            testID="input-chat-message"
          />
          <TouchableOpacity
            onPress={() => handleSend()}
            disabled={!input.trim() || sendChat.isPending}
            style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.primary : colors.muted }]}
            testID="button-send-message"
          >
            <Feather name="send" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  headerName: { fontSize: 15, fontWeight: '700' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  onlineDot: { width: 6, height: 6, borderRadius: 3 },
  onlineText: { fontSize: 11 },
  list: { paddingHorizontal: 16, paddingVertical: 12, flexGrow: 1 },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 8 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#6B46C1', borderBottomRightRadius: 4 },
  aiBubble: { alignSelf: 'flex-start', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  typingDots: { flexDirection: 'row', gap: 4, padding: 4 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  quickRow: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8, gap: 6, flexWrap: 'wrap' },
  quickChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingHorizontal: 12, paddingTop: 8, borderTopWidth: 1 },
  input: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, maxHeight: 100 },
  sendBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
