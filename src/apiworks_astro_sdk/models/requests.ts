import { z } from 'zod';
import { TimeAndLocationSchema } from './common';

/** Supported app locales: zh-Hans (default) | zh-Hant | en */
export const DEFAULT_LANG = 'zh-Hans';

// Chart base query schema
export const ChartBaseQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans（简体，默认）| zh-Hant（繁体）| en'),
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

// Sign query (my_sign body)
export const SignQrySchema = TimeAndLocationSchema.merge(
  z.object({
    lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant | en，默认 zh-Hans'),
  })
);

// Scope query schema
export const ScopeQryReqSchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant | en，默认 zh-Hans'),
  birth_point: TimeAndLocationSchema.describe('Birth time and location'),
  transit_point: TimeAndLocationSchema.describe('Transit time and location'),
});

// Ziwei natal query schema
export const ZiweiNatalQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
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
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
  birth_info: NaksBirthInfoSchema.describe('User birth info'),
  others_birth_info: z.array(NaksBirthInfoSchema).default([]).describe("Others' birth info"),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
  niu_xiu_handle: z.string().default('nvxiu').describe('nvxiu | douxiu'),
});

// Bazi natal query schema
export const BaziNatalQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
  birth_dt: z.string().describe('Birth datetime'),
  tz: z.number().default(8).describe('Timezone'),
  gender: z.string().describe('male | female'),
  longitude: z.number().optional().default(116.39).describe('Longitude'),
  latitude: z.number().optional().default(39.91).describe('Latitude'),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
  ming_shen_gong_month_rule: z
    .string()
    .default('solar_term')
    .describe('命身宫月支起算：solar_term（默认）| zhongqi'),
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
    other_birth_dt: z.string().describe("Other's birth datetime"),
    other_tz: z.number().default(8).describe("Other's timezone"),
    other_dst_auto: z.boolean().default(true).describe("Other's auto DST (China)"),
    other_gender: z.string().describe("Other's gender: male | female"),
    other_longitude: z.number().default(116.39).describe("Other's longitude"),
    other_latitude: z.number().default(39.91).describe("Other's latitude"),
  })
);

// Sanshi: shared calendar fields for Qimen / Liuren
export const SanshiCalendarQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
  qry_dt: z.string().nullish().describe('Query datetime, format: 1999-10-17 21:00:00'),
  tz: z.number().nullish().default(8).describe('Timezone'),
  dst_auto: z.boolean().default(true).describe('Auto DST (China)'),
  longitude: z.number().nullish().default(120.0).describe('Longitude for solar time'),
  latitude: z.number().nullish().describe('Latitude for solar time'),
  is_solar_time: z.boolean().default(false).describe('Use true solar time'),
});

// Qimen query schema
export const QimenQrySchema = SanshiCalendarQrySchema.merge(
  z.object({
    type: z.string().default('shijia').describe('shijia | rijia | shanxiang'),
    pai_method: z.string().default('zhuanpan').describe('zhuanpan | feipan'),
    feipan_style: z
      .string()
      .default('zhigui')
      .describe('飞盘子流派（仅 feipan）：zhigui | yinpan | faqiao | mingfa | kuonang'),
    ju_method: z.string().nullish().describe('定局方法，省略时按 type 默认'),
    with_liuren: z.boolean().nullish().default(false).describe('奇门穿壬（附六壬简数据）'),
    shan: z.string().nullish().describe('兼容：坐山十二支拼音，如 zi'),
    shan_mount: z.string().nullish().describe('坐山二十四山英文 code，如 gui'),
    yuan: z.string().nullish().describe('三元：shang | zhong | xia'),
    tianqin_ji: z.string().nullish().describe('天禽寄宫（山向+转盘）：kun2 | gen8 | seasonal'),
  })
);

// Liuren query schema
export const LiurenQrySchema = SanshiCalendarQrySchema.merge(
  z.object({
    type: z.string().default('daliuren').describe('daliuren | jinkoujue'),
    di_fen: z.string().nullish().describe('金口诀地分：zi…hai'),
    gui_method: z.string().default('tian').describe('tian | di'),
  })
);

// ----- Qizheng (七政四余 / 政余) -----

/** 比较盘一方生辰 */
export const QizhengPersonQrySchema = z.object({
  birth_dt: z.string().describe('Birth datetime'),
  tz: z.number().default(8).describe('Timezone'),
  gender: z.string().describe('male | female'),
  longitude: z.number().optional().default(116.39).describe('Longitude'),
  latitude: z.number().optional().default(39.91).describe('Latitude'),
  dst_auto: z.boolean().default(true).describe('Auto DST (China)'),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
});

/** 七政四余本命盘请求 */
export const QizhengNatalQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
  birth_dt: z.string().describe('Birth datetime'),
  tz: z.number().default(8).describe('Timezone'),
  gender: z.string().describe('male | female'),
  longitude: z.number().optional().default(116.39).describe('Longitude'),
  latitude: z.number().optional().default(39.91).describe('Latitude'),
  dst_auto: z.boolean().default(true).describe('Auto DST (China)'),
  is_solar_time: z.boolean().default(false),
  is_late_zi: z.boolean().default(false),
  zodiac: z.string().default('tropical').describe('tropical | sidereal'),
  xiu_ruler: z.string().default('modern').describe('modern（今宿）| ancient（古宿）'),
});

/** 七政四余排盘（本命 + 行运） */
export const QizhengQrySchema = QizhengNatalQrySchema.merge(
  z.object({
    target_dt: z.string().nullish().describe('行运参照时刻；不传则当天 12:00:00'),
  })
);

/** 七政四余比较盘；user_list 长度必须为 2：[0]=A，[1]=B */
export const QizhengComparisonQrySchema = z.object({
  lang: z.string().default(DEFAULT_LANG).describe('语言：zh-Hans | zh-Hant，默认 zh-Hans'),
  user_list: z.array(QizhengPersonQrySchema).min(2).max(2),
  zodiac: z.string().default('tropical').describe('tropical | sidereal'),
  xiu_ruler: z.string().default('modern').describe('modern | ancient'),
});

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
export type SignQry = z.input<typeof SignQrySchema>;
export type ScopeQryReq = z.input<typeof ScopeQryReqSchema>;
export type ZiweiNatalQry = z.input<typeof ZiweiNatalQrySchema>;
export type ZiweiQry = z.input<typeof ZiweiQrySchema>;
export type NaksBirthInfo = z.input<typeof NaksBirthInfoSchema>;
export type NaksQry = z.input<typeof NaksQrySchema>;
export type BaziNatalQry = z.input<typeof BaziNatalQrySchema>;
export type BaziFlowQry = z.input<typeof BaziFlowQrySchema>;
export type BaziMatchQry = z.input<typeof BaziMatchQrySchema>;
export type SanshiCalendarQry = z.input<typeof SanshiCalendarQrySchema>;
export type QimenQry = z.input<typeof QimenQrySchema>;
export type LiurenQry = z.input<typeof LiurenQrySchema>;
export type QizhengPersonQry = z.input<typeof QizhengPersonQrySchema>;
export type QizhengNatalQry = z.input<typeof QizhengNatalQrySchema>;
export type QizhengQry = z.input<typeof QizhengQrySchema>;
export type QizhengComparisonQry = z.input<typeof QizhengComparisonQrySchema>;
export type RomanticCreateQry = z.input<typeof RomanticCreateQrySchema>;
export type TogetherCreateQry = z.input<typeof TogetherCreateQrySchema>;
export type WeeklyScopeCreateQry = z.input<typeof WeeklyScopeCreateQrySchema>;
export type YearlyScopeCreateQry = z.input<typeof YearlyScopeCreateQrySchema>;
export type WealthCreateQry = z.input<typeof WealthCreateQrySchema>;
