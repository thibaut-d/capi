export const theme = {
  color: {
    paper: '#F8F3E8', surface: '#FFFFFF', ink: '#0D0D0D', inkMuted: '#5A564E',
    brushRed: '#C5161D', leafGreen: '#1E6B2E', iconOff: '#D8D3C8', stickyNote: '#FFF3B0',
    stage: { seedling: '#4FA3E0', growth: '#7CC24A', flowering: '#F2B233', fruiting: '#F28C28', production: '#D2261C' },
    accent: { purple: '#7B3FA0', sun: '#E9A400', basket: '#B23A1E', estimated: '#7B3FA0' },
  },
  radius: { sm: '4px', md: '8px', lg: '12px' },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  font: {
    display: '"Montserrat", sans-serif', brush: '"Kaushan Script", cursive', hand: '"Caveat", cursive',
    kicker: '"Montserrat", sans-serif', body: '"Luciole", "Atkinson Hyperlegible", sans-serif',
  },
  fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem', lg: '1.5rem', xl: '2rem', display: '3rem', value: '2.5rem' },
  shadow: { card: '0 6px 18px rgba(40, 30, 10, 0.14)' },
} as const;
export type Theme = typeof theme;
