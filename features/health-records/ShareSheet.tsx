import { View, Modal, Pressable, Alert } from 'react-native';

import { Text, Button } from '@/components/ui';
import { VAULT_COLORS } from '@/constants/healthRecords';
import type { HealthDocument } from '@/types/healthRecords';

interface ShareOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

const shareOptions: ShareOption[] = [
  { id: 'link', label: 'Copy Secure Link', description: '24-hour expiring access link', icon: '🔗' },
  { id: 'email', label: 'Send via Email', description: 'Share with doctor or family member', icon: '✉️' },
  { id: 'doctor', label: 'Share with Doctor', description: 'Send to care team on Luniq', icon: '👩‍⚕️' },
  { id: 'download', label: 'Download Copy', description: 'Save to device storage', icon: '⬇️' },
];

interface ShareSheetProps {
  visible: boolean;
  document: HealthDocument | null;
  onClose: () => void;
}

export function ShareSheet({ visible, document, onClose }: ShareSheetProps) {
  const handleShare = (optionId: string) => {
    if (!document) return;

    const messages: Record<string, string> = {
      link: 'Secure link copied to clipboard. Expires in 24 hours.',
      email: `Email draft opened for "${document.title}".`,
      doctor: `Shared "${document.title}" with your care team.`,
      download: `"${document.title}" saved to Downloads.`,
    };

    Alert.alert('Share Record', messages[optionId] ?? 'Shared successfully.', [
      { text: 'OK', onPress: onClose },
    ]);
  };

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
              <Text variant="h4">Share Document</Text>
              {document && (
                <Text variant="caption" color="muted" className="mt-1 text-center">
                  {document.title}
                </Text>
              )}
            </View>

            <View className="gap-2">
              {shareOptions.map((option) => (
                <Pressable
                  key={option.id}
                  onPress={() => handleShare(option.id)}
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
                      className="mr-4 h-11 w-11 items-center justify-center rounded-xl"
                      style={{ backgroundColor: '#E8EAED' }}
                    >
                      <Text style={{ fontSize: 22 }}>{option.icon}</Text>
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
