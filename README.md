# Luniq HomeCare

Production-grade frontend showcase mobile application for home healthcare services.

## Tech Stack

- **React Native** with **Expo SDK 56**
- **TypeScript**
- **Expo Router** (file-based navigation)
- **NativeWind** (Tailwind CSS for React Native)
- **React Native Reanimated**
- **TanStack React Query**
- **Zustand**
- **React Native SVG**
- **Lottie Animations**
- **Victory Native** (charts)

## Getting Started

```bash
npm install
npx expo start
```

Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

## Project Structure

```
/app                    # Expo Router screens & navigation
  (tabs)/               # Bottom tab screens
  appointment/[id]      # Appointment detail (stack)
  caregiver/[id]        # Caregiver detail (stack)
/components             # Reusable UI components
  ui/                   # Design system primitives
  layout/               # Layout components (Header, TabBarIcon)
  charts/               # Victory Native chart wrappers
  animations/           # Lottie animation components
  providers/            # App-level providers
/features               # Feature-specific UI modules
  home/                 # Home screen features
  care/                 # Care services features
  appointments/         # Appointment features
  profile/              # Profile features
  analytics/            # Analytics features
/hooks                  # Custom React hooks (React Query)
/store                  # Zustand global state
/services               # Mock API service layer
/constants              # App constants & route config
/types                  # TypeScript type definitions
/assets                 # Static assets (fonts, animations)
/theme                  # Design tokens, colors, typography
/utils                  # Utility functions
/mock-data              # JSON mock data files
```

## Architecture

| Layer | Purpose |
|-------|---------|
| **app/** | Screen composition & routing |
| **features/** | Feature-specific UI logic |
| **components/** | Shared, reusable UI primitives |
| **hooks/** | Data fetching & state hooks |
| **services/** | Mock API abstraction |
| **store/** | Global client state (Zustand) |
| **theme/** | Design system tokens |
| **mock-data/** | Static JSON data sources |

## Screens

- **Home** — Dashboard with quick actions, stats, upcoming visits
- **Care** — Browse services and caregivers
- **Schedule** — View and filter appointments
- **Insights** — Health metrics and charts
- **Profile** — User profile, health info, settings

## Notes

This is a **frontend-only showcase** with mock data. No backend integration is included.
