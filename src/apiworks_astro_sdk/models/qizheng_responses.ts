import { z } from 'zod';

/** 七政四余（政余）response VOs。枚举类字段以 string 承接 stable key。 */

export const QizhengXiuDegreeVoSchema = z.object({
  xiu: z.string().describe('二十八宿 key'),
  degree: z.number().describe('宿内度'),
});

export const QizhengXiuSpanVoSchema = z.object({
  xiu: z.string().describe('二十八宿 key'),
  xiu_label: z.string().default(''),
  longitude_start: z.number(),
  longitude_end: z.number(),
  lord: z.string().describe('度主 key'),
  lord_label: z.string().default(''),
});

export const QizhengStarVoSchema = z.object({
  key: z.string().describe('星曜 key'),
  label: z.string().default(''),
  longitude: z.number(),
  speed: z.number(),
  palace_degree: z.number(),
  xiu_degree: QizhengXiuDegreeVoSchema,
  statuses: z.array(z.string()).default([]),
  status_labels: z.array(z.string()).default([]),
  dignities: z.array(z.string()).default([]),
  dignity_label: z.string().default(''),
  hua_yao: z.string().optional().nullable(),
  hua_yao_label: z.string().default(''),
  ten_god: z.string().optional().nullable(),
  ten_god_label: z.string().default(''),
  in_own_xiu: z.boolean().default(false),
  palace_index: z.number(),
});

export const QizhengAspectVoSchema = z.object({
  from_star: z.string(),
  to_star: z.string(),
  type: z.string(),
  type_label: z.string().default(''),
  angle: z.number(),
  orb: z.number(),
});

export const QizhengPalaceVoSchema = z.object({
  index: z.number(),
  key: z.string(),
  name: z.string().default(''),
  earthly_branch: z.string(),
  earthly_branch_label: z.string().default(''),
  spirit_stars: z.array(z.string()).default([]),
  spirit_star_labels: z.array(z.string()).default([]),
  flow_spirit_stars: z.array(z.string()).default([]),
  flow_spirit_star_labels: z.array(z.string()).default([]),
  changsheng: z.string().optional().nullable(),
  changsheng_label: z.string().default(''),
});

export const QizhengMingDegreeVoSchema = z.object({
  palace_degree: z.number(),
  xiu: z.string(),
  xiu_label: z.string().default(''),
  xiu_degree: z.number(),
  lord: z.string(),
  lord_label: z.string().default(''),
  lord_type_label: z.string().default(''),
});

export const QizhengShenDegreeVoSchema = z.object({
  palace_degree: z.number(),
  xiu: z.string(),
  xiu_label: z.string().default(''),
  xiu_degree: z.number(),
  earthly_branch: z.string(),
  earthly_branch_label: z.string().default(''),
});

export const QizhengGraceRowVoSchema = z.object({
  self_wx: z.string(),
  self_wx_label: z.string().default(''),
  grace: z.string(),
  grace_label: z.string().default(''),
  useful: z.string(),
  useful_label: z.string().default(''),
  foe: z.string(),
  foe_label: z.string().default(''),
  hardship: z.string(),
  hardship_label: z.string().default(''),
});

export const QizhengGraceVoSchema = z.object({
  degree: QizhengGraceRowVoSchema,
  palace: QizhengGraceRowVoSchema,
});

export const QizhengPillarVoSchema = z.object({
  stem: z.string(),
  branch: z.string(),
  stem_label: z.string().default(''),
  branch_label: z.string().default(''),
  gan_zhi: z.string().default(''),
});

export const QizhengPillarsVoSchema = z.object({
  year: QizhengPillarVoSchema,
  month: QizhengPillarVoSchema,
  day: QizhengPillarVoSchema,
  hour: QizhengPillarVoSchema,
});

export const QizhengJieQiVoSchema = z.object({
  name: z.string(),
  name_label: z.string().default(''),
  at: z.string(),
});

export const QizhengTongXianSpanVoSchema = z.object({
  years: z.number(),
  months: z.number(),
  days: z.number(),
  exit_date: z.string(),
  label: z.string().default(''),
});

export const QizhengBasicVoSchema = z.object({
  pillars: QizhengPillarsVoSchema,
  lunar_date: z.string().default(''),
  is_day: z.boolean(),
  day_night_label: z.string().default(''),
  jie_qi: z.array(QizhengJieQiVoSchema).default([]),
  grace: QizhengGraceVoSchema,
  shen: QizhengShenDegreeVoSchema,
  tong_xian_span: QizhengTongXianSpanVoSchema,
});

export const QizhengPatternVoSchema = z.object({
  key: z.string(),
  type: z.string().describe('lucky | warning'),
  name: z.string().default(''),
  description: z.string().default(''),
});

export const QizhengDongweiSegmentVoSchema = z.object({
  sequence: z.number(),
  palace_index: z.number(),
  palace_key: z.string(),
  earthly_branch: z.string(),
  span_years: z.number(),
  start_age: z.number(),
  end_age: z.number(),
  start_year: z.number(),
  end_year: z.number(),
});

export const QizhengDingDuVoSchema = z.object({
  longitude: z.number(),
  earthly_branch: z.string(),
  earthly_branch_label: z.string().default(''),
  palace_degree: z.number(),
  xiu: z.string(),
  xiu_label: z.string().default(''),
  xiu_degree: z.number(),
  lord: z.string(),
  lord_label: z.string().default(''),
});

export const QizhengCurrentLimitsVoSchema = z.object({
  xiao_xian: z.string(),
  xiao_xian_label: z.string().default(''),
  yue_xian: z.string(),
  yue_xian_label: z.string().default(''),
  fei_xian: z.string(),
  fei_xian_label: z.string().default(''),
  tong_xian: z.string().optional().nullable(),
  tong_xian_label: z.string().default(''),
  da_xian_palace: z.string(),
  da_xian_palace_label: z.string().default(''),
  da_xian_start_age: z.number(),
  da_xian_end_age: z.number(),
  chan_ri: z.string(),
  chan_ri_label: z.string().default(''),
  ding_du: QizhengDingDuVoSchema,
});

export const QizhengLimitYearVoSchema = z.object({
  age: z.number(),
  year: z.number(),
  gan_zhi: z.string().default(''),
  xiao_xian: z.string(),
  xiao_xian_label: z.string().default(''),
  fei_xian: z.string(),
  fei_xian_label: z.string().default(''),
  tong_xian: z.string().optional().nullable(),
  tong_xian_label: z.string().default(''),
});

export const QizhengSpiritStarCatalogItemVoSchema = z.object({
  key: z.string(),
  label: z.string().default(''),
  layer: z.string(),
  scopes: z.array(z.string()).default([]),
  implemented: z.boolean(),
  primary: z.boolean(),
  alias_of: z.string().optional().nullable(),
  default_visible_natal: z.boolean(),
  default_visible_flow: z.boolean(),
  ui_order: z.number(),
});

export const QizhengSpiritStarCatalogVoSchema = z.object({
  version: z.number().default(1),
  ui_columns: z.number().default(6),
  items: z.array(QizhengSpiritStarCatalogItemVoSchema).default([]),
});

export const QizhengHuaYaoItemVoSchema = z.object({
  key: z.string(),
  label: z.string().default(''),
  natal_star: z.string(),
  natal_star_label: z.string().default(''),
  flow_star: z.string().optional().nullable(),
  flow_star_label: z.string().default(''),
});

export const QizhengHuaYaoGroupVoSchema = z.object({
  primary: QizhengHuaYaoItemVoSchema,
  ten_god: QizhengHuaYaoItemVoSchema.optional().nullable(),
  tags: z.array(QizhengHuaYaoItemVoSchema).default([]),
});

export const QizhengReadingItemVoSchema = z.object({
  kind: z.string(),
  key: z.string(),
  tone: z.string().default('neutral'),
  title: z.string().default(''),
  body: z.string().default(''),
  refs: z.record(z.string(), z.string()).default({}),
});

export const QizhengReadingTimingVoSchema = z.object({
  title: z.string().default(''),
  body: z.string().default(''),
  items: z.array(QizhengReadingItemVoSchema).default([]),
});

export const QizhengReadingRelationVoSchema = z.object({
  title: z.string().default(''),
  body: z.string().default(''),
  items: z.array(QizhengReadingItemVoSchema).default([]),
});

export const QizhengReadingVoSchema = z.object({
  summary: z.string().default(''),
  highlights: z.array(QizhengReadingItemVoSchema).default([]),
  timing: QizhengReadingTimingVoSchema.optional().nullable(),
  relation: QizhengReadingRelationVoSchema.optional().nullable(),
});

/** 本命盘（不含行运） */
export const QizhengNatalVoSchema = z.object({
  gender: z.string(),
  birth_dt: z.string(),
  solar_dt: z.string(),
  basic: QizhengBasicVoSchema,
  ming: QizhengMingDegreeVoSchema,
  stars: z.array(QizhengStarVoSchema).default([]),
  palaces: z.array(QizhengPalaceVoSchema).default([]),
  xiu_spans: z.array(QizhengXiuSpanVoSchema).default([]),
  hua_yao_groups: z.array(QizhengHuaYaoGroupVoSchema).default([]),
  aspects: z.array(QizhengAspectVoSchema).default([]),
  patterns: z.array(QizhengPatternVoSchema).default([]),
  dongwei_segments: z.array(QizhengDongweiSegmentVoSchema).default([]),
  reading: QizhengReadingVoSchema.optional().nullable(),
});

/** 本命 + 行运 */
export const QizhengChartVoSchema = QizhengNatalVoSchema.merge(
  z.object({
    target_dt: z.string(),
    flow_year_stem: z.string().default(''),
    flow_year_branch: z.string().default(''),
    flow_stars: z.array(QizhengStarVoSchema).default([]),
    flow_aspects: z.array(QizhengAspectVoSchema).default([]),
    current_limits: QizhengCurrentLimitsVoSchema.optional().nullable(),
    limit_years: z.array(QizhengLimitYearVoSchema).default([]),
  })
);

/** 比较盘：A 本命壳 + flow_* 承载 B */
export const QizhengComparisonVoSchema = QizhengNatalVoSchema.merge(
  z.object({
    other_gender: z.string(),
    other_birth_dt: z.string(),
    other_solar_dt: z.string(),
    other_ming: QizhengMingDegreeVoSchema,
    flow_stars: z.array(QizhengStarVoSchema).default([]),
    flow_aspects: z.array(QizhengAspectVoSchema).default([]),
  })
);

export type QizhengXiuDegreeVo = z.infer<typeof QizhengXiuDegreeVoSchema>;
export type QizhengXiuSpanVo = z.infer<typeof QizhengXiuSpanVoSchema>;
export type QizhengStarVo = z.infer<typeof QizhengStarVoSchema>;
export type QizhengAspectVo = z.infer<typeof QizhengAspectVoSchema>;
export type QizhengPalaceVo = z.infer<typeof QizhengPalaceVoSchema>;
export type QizhengMingDegreeVo = z.infer<typeof QizhengMingDegreeVoSchema>;
export type QizhengShenDegreeVo = z.infer<typeof QizhengShenDegreeVoSchema>;
export type QizhengGraceRowVo = z.infer<typeof QizhengGraceRowVoSchema>;
export type QizhengGraceVo = z.infer<typeof QizhengGraceVoSchema>;
export type QizhengPillarVo = z.infer<typeof QizhengPillarVoSchema>;
export type QizhengPillarsVo = z.infer<typeof QizhengPillarsVoSchema>;
export type QizhengJieQiVo = z.infer<typeof QizhengJieQiVoSchema>;
export type QizhengTongXianSpanVo = z.infer<typeof QizhengTongXianSpanVoSchema>;
export type QizhengBasicVo = z.infer<typeof QizhengBasicVoSchema>;
export type QizhengPatternVo = z.infer<typeof QizhengPatternVoSchema>;
export type QizhengDongweiSegmentVo = z.infer<typeof QizhengDongweiSegmentVoSchema>;
export type QizhengDingDuVo = z.infer<typeof QizhengDingDuVoSchema>;
export type QizhengCurrentLimitsVo = z.infer<typeof QizhengCurrentLimitsVoSchema>;
export type QizhengLimitYearVo = z.infer<typeof QizhengLimitYearVoSchema>;
export type QizhengSpiritStarCatalogItemVo = z.infer<typeof QizhengSpiritStarCatalogItemVoSchema>;
export type QizhengSpiritStarCatalogVo = z.infer<typeof QizhengSpiritStarCatalogVoSchema>;
export type QizhengHuaYaoItemVo = z.infer<typeof QizhengHuaYaoItemVoSchema>;
export type QizhengHuaYaoGroupVo = z.infer<typeof QizhengHuaYaoGroupVoSchema>;
export type QizhengReadingItemVo = z.infer<typeof QizhengReadingItemVoSchema>;
export type QizhengReadingTimingVo = z.infer<typeof QizhengReadingTimingVoSchema>;
export type QizhengReadingRelationVo = z.infer<typeof QizhengReadingRelationVoSchema>;
export type QizhengReadingVo = z.infer<typeof QizhengReadingVoSchema>;
export type QizhengNatalVo = z.infer<typeof QizhengNatalVoSchema>;
export type QizhengChartVo = z.infer<typeof QizhengChartVoSchema>;
export type QizhengComparisonVo = z.infer<typeof QizhengComparisonVoSchema>;
