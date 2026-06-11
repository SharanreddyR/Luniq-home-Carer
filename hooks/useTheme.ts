import { useAppTheme } from '@/theme/ThemeProvider';
import { useAppStore } from '@/store/useAppStore';

export function useTheme() {
  const { colors, isDark, tokens } = useAppTheme();
  const themeMode = useAppStore((s) => s.themeMode);
  const setThemeMode = useAppStore((s) => s.setThemeMode);

  return {
    colors,
    isDark,
    tokens,
    themeMode,
    setThemeMode,
  };
}
