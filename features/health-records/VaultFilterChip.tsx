import { FilterChip } from '@/components/ui';
import { VAULT_COLORS } from '@/constants/healthRecords';

interface VaultFilterChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

/** Health Records vault-styled filter chip */
export function VaultFilterChip({ label, selected, onPress }: VaultFilterChipProps) {
  return (
    <FilterChip
      label={label}
      selected={selected}
      onPress={onPress}
      color={VAULT_COLORS.primary}
      style={{
        backgroundColor: selected ? VAULT_COLORS.primary : VAULT_COLORS.surface,
        borderColor: VAULT_COLORS.border,
      }}
    />
  );
}
