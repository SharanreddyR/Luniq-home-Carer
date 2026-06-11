import { useState, useRef, useCallback, useEffect } from 'react';
import { View, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, LoadingState } from '@/components/ui';
import { AI_COLORS } from '@/constants/aiAssistant';
import { useAIAssistantConfig, useSendAIMessage } from '@/hooks/useAIAssistant';
import type { ChatMessage, SuggestedPrompt } from '@/types/aiAssistant';
import { ChatBubble } from './ChatBubble';
import { TypingIndicator } from './TypingIndicator';
import { SuggestedPrompts } from './SuggestedPrompts';
import { ChatInputBar } from './ChatInputBar';
import { ReportUploadSheet } from './ReportUploadSheet';

function BackIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke="#FFFFFF"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function AIAvatar() {
  return (
    <View
      className="h-9 w-9 items-center justify-center rounded-full"
      style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
    >
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Circle cx={12} cy={12} r={9} stroke="#FFFFFF" strokeWidth={1.5} />
        <Path
          d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
          stroke="#FFFFFF"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

const VOICE_MOCK_TRANSCRIPT =
  "I've been having mild chest discomfort after walking. Should I be worried?";

function createMessage(
  role: ChatMessage['role'],
  content: string,
  category?: ChatMessage['category'],
): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    content,
    timestamp: new Date().toISOString(),
    category,
  };
}

export function AIAssistantScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const { data: config, isLoading } = useAIAssistantConfig();
  const sendMessage = useSendAIMessage();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [uploadVisible, setUploadVisible] = useState(false);
  const [pendingAttachment, setPendingAttachment] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (config && !initialized) {
      setMessages([createMessage('assistant', config.greeting)]);
      setInitialized(true);
    }
  }, [config, initialized]);

  const scrollToEnd = useCallback(() => {
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  }, []);

  const handleSend = useCallback(
    async (text: string, category?: SuggestedPrompt['category'], hasAttachment?: boolean) => {
      const trimmed = text.trim();
      if (!trimmed || sendMessage.isPending) return;

      const userMsg = createMessage('user', trimmed);
      setMessages((prev) => [...prev, userMsg]);
      setInputText('');
      setPendingAttachment(false);
      scrollToEnd();

      try {
        const history = messages.slice(-6).map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }));

        const response = await sendMessage.mutateAsync({
          message: trimmed,
          category,
          hasAttachment: hasAttachment ?? pendingAttachment,
          history,
        });

        const aiMsg = createMessage('assistant', response.content, response.category);
        setMessages((prev) => [...prev, aiMsg]);
        scrollToEnd();
      } catch {
        const errorMsg = createMessage(
          'assistant',
          "I'm sorry, I couldn't process that request. Please try again.",
        );
        setMessages((prev) => [...prev, errorMsg]);
        scrollToEnd();
      }
    },
    [sendMessage, pendingAttachment, scrollToEnd, messages],
  );

  const handlePromptSelect = (prompt: SuggestedPrompt) => {
    handleSend(prompt.prompt, prompt.category);
  };

  const handleVoicePress = () => {
    if (isListening) {
      setIsListening(false);
      setInputText(VOICE_MOCK_TRANSCRIPT);
      return;
    }

    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputText(VOICE_MOCK_TRANSCRIPT);
    }, 2500);
  };

  const handleUploadSelect = (optionId: string) => {
    setPendingAttachment(true);
    const uploadMessages: Record<string, string> = {
      camera: 'Please explain the lab report I just scanned.',
      gallery: 'Can you analyze this report photo I selected?',
      vault: 'Explain my latest CBC report from my health records.',
      pdf: 'I uploaded a PDF lab report. Can you summarize the key findings?',
    };
    setInputText(uploadMessages[optionId] ?? 'Please explain my uploaded health report.');
  };

  if (isLoading || !config) {
    return (
      <View className="flex-1" style={{ backgroundColor: AI_COLORS.background }}>
        <LoadingState message="Starting Luniq AI..." fullScreen />
      </View>
    );
  }

  const showPrompts = messages.length <= 1 && !sendMessage.isPending;

  return (
    <View className="flex-1" style={{ backgroundColor: AI_COLORS.background }}>
      {/* Header */}
      <LinearGradient
        colors={[...AI_COLORS.headerGradient]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingTop: insets.top + 8, paddingBottom: 16, paddingHorizontal: 16 }}
      >
        <View className="flex-row items-center">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          >
            <BackIcon />
          </Pressable>
          <AIAvatar />
          <View className="ml-3 flex-1">
            <Text variant="h4" style={{ color: '#FFFFFF' }}>
              {config.assistantName}
            </Text>
            <View className="flex-row items-center">
              <View
                className="mr-1.5 h-2 w-2 rounded-full"
                style={{ backgroundColor: AI_COLORS.accent }}
              />
              <Text variant="caption" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Online · Health Assistant
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Disclaimer */}
      <View
        className="mx-4 mt-3 rounded-xl px-3 py-2"
        style={{ backgroundColor: AI_COLORS.accentLight }}
      >
        <Text variant="caption" style={{ color: '#1B7A3E', textAlign: 'center', lineHeight: 18 }}>
          🏥 {config.disclaimer}
        </Text>
      </View>

      {/* Chat */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={scrollToEnd}
          ListHeaderComponent={
            <SuggestedPrompts
              prompts={config.suggestedPrompts}
              onSelect={handlePromptSelect}
              visible={showPrompts}
            />
          }
          renderItem={({ item }) => <ChatBubble message={item} />}
          ListFooterComponent={sendMessage.isPending ? <TypingIndicator /> : null}
        />

        {pendingAttachment && (
          <View
            className="mx-4 mb-2 flex-row items-center rounded-xl px-3 py-2"
            style={{ backgroundColor: AI_COLORS.promptBg, borderWidth: 1, borderColor: AI_COLORS.promptBorder }}
          >
            <Text style={{ fontSize: 16, marginRight: 8 }}>📄</Text>
            <Text variant="caption" style={{ color: AI_COLORS.userBubble, flex: 1 }}>
              Report attached — send your question
            </Text>
            <Pressable onPress={() => setPendingAttachment(false)}>
              <Text variant="caption" color="muted">✕</Text>
            </Pressable>
          </View>
        )}

        <ChatInputBar
          value={inputText}
          onChangeText={setInputText}
          onSend={() => handleSend(inputText)}
          onVoicePress={handleVoicePress}
          onAttachPress={() => setUploadVisible(true)}
          isListening={isListening}
          disabled={sendMessage.isPending}
        />
      </KeyboardAvoidingView>

      <View style={{ paddingBottom: insets.bottom > 0 ? 0 : 8 }} />

      <ReportUploadSheet
        visible={uploadVisible}
        onClose={() => setUploadVisible(false)}
        onSelect={handleUploadSelect}
      />
    </View>
  );
}
