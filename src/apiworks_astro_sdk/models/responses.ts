import { z } from 'zod';

// Chart related schemas

// SignGuardian schema
export const SignGuardianSchema = z.object({
  planet_code: z.string().describe('行星代码'),
  planet_en: z.string().describe('行星英文名'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  planet_font: z.string().describe('行星字体'),
});

// SignPlanetArray schema
export const SignPlanetArraySchema = z.object({
  planet_code: z.string().describe('行星代码'),
  planet_en: z.string().describe('行星英文名'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  longitude: z.number().describe('行星黄道经度'),
  house_id: z.number().describe('行星所在宫位ID'),
  speed: z.number().describe('行星速度'),
  planet_font: z.string().describe('行星字体'),
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
  sign_id: z.number().describe('星座ID'),
  sign_en: z.string().describe('星座英文名'),
  sign_cn: z.string().describe('星座中文名'),
  sign_font: z.string().describe('星座字体'),
});

// ChartSignVo schema
export const ChartSignVoSchema = z.object({
  sign_id: z.number().describe('星座ID'),
  sign_en: z.string().describe('星座英文名'),
  sign_cn: z.string().describe('星座中文名'),
  sign_name: z.string().default('').describe('星座本地化名称（随 lang）'),
  sign_font: z.string().describe('星座字体'),
  sign_attribute: z.array(z.string()).default([]).describe('星座属性'),
  sign_guardian: z.array(SignGuardianSchema).default([]).describe('守护星列表'),
  planet_array: z.array(SignPlanetArraySchema).default([]).describe('星座内行星列表'),
});

// PlanetAllowDegree schema
export const PlanetAllowDegreeSchema = z.object({
  planet_code: z.string().describe('对方行星代码'),
  planet_en: z.string().describe('对方行星英文名'),
  planet_cn: z.string().describe('对方行星中文名'),
  planet_name: z.string().default('').describe('对方行星本地化名称（随 lang）'),
  planet_font: z.string().describe('对方行星字体'),
  current_longitude: z.number().describe('对方行星当前黄道经度'),
  asp_angle: z.number().describe('相位角度'),
  in_out: z.string().describe('入相/出相'),
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
});

// PlanetSignInfo schema
export const PlanetSignInfoSchema = z.object({
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
  sign_id: z.number().describe('星座ID'),
  sign_en: z.string().describe('星座英文名'),
  sign_cn: z.string().describe('星座中文名'),
  sign_name: z.string().default('').describe('星座本地化名称（随 lang）'),
  sign_font: z.string().describe('星座字体'),
});

// PlanetVo schema
export const PlanetVoSchema = z.object({
  sign: PlanetSignInfoSchema.describe('行星所在星座信息'),
  planet_en: z.string().describe('行星英文名'),
  planet_code: z.string().describe('行星代码'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  longitude: z.number().describe('行星黄道经度'),
  house_id: z.number().describe('行星所在宫位ID'),
  speed: z.number().describe('行星速度'),
  planet_font: z.string().describe('行星字体'),
  house_longitude: z.number().describe('宫头黄道经度'),
  house_deg: z.number().describe('宫头度数'),
  house_min: z.number().describe('宫头分数'),
  house_sec: z.number().describe('宫头秒数'),
  planet_allow_degree: z.array(PlanetAllowDegreeSchema).default([]).describe('相位容许度列表'),
});

// HouseSignInfo schema
export const HouseSignInfoSchema = z.object({
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
  sign_id: z.number().describe('星座ID'),
  sign_en: z.string().describe('星座英文名'),
  sign_cn: z.string().describe('星座中文名'),
  sign_name: z.string().default('').describe('星座本地化名称（随 lang）'),
  sign_font: z.string().describe('星座字体'),
});

// MainPlanet schema
export const MainPlanetSchema = z.object({
  planet_code: z.string().describe('行星代码'),
  planet_en: z.string().describe('行星英文名'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  planet_font: z.string().describe('行星字体'),
});

// HousePlanetArray schema
export const HousePlanetArraySchema = z.object({
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
  longitude: z.number().describe('行星黄道经度'),
  planet_code: z.string().describe('行星代码'),
  planet_en: z.string().describe('行星英文名'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  planet_font: z.string().describe('行星字体'),
});

// HouseVo schema
export const HouseVoSchema = z.object({
  sign: HouseSignInfoSchema.describe('宫头所在星座信息'),
  longitude: z.number().describe('宫头黄道经度'),
  house_id: z.number().describe('宫位ID'),
  house_life: z.string().describe('宫位名称'),
  main_planet: z.array(MainPlanetSchema).default([]).describe('宫主星列表'),
  planet_array: z.array(HousePlanetArraySchema).default([]).describe('宫位内行星列表'),
});

// AttributePlanet schema
export const AttributePlanetSchema = z.object({
  planet_en: z.string().describe('行星英文名'),
  planet_code: z.string().describe('行星代码'),
  planet_cn: z.string().describe('行星中文名'),
  planet_name: z.string().default('').describe('行星本地化名称（随 lang）'),
  longitude: z.number().describe('行星黄道经度'),
  house_id: z.number().describe('行星所在宫位ID'),
  speed: z.number().describe('行星速度'),
  planet_font: z.string().describe('行星字体'),
  deg: z.number().describe('度'),
  min: z.number().describe('分'),
  sec: z.number().describe('秒'),
  sign_id: z.number().describe('星座ID'),
  sign_en: z.string().describe('星座英文名'),
  sign_cn: z.string().describe('星座中文名'),
  sign_name: z.string().default('').describe('星座本地化名称（随 lang）'),
  sign_font: z.string().describe('星座字体'),
});

// AttributeVo schema
export const AttributeVoSchema = z.object({
  fire: z.array(AttributePlanetSchema).default([]).describe('火象星座'),
  soil: z.array(AttributePlanetSchema).default([]).describe('土象星座'),
  wind: z.array(AttributePlanetSchema).default([]).describe('风象星座'),
  water: z.array(AttributePlanetSchema).default([]).describe('水象星座'),
  standard: z.array(AttributePlanetSchema).default([]).describe('本位星座'),
  fixed: z.array(AttributePlanetSchema).default([]).describe('固定星座'),
  change: z.array(AttributePlanetSchema).default([]).describe('变动星座'),
});

// CorpusVo schema
export const CorpusVoSchema = z.object({
  chartType: z.string().describe('星盘类型'),
  from_cn: z.string().describe('主体对象中文名'),
  to_cn: z.string().describe('客体对象中文名'),
  from_en: z.string().describe('主体对象英文名'),
  to_en: z.string().describe('客体对象英文名'),
  from_name: z.string().default('').describe('主体对象本地化名称（随 lang）'),
  to_name: z.string().default('').describe('客体对象本地化名称（随 lang）'),
  type: z.string().describe('语料类型'),
  asp_angle: z.number().optional(),
  occurred_at_ts: z.number().optional(),
  in_out: z.string().optional(),
  start_days: z.number().optional(),
  start_days_desc: z.string().optional(),
  remain_days: z.number().optional(),
  remain_days_desc: z.string().optional(),
  jx_type: z.string().optional(),
  tip: z.string().optional(),
  title: z.string().describe('星象标题'),
  content: z.string().describe('语料内容'),
});

// ImpactInfo schema (运势语料对维度的影响倾向)
export const ImpactInfoSchema = z.object({
  key: z.string().describe('维度 key，如 love/study'),
  cn_name: z.string().describe('维度本地化名'),
  trend: z.string().describe('up | down'),
});

// ScopeInterpretVo schema (运势语料，含 impact_info)
export const ScopeInterpretVoSchema = z.object({
  chartType: z.string().describe('星盘类型'),
  from_cn: z.string().describe('主体对象中文名'),
  to_cn: z.string().describe('客体对象中文名'),
  from_en: z.string().describe('主体对象英文名'),
  to_en: z.string().describe('客体对象英文名'),
  from_name: z.string().default('').describe('主体对象本地化名称（随 lang）'),
  to_name: z.string().default('').describe('客体对象本地化名称（随 lang）'),
  type: z.string().describe('语料类型'),
  in_out: z.string().optional(),
  occurred_at_ts: z.number().optional(),
  start_days: z.number().optional(),
  start_days_desc: z.string().optional(),
  remain_days: z.number().optional(),
  remain_days_desc: z.string().optional(),
  total_span_days: z.number().optional(),
  jx_type: z.string().optional(),
  tip: z.string().optional(),
  title: z.string().describe('星象标题'),
  content: z.string().describe('语料内容'),
  impact_info: z.array(ImpactInfoSchema).default([]),
});

// AstroDataVo schema
export const AstroDataVoSchema = z.object({
  sign: z.array(ChartSignVoSchema).default([]).describe('星座信息'),
  planet: z.array(PlanetVoSchema).default([]).describe('行星信息'),
  house: z.array(HouseVoSchema).default([]).describe('宫位信息'),
  attribute: AttributeVoSchema.optional(),
  planet_second: z.array(PlanetVoSchema).optional(),
  corpus: z.array(CorpusVoSchema).optional(),
  svg: z.string().optional(),
  firdaria: z.record(z.string(), z.any()).optional(),
  smalllimit: z.record(z.string(), z.any()).optional(),
  param: z.record(z.string(), z.any()).optional(),
  extra: z.record(z.string(), z.any()).optional(),
});

// Ziwei related schemas

// TransformInfo schema
export const TransformInfoSchema = z.object({
  mutagen_type: z.string().describe('四化星类型'),
  transform_type: z.string().describe('四化星变换类型'),
});

// Star schema
export const StarSchema = z.object({
  name: z.string().describe('星曜名称'),
  type: z.string().describe('星曜类型'),
  brightness: z.string().optional(),
});

// StarWithMutagen schema
export const StarWithMutagenSchema = z.object({
  name: z.string().describe('星曜名称'),
  type: z.string().describe('星曜类型'),
  brightness: z.string().optional(),
  transform_types: z.array(TransformInfoSchema).default([]).describe('四化星变换类型'),
});

// PalaceMutagenItem schema
export const PalaceMutagenItemSchema = z.object({
  star_name: z.string().describe('星曜名称'),
  palace_index: z.number().gte(0).lte(11).describe('宫位索引'),
  mutagen_type: z.string().describe('四化星类型'),
});

// NatalPalace schema
export const NatalPalaceSchema = z.object({
  index: z.number().gte(0).lte(11),
  name: z.string().describe('宫位名称'),
  heavenly_stem: z.string().describe('宫位天干'),
  earthly_branch: z.string().describe('宫位地支'),
  major_stars: z.array(StarWithMutagenSchema).default([]),
  minor_stars: z.array(StarWithMutagenSchema).default([]),
  adj_stars: z.array(StarSchema).default([]),
  life_12_star: z.string().describe('长生十二神'),
  spirit_stars: z.array(z.string()).default([]),
  range_start: z.number().optional(),
  range_end: z.number().optional(),
  in_range: z.boolean().default(false),
  decadal: z.array(z.number()).default([]),
  mutagen_infos: z.array(PalaceMutagenItemSchema).default([]),
});

// HoroscopePalace schema
export const HoroscopePalaceSchema = z.object({
  index: z.number().gte(0).lte(11),
  name: z.string().describe('宫位名称'),
  spirit_stars: z.array(z.string()).default([]),
  dynamic_stars: z.array(z.string()).default([]),
});

// NatalHoroscope schema
export const NatalHoroscopeSchema = z.object({
  mutagen_stars: z.record(z.string(), z.string()).default({}),
  palaces: z.array(NatalPalaceSchema).describe('本命宫位列表'),
});

// Horoscope schema
export const HoroscopeSchema = z.object({
  mutagen_stars: z.record(z.string(), z.string()).default({}),
  palaces: z.array(HoroscopePalaceSchema).default([]),
});

// Pattern schema
export const PatternSchema = z.object({
  name: z.string().describe('格局名称'),
  description: z.string().describe('格局描述'),
});

// ZiweiNatalVo schema
export const ZiweiNatalVoSchema = z.object({
  gender: z.string().describe('性别'),
  birth_date: z.string().describe('出生日期时间'),
  solar_date: z.string().describe('真太阳时'),
  lunar_date: z.string().describe('农历日期'),
  lunar_ganzhi: z.string().describe('农历四柱'),
  solar_term_ganzhi: z.string().describe('节气四柱'),
  zodiac: z.string().describe('生肖'),
  five_elements_class: z.string().describe('五行局'),
  natal_palace_idx: z.number().describe('命宫'),
  body_palace_idx: z.number().describe('身宫'),
  soul_lord: z.string().describe('命主'),
  body_lord: z.string().describe('身主'),
  birth_year_doujun: z.string().describe('子年斗君'),
  natal: NatalHoroscopeSchema.describe('本命运限数据'),
  patterns: z.array(PatternSchema).default([]).describe('命盘格局列表'),
});

// ZiweiChartVo schema
export const ZiweiChartVoSchema = ZiweiNatalVoSchema.merge(
  z.object({
    current_year_doujun: z.string().describe('流年斗君'),
    decadal: HoroscopeSchema.optional(),
    yearly: HoroscopeSchema.optional(),
    monthly: HoroscopeSchema.optional(),
    daily: HoroscopeSchema.optional(),
    hourly: HoroscopeSchema.optional(),
  })
);

// StarInterpretation schema
export const StarInterpretationSchema = z.object({
  star_name: z.string().describe('星耀名称'),
  palace_name: z.string().describe('宫位名称'),
  interpretation: z.string().describe('解读内容'),
});

// ZiweiDetailVo schema
export const ZiweiDetailVoSchema = ZiweiChartVoSchema.merge(
  z.object({
    natal_star_interps: z.array(StarInterpretationSchema).default([]),
    decadal_star_interps: z.array(StarInterpretationSchema).default([]),
    yearly_star_interps: z.array(StarInterpretationSchema).default([]),
    monthly_star_interps: z.array(StarInterpretationSchema).default([]),
    daily_star_interps: z.array(StarInterpretationSchema).default([]),
    hourly_star_interps: z.array(StarInterpretationSchema).default([]),
  })
);

// Bazi related schemas

// PillarInfo schema
export const PillarInfoSchema = z.object({
  type: z.string().describe('四柱类型'),
  tg: z.string().describe('天干'),
  dz: z.string().describe('地支'),
  gan_shen: z.string().describe('干神'),
  gan_shen_short: z.string().describe('干神简称'),
  zhi_shen: z.array(z.string()).default([]).describe('支神'),
  zhi_shen_short: z.array(z.string()).default([]).describe('支神简称'),
  cang_gan_wx: z.array(z.string()).default([]).describe('藏干五行'),
  cang_gan_zs: z.array(z.string()).default([]).describe('藏干支神'),
  na_yin: z.string().describe('纳音'),
  kong_wang: z.string().describe('空亡'),
  di_shi: z.string().describe('地势'),
  zi_zuo: z.string().describe('自坐'),
  shen_sha: z.array(z.string()).default([]).describe('神煞'),
});

// FlowInfo schema
export const FlowInfoSchema = z.object({
  type: z.string().describe('四柱类型'),
  key: z.string().describe('流盘关键字'),
  sub_key: z.string().optional(),
  tg: z.string().describe('天干'),
  tg_shen_sha: z.string().describe('天干神煞'),
  dz: z.string().describe('地支'),
  dz_shen_sha: z.string().describe('地支神煞'),
  is_current: z.boolean().describe('是否为当前时段'),
});

// WxInfo schema
export const WxInfoSchema = z.object({
  wx: z.string().describe('五行'),
  is_day_master: z.boolean().describe('是否为日主'),
  ratio: z.number().describe('比例'),
  shi_shen: z.array(z.string()).default([]).describe('十神'),
});

// BaziNatalVO schema
export const BaziNatalVOSchema = z.object({
  birth_dt: z.string().describe('出生时间'),
  birth_solar_dt: z.string().describe('真太阳时'),
  birth_solar_term: z.string().describe('出生节气'),
  tg_chong_ke: z.array(z.string()).default([]).describe('天干冲克'),
  dz_chong_ke: z.array(z.string()).default([]).describe('地支冲克'),
  pillars: z.array(PillarInfoSchema).describe('四柱信息'),
  flow_start_dt: z.string().describe('大运开始时间'),
  flow_decadal: z.array(FlowInfoSchema).default([]).describe('大运信息'),
  wang_xiang: z.array(z.string()).default([]).describe('旺相囚死'),
});

// BaziFlowVO schema
export const BaziFlowVOSchema = z.object({
  target_dt: z.string().describe('目标日期时间'),
  pillars: z.array(PillarInfoSchema).default([]),
  flow_start_dt: z.string().describe('大运开始时间'),
  flow_decadal: z.array(FlowInfoSchema).default([]),
  flow_year: z.array(FlowInfoSchema).default([]),
  flow_month: z.array(FlowInfoSchema).default([]),
  flow_day: z.array(FlowInfoSchema).default([]),
  flow_hour: z.array(FlowInfoSchema).default([]),
  tg_chong_ke: z.array(z.string()).default([]),
  dz_chong_ke: z.array(z.string()).default([]),
  flow_tg_chong_ke: z.array(z.string()).default([]),
  flow_dz_chong_ke: z.array(z.string()).default([]),
});

// BaziSummaryVO schema
export const BaziSummaryVOSchema = z.object({
  general_desc: z.string().describe('总体描述'),
  wx_info: z.array(WxInfoSchema).default([]).describe('五行信息'),
  yin_yang: z.string().describe('阴阳属性'),
  yin_yang_desc: z.string().describe('阴阳属性描述'),
  qiang_ruo: z.string().describe('强弱属性'),
  qiang_ruo_desc: z.string().describe('强弱属性描述'),
  ge_ju: z.string().describe('格局'),
  ge_ju_desc: z.string().describe('格局描述'),
  xi_yong_shen: z.array(z.string()).default([]).describe('喜用五行'),
  ji_yong_shen: z.array(z.string()).default([]).describe('忌用五行'),
  lucky_info: z.record(z.string(), z.string()).default({}).describe('幸运信息'),
  qi_he_partner: z.string().describe('契合伴侣信息'),
  qi_he_partner_desc: z.string().describe('契合伴侣描述'),
});

// BaziMatchVO schema
export const BaziMatchVOSchema = z.object({
  your_natal: BaziNatalVOSchema.describe('你的八字命盘'),
  other_natal: BaziNatalVOSchema.describe('对方八字命盘'),
  interpretation: z.string().describe('合盘解读'),
});

// Scope related schemas

// ScopeTotalVo schema
export const ScopeTotalVoSchema = z.object({
  label: z.string().describe('标签'),
  val: z.number().describe('运势分数 0-100'),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  tips: z.string().optional(),
});

// ScopeInfoVo schema
export const ScopeInfoVoSchema = z.object({
  label: z.string().describe('标签'),
  icon: z.string().describe('图标URL'),
  color: z.string().describe('颜色值'),
  val: z.number().describe('运势分数'),
  content: z.string().describe('运势内容'),
});

// LuckInfoVo schema
export const LuckInfoVoSchema = z.object({
  label: z.string().describe('标签'),
  val: z.string().describe('值'),
  icon: z.string().describe('图标URL'),
});

// SignScopeVo schema
export const SignScopeVoSchema = z.object({
  sign_name: z.string().default('').describe('星座英文名'),
  sign_icon: z.string().default('').describe('星座图标URL'),
});

// CommentVo schema
export const CommentVoSchema = z.object({
  prefer: z.string().default('').describe('运势偏好'),
  avoid: z.string().default('').describe('运势避免'),
  summary: z.string().default('').describe('运势总结'),
});

// ScopeRespVo schema
export const ScopeRespVoSchema = z.object({
  scope_total: ScopeTotalVoSchema.optional(),
  scope_info: z.array(ScopeInfoVoSchema).default([]),
  luck_info: z.array(LuckInfoVoSchema).default([]),
  sign_info: SignScopeVoSchema.optional(),
  comment: CommentVoSchema.optional(),
  corpus: z.array(ScopeInterpretVoSchema).default([]).describe('运势语料'),
});

// Report related schemas

// AstroReportVo schema
export const AstroReportVoSchema = z.object({
  type: z.string().default('Romantic').describe('报告类型'),
  serial_no: z.string().optional(),
  qry_date: z.string().optional(),
  status: z.string().optional(),
  content: z.string().optional(),
});

// Event related schemas

// AstroEventVo schema
export const AstroEventVoSchema = z.object({
  chart_type: z.string().describe('星盘类型'),
  asp_type: z.string().describe('星象类型'),
  from_obj: z.string().describe('源星体'),
  to_obj: z.string().describe('目标星体'),
  event_type: z.string().optional().describe('星象事件类型 In/Out'),
  occurred_at: z.string().describe('时间字符串'),
});

// Sign related schemas

// SignExplainVo schema
export const SignExplainVoSchema = z.object({
  label: z.string().describe('标签'),
  pl: z.string().describe('行星中文名'),
  sign: z.string().describe('星座中文名'),
  tag: z.string().describe('标签类型'),
  tag_img: z.string().describe('标签图片URL'),
  summary: z.any().describe('详细描述'),
});

// MySignRespVo schema
export const MySignRespVoSchema = z.object({
  hidden_skill: z.string().describe('隐藏技能'),
  matched_signs: z.string().describe('匹配的星座'),
  luck_info: z.array(LuckInfoVoSchema).default([]),
  scope_prefer: z.string().describe('运势偏好'),
  scope_avoid: z.string().describe('运势避免'),
  scope_summary: z.string().describe('运势总结'),
  sign_explains: z.array(SignExplainVoSchema).default([]).describe('行星星座解释列表'),
});

// SignInfoVo schema
export const SignInfoVoSchema = z.object({
  tag: z.string().optional(),
  label: z.string().optional(),
  info: z.string().optional(),
});

// SignVo schema
export const SignVoSchema = z.object({
  id: z.number().describe('星座ID'),
  name: z.string().describe('星座名称'),
  en_name: z.string().describe('星座英文名称'),
  attr: z.string().optional(),
  img_url: z.string().optional(),
  rec_img_url: z.string().optional(),
  circle_img_url: z.string().optional(),
  date: z.string().optional(),
  details: z.array(SignInfoVoSchema).optional(),
});

// SignCompatVo schema
export const SignCompatVoSchema = z.object({
  from_sign_name: z.string().optional(),
  from_img_url: z.string().optional(),
  to_sign_name: z.string().optional(),
  to_img_url: z.string().optional(),
  score: z.number().describe('打分'),
  comment: z.string().describe('评语'),
  male_desc: z.string().describe('男-女描述'),
  female_desc: z.string().describe('女-男描述'),
});

// Naks related schemas

// NaksInfo schema
export const NaksInfoSchema = z.object({
  idx: z.number().describe('星宿ID'),
  name: z.string().describe('星宿名称'),
  user_id: z.string().optional(),
});

// NaksSection schema
export const NaksSectionSchema = z.object({
  title: z.string().describe('段落标题'),
  content: z.string().describe('段落内容'),
});

// NaksRelationComments schema
export const NaksRelationCommentsSchema = z.object({
  description: z.string().describe('关系描述'),
  comments: z.array(NaksSectionSchema).default([]),
});

// NaksRelation schema
export const NaksRelationSchema = z.object({
  other_naks: NaksInfoSchema.describe('目标星宿'),
  relation_type: z.string().describe('关系类型'),
  is_reverse: z.boolean().describe('是否为反向关系'),
  comments: NaksRelationCommentsSchema.optional(),
});

// NaksVo schema
export const NaksVoSchema = z.object({
  natal_naks_info: NaksInfoSchema.describe('本命星宿信息'),
  daily_naks_info: NaksInfoSchema.describe('值日星宿信息'),
  others_natal_relation: z.array(NaksRelationSchema).default([]),
  others_daily_relation: z.array(NaksRelationSchema).default([]),
  natal_interps: z.array(NaksSectionSchema).default([]),
  daily_interps: z.array(NaksSectionSchema).default([]),
  analysis_time: z.string().optional(),
});

// Type definitions
export type SignGuardian = z.infer<typeof SignGuardianSchema>;
export type SignPlanetArray = z.infer<typeof SignPlanetArraySchema>;
export type ChartSignVo = z.infer<typeof ChartSignVoSchema>;
export type PlanetAllowDegree = z.infer<typeof PlanetAllowDegreeSchema>;
export type PlanetSignInfo = z.infer<typeof PlanetSignInfoSchema>;
export type PlanetVo = z.infer<typeof PlanetVoSchema>;
export type HouseSignInfo = z.infer<typeof HouseSignInfoSchema>;
export type MainPlanet = z.infer<typeof MainPlanetSchema>;
export type HousePlanetArray = z.infer<typeof HousePlanetArraySchema>;
export type HouseVo = z.infer<typeof HouseVoSchema>;
export type AttributePlanet = z.infer<typeof AttributePlanetSchema>;
export type AttributeVo = z.infer<typeof AttributeVoSchema>;
export type CorpusVo = z.infer<typeof CorpusVoSchema>;
export type ImpactInfo = z.infer<typeof ImpactInfoSchema>;
export type ScopeInterpretVo = z.infer<typeof ScopeInterpretVoSchema>;
export type AstroDataVo = z.infer<typeof AstroDataVoSchema>;
export type TransformInfo = z.infer<typeof TransformInfoSchema>;
export type Star = z.infer<typeof StarSchema>;
export type StarWithMutagen = z.infer<typeof StarWithMutagenSchema>;
export type PalaceMutagenItem = z.infer<typeof PalaceMutagenItemSchema>;
export type NatalPalace = z.infer<typeof NatalPalaceSchema>;
export type HoroscopePalace = z.infer<typeof HoroscopePalaceSchema>;
export type NatalHoroscope = z.infer<typeof NatalHoroscopeSchema>;
export type Horoscope = z.infer<typeof HoroscopeSchema>;
export type Pattern = z.infer<typeof PatternSchema>;
export type ZiweiNatalVo = z.infer<typeof ZiweiNatalVoSchema>;
export type ZiweiChartVo = z.infer<typeof ZiweiChartVoSchema>;
export type StarInterpretation = z.infer<typeof StarInterpretationSchema>;
export type ZiweiDetailVo = z.infer<typeof ZiweiDetailVoSchema>;
export type PillarInfo = z.infer<typeof PillarInfoSchema>;
export type FlowInfo = z.infer<typeof FlowInfoSchema>;
export type WxInfo = z.infer<typeof WxInfoSchema>;
export type BaziNatalVO = z.infer<typeof BaziNatalVOSchema>;
export type BaziFlowVO = z.infer<typeof BaziFlowVOSchema>;
export type BaziSummaryVO = z.infer<typeof BaziSummaryVOSchema>;
export type BaziMatchVO = z.infer<typeof BaziMatchVOSchema>;
export type ScopeTotalVo = z.infer<typeof ScopeTotalVoSchema>;
export type ScopeInfoVo = z.infer<typeof ScopeInfoVoSchema>;
export type LuckInfoVo = z.infer<typeof LuckInfoVoSchema>;
export type SignScopeVo = z.infer<typeof SignScopeVoSchema>;
export type CommentVo = z.infer<typeof CommentVoSchema>;
export type ScopeRespVo = z.infer<typeof ScopeRespVoSchema>;
export type AstroReportVo = z.infer<typeof AstroReportVoSchema>;
export type AstroEventVo = z.infer<typeof AstroEventVoSchema>;
export type SignExplainVo = z.infer<typeof SignExplainVoSchema>;
export type MySignRespVo = z.infer<typeof MySignRespVoSchema>;
export type SignInfoVo = z.infer<typeof SignInfoVoSchema>;
export type SignVo = z.infer<typeof SignVoSchema>;
export type SignCompatVo = z.infer<typeof SignCompatVoSchema>;
export type NaksInfo = z.infer<typeof NaksInfoSchema>;
export type NaksSection = z.infer<typeof NaksSectionSchema>;
export type NaksRelationComments = z.infer<typeof NaksRelationCommentsSchema>;
export type NaksRelation = z.infer<typeof NaksRelationSchema>;
export type NaksVo = z.infer<typeof NaksVoSchema>;
