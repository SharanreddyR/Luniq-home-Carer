import { View, Modal, Pressable } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Text, Button } from '@/components/ui';
import { VAULT_COLORS } from '@/constants/healthRecords';

interface UploadOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

const uploadOptions: UploadOption[] = [
  { id: 'camera', label: 'Take Photo', description: 'Scan a document with camera', icon: '📷' },
  { id: 'gallery', label: 'Choose from Gallery', description: 'Select an image or PDF', icon: '🖼️' },
  { id: 'files', label: 'Browse Files', description: 'Upload PDF, DICOM, or images', icon: '📁' },
  { id: 'scan', label: 'Smart Scan', description: 'Auto-detect and crop document edges', icon: '✨' },
];

interface UploadSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (optionId: string) => void;
}

export function UploadSheet({ visible, onClose, onSelect }: UploadSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        className="flex-1 justify-end"
        style={{ backgroundColor: 'rgba(32, 33, 36, 0.5)' }}
        onPress={onClose}
      >
        <Pressable onPress={(e) => e.stopPropagation()}>
          <View
            className="rounded-t-3xl px-5 pb-8 pt-5"
            style={{ backgroundColor: VAULT_COLORS.surface }}
          >
            <View className="mb-5 items-center">
              <View
                className="mb-4 h-1 w-10 rounded-full"
                style={{ backgroundColor: VAULT_COLORS.border }}
              />
              <Text variant="h4">Upload Health Record</Text>
              <Text variant="caption" color="muted" className="mt-1">
                Securely store documents in your vault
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
                      backgroundColor: VAULT_COLORS.background,
                      borderWidth: 1,
                      borderColor: VAULT_COLORS.border,
                    }}
                  >
                    <View
                      className="mr-4 h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: VAULT_COLORS.primaryLight }}
                    >
                      <Text style={{ fontSize: 24 }}>{option.icon}</Text>
                    </View>
                    <View className="flex-1">
                      <Text variant="label">{option.label}</Text>
                      <Text variant="caption" color="muted" className="mt-0.5">
                        {option.description}
                      </Text>
                    </View>
                    <UploadArrow color={VAULT_COLORS.textMuted} />
                  </View>
                </Pressable>
              ))}
            </View>

            <Button
              title="Cancel"
              variant="ghost"
              onPress={onClose}
              className="mt-4"
              fullWidth
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function UploadArrow({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M12 16V4M12 4l-4 4M12 4l4 4" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Rect x={4} y={16} width={16} height={4} rx={1} stroke={color} strokeWidth={2} />
    </Svg>
  );
}
