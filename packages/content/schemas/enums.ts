import { z } from 'zod';
export const levelTag = z.enum(['low', 'medium', 'high']);
export const lightLevel = z.enum(['low', 'medium', 'high', 'veryHigh']);
export const frostLevel = z.enum(['none', 'light', 'moderate', 'hardy']);
export const habitTag = z.enum(['upright', 'bushy', 'spreading', 'compact', 'trailing']);
export const maturationFrom = z.enum(['sowing', 'transplant']);
export const species = z.enum(['annuum', 'baccatum', 'chinense', 'frutescens', 'pubescens', 'other']);
