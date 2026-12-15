export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) return 0;
  const pct = (scrollY / maxScroll) * 100;
  return Math.max(0, Math.min(100, pct));
}

export function validateDefconOverride(input: string): boolean {
  const normalized = input.trim().toLowerCase();
  return ['override', 'exit', 'standdown', 'restore', 'abort'].includes(normalized);
}

export function calculateCubeExpansion(state: number): { distance: number } {
  switch (state) {
    case 1:
      return { distance: 1.48 };
    case 2:
      return { distance: 1.24 };
    case 3:
      return { distance: 1.38 };
    case 0:
    default:
      return { distance: 1.05 };
  }
}

export function getSkillStrokeOffset(percentage: number, radius = 42): number {
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  return circumference * (1 - clamped / 100);
}
