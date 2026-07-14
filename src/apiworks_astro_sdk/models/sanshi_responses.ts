import { z } from 'zod';

// ----- Shared calendar bits -----

export const QimenJieQiItemVoSchema = z.object({
  name: z.string().describe('节气名'),
  jiaojie_local: z.string().describe('交节本地时间'),
});

export const QimenPillarVoSchema = z.object({
  label: z.string().describe('干支与单位，如丙午年'),
  kong_wang: z.string().describe('旬空两地支连写'),
});

export const QimenPaiFaVoSchema = z.object({
  digest: z.string().describe('一行排法摘要'),
  qiju_type: z.string().describe('起局类型中文'),
  ju_method: z.string().optional().nullable(),
  pai_method: z.string().describe('排盘方式中文'),
  ju_lineage: z.string().optional().nullable(),
});

// ----- Qimen nested -----

export const QimenGeJuVoSchema = z.object({
  name: z.string().describe('格局名'),
  level: z.string().describe('吉凶层级 key'),
  level_cn: z.string().describe('吉凶中文'),
  title: z.string().describe('展示标题'),
  summary: z.string().describe('一句话摘要'),
  tags: z.array(z.string()).default([]),
  scenarios: z.array(z.string()).default([]),
  desc: z.string().default(''),
  tian_gan: z.string().default(''),
  di_gan: z.string().default(''),
  door_hint: z.string().optional().nullable(),
  pattern_type: z.string().default('qiyi').describe('qiyi | star_door'),
  shen_xing: z.string().optional().nullable(),
  ba_men: z.string().optional().nullable(),
});

export const QimenPalaceMarkerVoSchema = z.object({
  code: z.string().describe('kong_wang | yi_ma | …'),
  name: z.string().describe('展示名'),
  brief: z.string().optional().nullable(),
});

export const QimenGanStateVoSchema = z.object({
  changsheng: z.string().optional().nullable(),
  wang_shuai: z.string().optional().nullable(),
});

export const QimenGanAuxVoSchema = z.object({
  tian: QimenGanStateVoSchema.optional().nullable(),
  di: QimenGanStateVoSchema.optional().nullable(),
});

export const QimenPalaceAuxVoSchema = z.object({
  gan: QimenGanAuxVoSchema.optional().nullable(),
});

export const QimenYingQiVoSchema = z.object({
  houtian: z.number().describe('后天数'),
  xiantian: z.number().optional().nullable(),
  wuxing: z.array(z.number()).default([]),
  pool: z.array(z.number()).default([]),
});

export const JiuGongCellVoSchema = z.object({
  luoshu: z.number().gte(1).lte(9),
  bagua: z.string().describe('卦名'),
  gong: z.string().describe('宫标识'),
  wuxing: z.string().describe('宫位五行'),
  di_pan_gan: z.array(z.string()).optional().nullable(),
  tian_pan_gan: z.array(z.string()).optional().nullable(),
  an_gan: z.string().optional().nullable(),
  an_gan_layers: z.array(z.string()).optional().nullable(),
  shen_trail: z.string().optional().nullable(),
  men_trail: z.string().optional().nullable(),
  jiu_xing: z.string().optional().nullable(),
  ba_men: z.string().optional().nullable(),
  ba_shen: z.string().optional().nullable(),
  ge_ju: QimenGeJuVoSchema.optional().nullable(),
  markers: z.array(QimenPalaceMarkerVoSchema).default([]),
  palace_aux: QimenPalaceAuxVoSchema.optional().nullable(),
  ying_qi: QimenYingQiVoSchema.optional().nullable(),
  nei_wai: z.string().optional().nullable(),
  shen_xing: z.string().optional().nullable(),
  ju: z.string().optional().nullable(),
});

export const QimenShanXiangVoSchema = z.object({
  shan_mount: z.string().describe('坐山英文 code'),
  xiang_mount: z.string().describe('向山英文 code'),
  yuan: z.enum(['shang', 'zhong', 'xia']),
  yuan_label: z.string().describe('上元/中元/下元'),
  event_year: z.number().describe('用事年'),
  equivalent_day: z.string().describe('等效日柱'),
  equivalent_hour: z.string().describe('等效时柱'),
});

export const QimenHuangHeiDaoHourVoSchema = z.object({
  hour_branch: z.string(),
  hour_label: z.string(),
  god_code: z.string(),
  god_name: z.string(),
  dao_type: z.enum(['huang', 'hei']),
  auspicious: z.boolean(),
  brief: z.string().optional().nullable(),
});

export const QimenSpecialPatternVoSchema = z.object({
  code: z.string(),
  name: z.string(),
  category: z.string(),
  brief: z.string().optional().nullable(),
});

export const LiurenKeBriefSchema = z.object({
  name: z.string(),
  tian: z.string(),
  di: z.string(),
});

export const LiurenChuanBriefSchema = z.object({
  name: z.string(),
  gan_zhi: z.string(),
  shen: z.string(),
});

/** 奇门穿壬附带的六壬简数据 */
export const LiurenInfoVoSchema = z.object({
  input_time: z.string(),
  true_solar_time: z.string().optional().nullable(),
  lunar: z.string(),
  type: z.string(),
  day_gan_zhi: z.string(),
  yue_jiang: z.string(),
  shi: z.string(),
  tian_pan: z.record(z.string(), z.string()),
  di_pan: z.record(z.string(), z.string()),
  si_ke: z.array(LiurenKeBriefSchema).default([]),
  san_chuan: z.array(LiurenChuanBriefSchema).default([]),
  tian_jiang: z.record(z.string(), z.string()).default({}),
});

/** 奇门排盘统一响应 */
export const QimenResultVoSchema = z.object({
  input_time: z.string(),
  true_solar_time: z.string().optional().nullable(),
  lunar: z.string(),
  weekday_cn: z.string().optional().nullable(),
  pai_fa: QimenPaiFaVoSchema,
  type: z.string(),
  ju_method: z.string().optional().nullable(),
  pai_method: z.string(),
  jie_qi_prev: QimenJieQiItemVoSchema,
  jie_qi_next: QimenJieQiItemVoSchema,
  year_pillar: QimenPillarVoSchema,
  month_pillar: QimenPillarVoSchema,
  day_pillar: QimenPillarVoSchema,
  gender: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  nian_ming: z.string().optional().nullable(),
  liuren_data: z.record(z.string(), LiurenInfoVoSchema).optional().nullable(),
  year_gan_zhi: z.string(),
  month_gan_zhi: z.string(),
  day_gan_zhi: z.string(),
  pan_variant: z.string().describe('shijia_chaibu | rijia_jinhan | shanxiang | …'),
  shan_xiang: QimenShanXiangVoSchema.optional().nullable(),
  yin_yang: z.enum(['yang', 'yin']),
  ju_display: z.string(),
  solar_term: z.string(),
  ding_ju_term: z.string().optional().nullable(),
  ju_num: z.number().optional().nullable(),
  yuan: z.string().optional().nullable(),
  hour_pillar: QimenPillarVoSchema.optional().nullable(),
  xun_shou: z.string().optional().nullable(),
  zhi_fu: z.string().optional().nullable(),
  zhi_shi: z.string().optional().nullable(),
  tian_yi: z.string().optional().nullable(),
  special_patterns: z.array(QimenSpecialPatternVoSchema).default([]),
  jiu_gong: z.record(z.string(), JiuGongCellVoSchema),
  huang_hei_dao: z.array(QimenHuangHeiDaoHourVoSchema).optional().nullable(),
  shi_gan_zhi: z.string().optional().nullable(),
});

// ----- Liuren -----

export const LiurenInterpretVoSchema = z.object({
  category: z.string(),
  name: z.string(),
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  scenarios: z.array(z.string()).default([]),
  desc: z.string().default(''),
  level: z.string().optional().nullable(),
  level_cn: z.string().optional().nullable(),
  meta_lines: z.array(z.string()).default([]),
});

export const LiurenGeJuItemVoSchema = z.object({
  name: z.string(),
  interpret: LiurenInterpretVoSchema.optional().nullable(),
});

export const LiurenPalaceNoteVoSchema = z.object({
  earth: z.string(),
  sky: z.string(),
  tian_jiang: z.string(),
  is_shi: z.boolean().default(false),
  is_di_fen: z.boolean().default(false),
  interpret: LiurenInterpretVoSchema.optional().nullable(),
});

export const LiurenKeVoSchema = z.object({
  name: z.string(),
  tian: z.string(),
  di: z.string().optional().nullable(),
  tian_jiang: z.string().default(''),
  wu_xing: z.string().optional().nullable(),
  yin_yang: z.string().optional().nullable(),
  wang_shuai: z.string().optional().nullable(),
  is_yong_shen: z.boolean().optional().nullable(),
  na_yin: z.string().optional().nullable(),
  interpret: LiurenInterpretVoSchema.optional().nullable(),
});

export const LiurenChuanVoSchema = z.object({
  name: z.string(),
  zhi: z.string(),
  gan_zhi: z.string(),
  tian_jiang: z.string(),
  liu_qin: z.string(),
  kong_wang: z.string().optional().nullable(),
  shen: z.string(),
  interpret: LiurenInterpretVoSchema.optional().nullable(),
});

/** 大六壬 / 金口诀排盘完整结果 */
export const LiurenResultVoSchema = z.object({
  input_time: z.string(),
  true_solar_time: z.string().optional().nullable(),
  lunar: z.string(),
  weekday_cn: z.string().optional().nullable(),
  type: z.string(),
  gui_method: z.string(),
  di_fen: z.string().optional().nullable(),
  solar_term: z.string(),
  jie_qi_prev: QimenJieQiItemVoSchema,
  jie_qi_next: QimenJieQiItemVoSchema,
  year_pillar: QimenPillarVoSchema,
  month_pillar: QimenPillarVoSchema,
  day_pillar: QimenPillarVoSchema,
  hour_pillar: QimenPillarVoSchema,
  year_gan_zhi: z.string(),
  month_gan_zhi: z.string(),
  day_gan_zhi: z.string(),
  shi_gan_zhi: z.string(),
  yue_jiang: z.string(),
  yue_jiang_name: z.string(),
  shi: z.string(),
  ge_ju: z.array(z.string()).default([]),
  ge_ju_detail: z.array(LiurenGeJuItemVoSchema).default([]),
  ri_ma: z.string().optional().nullable(),
  tian_pan: z.record(z.string(), z.string()),
  di_pan: z.record(z.string(), z.string()),
  tian_jiang: z.record(z.string(), z.string()),
  tian_jiang_on_earth: z.record(z.string(), z.string()),
  palace_notes: z.record(z.string(), LiurenPalaceNoteVoSchema).default({}),
  si_ke: z.array(LiurenKeVoSchema).default([]),
  san_chuan: z.array(LiurenChuanVoSchema).default([]),
});

export type QimenJieQiItemVo = z.infer<typeof QimenJieQiItemVoSchema>;
export type QimenPillarVo = z.infer<typeof QimenPillarVoSchema>;
export type QimenPaiFaVo = z.infer<typeof QimenPaiFaVoSchema>;
export type QimenGeJuVo = z.infer<typeof QimenGeJuVoSchema>;
export type QimenPalaceMarkerVo = z.infer<typeof QimenPalaceMarkerVoSchema>;
export type QimenGanStateVo = z.infer<typeof QimenGanStateVoSchema>;
export type QimenGanAuxVo = z.infer<typeof QimenGanAuxVoSchema>;
export type QimenPalaceAuxVo = z.infer<typeof QimenPalaceAuxVoSchema>;
export type QimenYingQiVo = z.infer<typeof QimenYingQiVoSchema>;
export type JiuGongCellVo = z.infer<typeof JiuGongCellVoSchema>;
export type QimenShanXiangVo = z.infer<typeof QimenShanXiangVoSchema>;
export type QimenHuangHeiDaoHourVo = z.infer<typeof QimenHuangHeiDaoHourVoSchema>;
export type QimenSpecialPatternVo = z.infer<typeof QimenSpecialPatternVoSchema>;
export type LiurenKeBrief = z.infer<typeof LiurenKeBriefSchema>;
export type LiurenChuanBrief = z.infer<typeof LiurenChuanBriefSchema>;
export type LiurenInfoVo = z.infer<typeof LiurenInfoVoSchema>;
export type QimenResultVo = z.infer<typeof QimenResultVoSchema>;
export type LiurenInterpretVo = z.infer<typeof LiurenInterpretVoSchema>;
export type LiurenGeJuItemVo = z.infer<typeof LiurenGeJuItemVoSchema>;
export type LiurenPalaceNoteVo = z.infer<typeof LiurenPalaceNoteVoSchema>;
export type LiurenKeVo = z.infer<typeof LiurenKeVoSchema>;
export type LiurenChuanVo = z.infer<typeof LiurenChuanVoSchema>;
export type LiurenResultVo = z.infer<typeof LiurenResultVoSchema>;
