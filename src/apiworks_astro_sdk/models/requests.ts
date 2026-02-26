import { z } from 'zod';
import { TimeAndLocationSchema, TimeAndLocation } from './common';

// Chart base query schema
export const ChartBaseQrySchema = z.object({
  bodies: z.array(z.string()).default(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'm']).describe('Planet body codes'),
  asteroids: z.array(z.string()).default([]).describe('Asteroid codes'),
  virtual_bodies: z.array(z.string()).default(['11']).describe('Virtual body codes'),
  zodiac: z.string().default('tropical').describe('tropical | sidereal'),
  calc_method: z.string().default('modern').describe('modern | classical'),
  house_system: z.string().optional().describe('P, K, W, etc.'),
  render_mode: z.string().default('default').describe('default | pro | no_display'),
  include_corpus: z.boolean().default(true).describe('Include corpus'),
  planet_orbs: z.record(z.string(), z.number()).optional(),
  aspect_orbs: z.record(z.string(), z.number()).optional(),
});

// Single point chart query schema
export const SinglePointQrySchema = TimeAndLocationSchema.merge(ChartBaseQrySchema);

// Double point chart query schema
export const DoublePointQrySchema = ChartBaseQrySchema.merge(
  z.object({
    user_list: z.array(TimeAndLocationSchema).min(2).max(2).describe('Two time-location points'),
  })
);

// Single point + transit date query schema
export const SpTransitDateQrySchema = TimeAndLocationSchema.merge(
  ChartBaseQrySchema
).merge(
  z.object({
    transit_dt: z.string().describe('Transit datetime, format: 1999-10-17 21:00:00'),
  })
);

// Double point + transit date query schema
export const DpTransitDateQrySchema = ChartBaseQrySchema.merge(
  z.object({
    user_list: z.array(TimeAndLocationSchema).min(2).max(2),
    transit_dt: z.string().describe('Transit datetime'),
  })
);

// Scope query schema
export const ScopeQryReqSchema = z.object({
  birth_point: TimeAndLocationSchema.describe('Birth time and location'),
  transit_point: TimeAndLocationSchema.describe('Transit time and location'),
});

// Ziwei natal query schema
export const ZiweiNatalQrySchema = z.object({
  birth_dt: z.string().describe('Birth datetime, format: 1999-10-17 21:00:00'),
  tz: z.number().default(8).describe('Timezone'),
  gender: z.string().describe('male | female'),
  longitude: z.number().optional().default(116.39).describe('Longitude'),
  latitude: z.number().optional().default(39.91).describe('Latitude'),
  is_solar_time: z.boolean().default(false).describe('Use solar time'),
  is_late_zi: z.boolean().default(false).describe('Late zi hour handling'),
  leap_boundary: z.string().optional().default('mid_month').describe('mid_month | current_month | next_month'),
  custom_transforms: z.record(z.string(), z.any()).optional(),
});

// Ziwei query schema (with target date)
export const ZiweiQrySchema = ZiweiNatalQrySchema.merge(
  z.object({
    target_dt: z.string().optional().describe('Target datetime for limits'),
  })
);

// Naks birth info schema
export const NaksBirthInfoSchema = z.object({
  birth_dt: z.string().describe('Birth datetime'),
  tz: z.number().default(8).describe('Timezone'),
  longitude: z.number().optional(),
  latitude: z.number().optional(),
  user_id: z.string().optional().default('').describe('User id for response'),
});

// Naks query schema
export const NaksQrySchema = z.object({
  birth_info: NaksBirthInfoSchema.describe('User birth info'),
  others_birth_info: z.array(NaksBirthInfoSchema).default([]).describe('Others\' birth info'),
  target_dt: z.string().optional(),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
  niu_xiu_handle: z.string().default('nvxiu').describe('nvxiu | douxiu'),
});

// Bazi natal query schema
export const BaziNatalQrySchema = z.object({
  birth_dt: z.string().describe('Birth datetime'),
  tz: z.number().default(8).describe('Timezone'),
  gender: z.string().describe('male | female'),
  longitude: z.number().optional().default(116.39).describe('Longitude'),
  latitude: z.number().optional().default(39.91).describe('Latitude'),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
});

// Bazi flow query schema
export const BaziFlowQrySchema = BaziNatalQrySchema.merge(
  z.object({
    target_dt: z.string().optional(),
  })
);

// Bazi match query schema
export const BaziMatchQrySchema = BaziNatalQrySchema.merge(
  z.object({
    other_birth_dt: z.string().describe('Other\'s birth datetime'),
    other_tz: z.number().default(8).describe('Other\'s timezone'),
    other_gender: z.string().describe('Other\'s gender: male | female'),
    other_longitude: z.number().default(116.39).describe('Other\'s longitude'),
    other_latitude: z.number().default(39.91).describe('Other\'s latitude'),
  })
);

// Romantic report create query schema
export const RomanticCreateQrySchema = z.object({
  user_birth_point: TimeAndLocationSchema.describe('User birth point'),
  user_current_point: TimeAndLocationSchema.describe('User current point'),
  user_id: z.string().describe('User id for idempotency'),
});

// Together report create query schema
export const TogetherCreateQrySchema = z.object({
  user_birth_point: TimeAndLocationSchema.describe('User birth point'),
  other_birth_point: TimeAndLocationSchema.describe('Other birth point'),
  user_id: z.string().describe('User id for idempotency'),
});

// Weekly scope report create query schema
export const WeeklyScopeCreateQrySchema = z.object({
  user_birth_point: TimeAndLocationSchema.describe('User birth point'),
  transit_dt: z.string().describe('Transit datetime for the week'),
  user_id: z.string().describe('User id for idempotency'),
});

// Yearly scope report create query schema
export const YearlyScopeCreateQrySchema = z.object({
  user_birth_point: TimeAndLocationSchema.describe('User birth point'),
  transit_dt: z.string().describe('Transit datetime (year used)'),
  user_id: z.string().describe('User id for idempotency'),
});

// Wealth report create query schema
export const WealthCreateQrySchema = z.object({
  user_birth_point: TimeAndLocationSchema.describe('User birth point'),
  user_id: z.string().describe('User id for idempotency'),
});

// Type definitions
// Use z.input so that fields with Zod defaults are optional at the type level,
// matching the Python SDK behavior where callers only need to pass core fields.
export type ChartBaseQry = z.input<typeof ChartBaseQrySchema>;
export type SinglePointQry = z.input<typeof SinglePointQrySchema>;
export type DoublePointQry = z.input<typeof DoublePointQrySchema>;
export type SpTransitDateQry = z.input<typeof SpTransitDateQrySchema>;
export type DpTransitDateQry = z.input<typeof DpTransitDateQrySchema>;
export type ScopeQryReq = z.input<typeof ScopeQryReqSchema>;
export type ZiweiNatalQry = z.input<typeof ZiweiNatalQrySchema>;
export type ZiweiQry = z.input<typeof ZiweiQrySchema>;
export type NaksBirthInfo = z.input<typeof NaksBirthInfoSchema>;
export type NaksQry = z.input<typeof NaksQrySchema>;
export type BaziNatalQry = z.input<typeof BaziNatalQrySchema>;
export type BaziFlowQry = z.input<typeof BaziFlowQrySchema>;
export type BaziMatchQry = z.input<typeof BaziMatchQrySchema>;
export type RomanticCreateQry = z.input<typeof RomanticCreateQrySchema>;
export type TogetherCreateQry = z.input<typeof TogetherCreateQrySchema>;
export type WeeklyScopeCreateQry = z.input<typeof WeeklyScopeCreateQrySchema>;
export type YearlyScopeCreateQry = z.input<typeof YearlyScopeCreateQrySchema>;
export type WealthCreateQry = z.input<typeof WealthCreateQrySchema>;
