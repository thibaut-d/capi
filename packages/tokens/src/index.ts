export const theme = {
  color: {
    paper: '#F4EFE6', surface: '#FFFFFF', ink: '#111111', inkMuted: '#6B6B6B',
    brushRed: '#D2261C', leafGreen: '#2E8B3A', iconOff: '#C9C9C9', stickyNote: '#FFF3B0',
    stage: { seedling: '#4FA3E0', growth: '#7CC24A', flowering: '#F2B233', fruiting: '#F28C28', production: '#D2261C' },
    accent: { purple: '#7B3FA0', sun: '#F5B800', basket: '#B23A1E', estimated: '#7B3FA0' },
  },
  radius: { sm: '8px', md: '16px', lg: '24px' },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  font: {
    display: '"Anton", sans-serif', brush: '"Permanent Marker", cursive', hand: '"Caveat", cursive',
    kicker: '"Oswald", sans-serif', body: '"Luciole", "Atkinson Hyperlegible", sans-serif',
  },
  fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem', lg: '1.5rem', xl: '2rem', display: '3rem', value: '2.5rem' },
  shadow: { card: '0 6px 20px rgba(17, 17, 17, 0.08)' },
} as const;
export type Theme = typeof theme;
