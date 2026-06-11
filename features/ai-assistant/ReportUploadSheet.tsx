import { View, Modal, Pressable } from 'react-native';

import { Text, Button } from '@/components/ui';
import { AI_COLORS } from '@/constants/aiAssistant';

interface UploadOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

const uploadOptions: UploadOption[] = [
  { id: 'camera', label: 'Scan Report', description: 'Use camera to scan lab results', icon: '📷' },
  { id: 'gallery', label: 'From Gallery', description: 'Select a photo of your report', icon: '🖼️' },
  { id: 'vault', label: 'Health Records Vault', description: 'Choose from your saved records', icon: '📁' },
  { id: 'pdf', label: 'Upload PDF', description: 'Upload a PDF lab report', icon: '📄' },
];

interface ReportUploadSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (optionId: string) => void;
}

export function ReportUploadSheet({ visible, onClose, onSelect }: ReportUploadSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        className="flex-1 justify-end"
        style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
        onPress={onClose}
      >
        <Pressable onPress={(e) => e.stopPropagation()}>
          <View
            className="rounded-t-3xl px-5 pb-8 pt-5"
            style={{ backgroundColor: AI_COLORS.surface }}
          >
            <View className="mb-5 items-center">
              <View
                className="mb-4 h-1 w-10 rounded-full"
                style={{ backgroundColor: AI_COLORS.inputBorder }}
              />
              <Text variant="h4">Upload Health Report</Text>
              <Text variant="caption" color="muted" className="mt-1 text-center">
                Luniq AI will analyze and explain your results
              </Text>
            </View>

            <View className="gap-2">
              {uploadOptions.map((option) => (
                <Pressable
                  key={option.id}
                  onPress={() => {
                    onSelect(option.id);
                    onClose();
                  }}
                  className="active:opacity-80"
                >
                  <View
                    className="flex-row items-center rounded-xl p-4"
                    style={{
                      backgroundColor: AI_COLORS.background,
                      borderWidth: 1,
                      borderColor: AI_COLORS.assistantBorder,
                    }}
                  >
                    <View
                      className="mr-4 h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: AI_COLORS.promptBg }}
                    >
                      <Text style={{ fontSize: 24 }}>{option.icon}</Text>
                    </View>
                    <View className="flex-1">
                      <Text variant="label">{option.label}</Text>
                      <Text variant="caption" color="muted" className="mt-0.5">
                        {option.description}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>

            <Button title="Cancel" variant="ghost" onPress={onClose} className="mt-4" fullWidth />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
