import { ScrollView, Pressable, View } from 'react-native';

import { Text } from '@/components/ui';
import { AI_COLORS, PROMPT_CATEGORY_LABELS } from '@/constants/aiAssistant';
import type { SuggestedPrompt, PromptCategory } from '@/types/aiAssistant';

interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  onSelect: (prompt: SuggestedPrompt) => void;
  visible?: boolean;
}

const categoryOrder: PromptCategory[] = [
  'precaution',
  'symptom',
  'medicine',
  'health-tip',
  'report',
];

export function SuggestedPrompts({ prompts, onSelect, visible = true }: SuggestedPromptsProps) {
  if (!visible) return null;

  return (
    <View className="mb-4">
      <Text variant="caption" color="muted" className="mb-3 px-1">
        Suggested prompts
      </Text>

      {categoryOrder.map((category) => {
        const categoryPrompts = prompts.filter((p) => p.category === category);
        if (categoryPrompts.length === 0) return null;

        return (
          <View key={category} className="mb-3">
            <Text variant="caption" style={{ color: AI_COLORS.textSecondary, fontWeight: '600', marginBottom: 8, paddingHorizontal: 4 }}>
              {PROMPT_CATEGORY_LABELS[category]}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-2 pr-4">
                {categoryPrompts.map((prompt) => (
                  <Pressable
                    key={prompt.id}
                    onPress={() => onSelect(prompt)}
                    className="active:opacity-80"
                  >
                    <View
                      className="rounded-2xl px-4 py-3"
                      style={{
                        backgroundColor: AI_COLORS.promptBg,
                        borderWidth: 1,
                        borderColor: AI_COLORS.promptBorder,
                        maxWidth: 200,
                      }}
                    >
                      <Text style={{ fontSize: 18, marginBottom: 6 }}>{prompt.icon}</Text>
                      <Text variant="label" numberOfLines={1}>
                        {prompt.label}
                      </Text>
                      <Text variant="caption" color="muted" numberOfLines={2} className="mt-1">
                        {prompt.prompt}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>
        );
      })}
    </View>
  );
}
