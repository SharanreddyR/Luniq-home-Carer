import type { ServiceProvider } from '@/types/serviceBooking';

export interface AmbulanceFareEstimate {
  fare: number;
  distanceKm: number;
  routeLabel: string;
  durationMins: number;
}

const KNOWN_ROUTES: {
  pickupKeys: string[];
  dropKeys: string[];
  distanceKm: number;
  baseFare: number;
  durationMins: number;
  label: string;
}[] = [
  {
    pickupKeys: ['btm'],
    dropKeys: ['silk', 'silkboard', 'silk board'],
    distanceKm: 6,
    baseFare: 500,
    durationMins: 18,
    label: 'BTM Layout → Silk Board',
  },
  {
    pickupKeys: ['koramangala', 'koramangla'],
    dropKeys: ['mg road', 'mgroad', 'mahatma gandhi'],
    distanceKm: 8,
    baseFare: 650,
    durationMins: 25,
    label: 'Koramangala → MG Road',
  },
  {
    pickupKeys: ['andheri'],
    dropKeys: ['lilavati', 'bandra'],
    distanceKm: 9,
    baseFare: 750,
    durationMins: 28,
    label: 'Andheri West → Lilavati Hospital',
  },
  {
    pickupKeys: ['whitefield'],
    dropKeys: ['indiranagar'],
    distanceKm: 14,
    baseFare: 950,
    durationMins: 35,
    label: 'Whitefield → Indiranagar',
  },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function matchesKeys(text: string, keys: string[]): boolean {
  return keys.some((key) => text.includes(key));
}

function getProviderMultiplier(provider: ServiceProvider): number {
  const baseline = 1200;
  return provider.hourlyRate / baseline;
}

export function calculateAmbulanceFare(
  pickup: string,
  drop: string,
  provider: ServiceProvider,
): AmbulanceFareEstimate | null {
  const pickupNorm = normalize(pickup);
  const dropNorm = normalize(drop);

  if (!pickupNorm || !dropNorm) return null;

  for (const route of KNOWN_ROUTES) {
    if (matchesKeys(pickupNorm, route.pickupKeys) && matchesKeys(dropNorm, route.dropKeys)) {
      const fare = Math.round(route.baseFare * getProviderMultiplier(provider));
      return {
        fare,
        distanceKm: route.distanceKm,
        routeLabel: route.label,
        durationMins: route.durationMins,
      };
    }
  }

  const wordCount = `${pickupNorm} ${dropNorm}`.split(' ').filter(Boolean).length;
  const distanceKm = Math.max(4, Math.min(20, Math.round(wordCount * 0.8 + 4)));
  const baseFare = 350 + distanceKm * 30;
  const fare = Math.round(baseFare * getProviderMultiplier(provider));

  const shortPickup = pickup.split(',')[0]?.trim() || pickup;
  const shortDrop = drop.split(',')[0]?.trim() || drop;

  return {
    fare,
    distanceKm,
    routeLabel: `${shortPickup} → ${shortDrop}`,
    durationMins: Math.round(distanceKm * 3),
  };
}

export function getBaseRouteEstimate(
  pickup: string,
  drop: string,
): Omit<AmbulanceFareEstimate, 'fare'> & { baseFare: number } | null {
  const mockProvider = { hourlyRate: 1200 } as ServiceProvider;
  const estimate = calculateAmbulanceFare(pickup, drop, mockProvider);
  if (!estimate) return null;
  return {
    baseFare: estimate.fare,
    distanceKm: estimate.distanceKm,
    routeLabel: estimate.routeLabel,
    durationMins: estimate.durationMins,
  };
}
