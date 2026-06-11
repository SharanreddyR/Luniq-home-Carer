import type { Href } from 'expo-router';

/** Type-safe route helper — single cast point for Expo Router */
export function toRoute(path: string): Href {
  return path as Href;
}
