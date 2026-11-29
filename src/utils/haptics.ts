export type HapticIntensity = 'light' | 'medium' | 'success';

const PATTERNS: Record<HapticIntensity, number | number[]> = {
  light: 8,
  medium: 14,
  success: [8, 28, 12],
};

export function isHapticsSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  );
}

export function triggerHaptic(
  intensity: HapticIntensity = 'light',
  enabled = true
): void {
  if (!enabled || !isHapticsSupported()) return;

  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  try {
    navigator.vibrate(PATTERNS[intensity]);
  } catch {
    // Gracefully ignore in restricted contexts
  }
}
