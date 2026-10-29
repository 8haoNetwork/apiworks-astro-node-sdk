import axios, { AxiosInstance } from 'axios';
import { z } from 'zod';
import {
  ApiRespSchema,
  // Request schemas
  SinglePointQry, SinglePointQrySchema,
  DoublePointQry, DoublePointQrySchema,
  SpTransitDateQry, SpTransitDateQrySchema,
  DpTransitDateQry, DpTransitDateQrySchema,
  SignQry, SignQrySchema,
  ScopeQryReq, ScopeQryReqSchema,
  ZiweiNatalQry, ZiweiNatalQrySchema,
  ZiweiQry, ZiweiQrySchema,
  NaksQry, NaksQrySchema,
  BaziNatalQry, BaziNatalQrySchema,
  BaziFlowQry, BaziFlowQrySchema,
  BaziMatchQry, BaziMatchQrySchema,
  QimenQry, QimenQrySchema,
  LiurenQry, LiurenQrySchema,
  QizhengNatalQry, QizhengNatalQrySchema,
  QizhengQry, QizhengQrySchema,
  QizhengComparisonQry, QizhengComparisonQrySchema,
  RomanticCreateQry, RomanticCreateQrySchema,
  TogetherCreateQry, TogetherCreateQrySchema,
  WeeklyScopeCreateQry, WeeklyScopeCreateQrySchema,
  YearlyScopeCreateQry, YearlyScopeCreateQrySchema,
  WealthCreateQry, WealthCreateQrySchema,
  // Response schemas
  AstroDataVo, AstroDataVoSchema,
  AstroEventVo, AstroEventVoSchema,
  AstroReportVo, AstroReportVoSchema,
  BaziFlowVO, BaziFlowVOSchema,
  BaziMatchVO, BaziMatchVOSchema,
  BaziNatalVO, BaziNatalVOSchema,
  BaziSummaryVO, BaziSummaryVOSchema,
  MySignRespVo, MySignRespVoSchema,
  NaksVo, NaksVoSchema,
  QimenResultVo, QimenResultVoSchema,
  LiurenResultVo, LiurenResultVoSchema,
  QizhengNatalVo, QizhengNatalVoSchema,
  QizhengChartVo, QizhengChartVoSchema,
  QizhengComparisonVo, QizhengComparisonVoSchema,
  QizhengSpiritStarCatalogVo, QizhengSpiritStarCatalogVoSchema,
  ScopeRespVo, ScopeRespVoSchema,
  SignCompatVo, SignCompatVoSchema,
  SignVo, SignVoSchema,
  ZiweiChartVo, ZiweiChartVoSchema,
  ZiweiDetailVo, ZiweiDetailVoSchema,
  ZiweiNatalVo, ZiweiNatalVoSchema
} from './models';

// Default base URL
export const DEFAULT_BASE_URL = 'https://cloud.apiworks.com/open/astro';

// ApiResp type
export type ApiResp<T> = {
  code: number;
  msg?: string;
  data?: T;
  exe_time: number;
};

/**
 * Client for ApiWorks 星盘 API.
 * 
 * Usage:
 *   const client = new AstroCloudClient({ app_id: 'your-app-id', app_key: 'your-app-key' });
 *   const natal = await client.chart_natal({ birth_dt: '1990-08-14 12:00:00', tz: 8, longitude: 116.4, latitude: 39.9 });
 */
export class AstroCloudClient {
  private axiosInstance: AxiosInstance;
  private baseUrl: string;

  constructor({
    app_id,
    app_key,
    base_url = DEFAULT_BASE_URL,
    timeout = 30000,
    headers = {}
  }: {
    app_id: string;
    app_key: string;
    base_url?: string;
    timeout?: number;
    headers?: Record<string, string>;
  }) {
    this.baseUrl = base_url.replace(/\/$/, '');
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      timeout,
      headers: {
        'Content-Type': 'application/json',
        'X-App-Id': app_id,
        'X-App-Key': app_key,
        ...headers
      }
    });
  }

  /**
   * Send a request to the API
   */
  private async request<T extends z.ZodTypeAny>(
    method: string,
    path: string,
    schema: T,
    data?: any,
    params?: Record<string, any>
  ): Promise<ApiResp<z.infer<T>>> {
    const response = await this.axiosInstance.request({
      method,
      url: path,
      data,
      params
    });

    const apiRespSchema = ApiRespSchema(schema);
    return apiRespSchema.parse(response.data);
  }

  // ----- Chart: single point -----

  /**
   * POST /chart/natal - Natal chart
   */
  async chart_natal(qry: SinglePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SinglePointQrySchema.parse(qry);
    return this.request('POST', '/chart/natal', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/current - Current sky chart
   */
  async chart_current(qry: SinglePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SinglePointQrySchema.parse(qry);
    return this.request('POST', '/chart/current', AstroDataVoSchema, validatedQry);
  }

  // ----- Chart: double point -----

  /**
   * POST /chart/transit - Transit chart
   */
  async chart_transit(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/transit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/comparison - Comparison chart
   */
  async chart_comparison(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/comparison', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/composite - Composite chart
   */
  async chart_composite(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/composite', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/timesMidPoint - Midpoint chart
   */
  async chart_times_mid_point(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/timesMidPoint', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/marks - Marks (Ma Ke) chart
   */
  async chart_marks(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/marks', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/lunarReturn - Lunar return chart
   */
  async chart_lunar_return(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/lunarReturn', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/solarReturn - Solar return chart
   */
  async chart_solar_return(qry: DoublePointQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DoublePointQrySchema.parse(qry);
    return this.request('POST', '/chart/solarReturn', AstroDataVoSchema, validatedQry);
  }

  // ----- Chart: single point + transit date -----

  /**
   * POST /chart/tripleLimit - Triple limit chart
   */
  async chart_triple_limit(qry: SpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/tripleLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/secondaryLimit - Secondary progression chart
   */
  async chart_secondary_limit(qry: SpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/secondaryLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/firdaria - Firdaria chart
   */
  async chart_firdaria(qry: SpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/firdaria', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/smallLimit - Small limit chart
   */
  async chart_small_limit(qry: SpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/smallLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/solarArc - Solar arc chart
   */
  async chart_solar_arc(qry: SpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = SpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/solarArc', AstroDataVoSchema, validatedQry);
  }

  // ----- Chart: double point + transit date -----

  /**
   * POST /chart/composeTripleLimit
   */
  async chart_compose_triple_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/composeTripleLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/composeSecLimit
   */
  async chart_compose_sec_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/composeSecLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/marksTripleLimit
   */
  async chart_marks_triple_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/marksTripleLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/marksSecLimit
   */
  async chart_marks_sec_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/marksSecLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/tmpTripleLimit
   */
  async chart_tmp_triple_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/tmpTripleLimit', AstroDataVoSchema, validatedQry);
  }

  /**
   * POST /chart/tmpSecLimit
   */
  async chart_tmp_sec_limit(qry: DpTransitDateQry): Promise<ApiResp<AstroDataVo>> {
    const validatedQry = DpTransitDateQrySchema.parse(qry);
    return this.request('POST', '/chart/tmpSecLimit', AstroDataVoSchema, validatedQry);
  }

  // ----- Sign -----

  /**
   * POST /mySign/{uid} - My sign (requires birth point body)
   */
  async my_sign(uid: string, qry: SignQry): Promise<ApiResp<MySignRespVo>> {
    const validatedQry = SignQrySchema.parse(qry);
    return this.request('POST', `/mySign/${uid}`, MySignRespVoSchema, validatedQry);
  }

  /**
   * GET /signs - List all signs. Optional lang query (zh-Hans/zh-Hant/en).
   */
  async signs_list(lang?: string): Promise<ApiResp<SignVo[]>> {
    const params = lang ? { lang } : undefined;
    return this.request('GET', '/signs', z.array(SignVoSchema), undefined, params);
  }

  /**
   * GET /signs/{sign_id} - Sign detail. Optional lang query.
   */
  async sign_info(sign_id: string, lang?: string): Promise<ApiResp<SignVo>> {
    const params = lang ? { lang } : undefined;
    return this.request('GET', `/signs/${sign_id}`, SignVoSchema, undefined, params);
  }

  /**
   * GET /signs/{sign_id}/compat - Sign compatibility. Optional lang query.
   */
  async sign_compat(sign_id: string, lang?: string): Promise<ApiResp<Record<string, SignCompatVo[]>>> {
    const params = lang ? { lang } : undefined;
    return this.request(
      'GET',
      `/signs/${sign_id}/compat`,
      z.record(z.string(), z.array(SignCompatVoSchema)),
      undefined,
      params
    );
  }

  // ----- Scope -----

  /**
   * POST /scope/day/{uid} - Daily scope
   */
  async scope_day(uid: string, qry: ScopeQryReq): Promise<ApiResp<ScopeRespVo>> {
    const validatedQry = ScopeQryReqSchema.parse(qry);
    return this.request('POST', `/scope/day/${uid}`, ScopeRespVoSchema, validatedQry);
  }

  /**
   * POST /scope/week/{uid} - Weekly scope
   */
  async scope_week(uid: string, qry: ScopeQryReq): Promise<ApiResp<ScopeRespVo>> {
    const validatedQry = ScopeQryReqSchema.parse(qry);
    return this.request('POST', `/scope/week/${uid}`, ScopeRespVoSchema, validatedQry);
  }

  /**
   * POST /scope/month/{uid} - Monthly scope
   */
  async scope_month(uid: string, qry: ScopeQryReq): Promise<ApiResp<ScopeRespVo>> {
    const validatedQry = ScopeQryReqSchema.parse(qry);
    return this.request('POST', `/scope/month/${uid}`, ScopeRespVoSchema, validatedQry);
  }

  /**
   * POST /scope/year/{uid} - Yearly scope
   */
  async scope_year(uid: string, qry: ScopeQryReq): Promise<ApiResp<ScopeRespVo>> {
    const validatedQry = ScopeQryReqSchema.parse(qry);
    return this.request('POST', `/scope/year/${uid}`, ScopeRespVoSchema, validatedQry);
  }

  // ----- Event -----

  /**
   * POST /event/transit - Transit events
   */
  async event_transit(qry: ScopeQryReq): Promise<ApiResp<AstroEventVo>> {
    const validatedQry = ScopeQryReqSchema.parse(qry);
    return this.request('POST', '/event/transit', AstroEventVoSchema, validatedQry);
  }

  // ----- Ziwei -----

  /**
   * POST /ziwei/natal - Ziwei natal chart
   */
  async ziwei_natal(qry: ZiweiNatalQry): Promise<ApiResp<ZiweiNatalVo>> {
    const validatedQry = ZiweiNatalQrySchema.parse(qry);
    return this.request('POST', '/ziwei/natal', ZiweiNatalVoSchema, validatedQry);
  }

  /**
   * POST /ziwei/chart - Ziwei chart with limits
   */
  async ziwei_chart(qry: ZiweiQry): Promise<ApiResp<ZiweiChartVo>> {
    const validatedQry = ZiweiQrySchema.parse(qry);
    return this.request('POST', '/ziwei/chart', ZiweiChartVoSchema, validatedQry);
  }

  /**
   * POST /ziwei/detail - Ziwei chart with interpretation
   */
  async ziwei_detail(qry: ZiweiQry): Promise<ApiResp<ZiweiDetailVo>> {
    const validatedQry = ZiweiQrySchema.parse(qry);
    return this.request('POST', '/ziwei/detail', ZiweiDetailVoSchema, validatedQry);
  }

  // ----- Naks -----

  /**
   * POST /naks/relations - Naks (27 nakshatra) relations
   */
  async naks_relations(qry: NaksQry): Promise<ApiResp<NaksVo>> {
    const validatedQry = NaksQrySchema.parse(qry);
    return this.request('POST', '/naks/relations', NaksVoSchema, validatedQry);
  }

  // ----- Bazi -----

  /**
   * POST /bazi/natal - Bazi natal chart
   */
  async bazi_natal(qry: BaziNatalQry): Promise<ApiResp<BaziNatalVO>> {
    const validatedQry = BaziNatalQrySchema.parse(qry);
    return this.request('POST', '/bazi/natal', BaziNatalVOSchema, validatedQry);
  }

  /**
   * POST /bazi/flow - Bazi flow chart
   */
  async bazi_flow(qry: BaziFlowQry): Promise<ApiResp<BaziFlowVO>> {
    const validatedQry = BaziFlowQrySchema.parse(qry);
    return this.request('POST', '/bazi/flow', BaziFlowVOSchema, validatedQry);
  }

  /**
   * POST /bazi/match - Bazi match (two persons)
   */
  async bazi_match(qry: BaziMatchQry): Promise<ApiResp<BaziMatchVO>> {
    const validatedQry = BaziMatchQrySchema.parse(qry);
    return this.request('POST', '/bazi/match', BaziMatchVOSchema, validatedQry);
  }

  /**
   * POST /bazi/summary - Bazi summary
   */
  async bazi_summary(qry: BaziNatalQry): Promise<ApiResp<BaziSummaryVO>> {
    const validatedQry = BaziNatalQrySchema.parse(qry);
    return this.request('POST', '/bazi/summary', BaziSummaryVOSchema, validatedQry);
  }

  // ----- Sanshi: Qimen / Liuren -----

  /**
   * POST /qimen - 奇门遁甲排盘
   */
  async qimen(qry: QimenQry): Promise<ApiResp<QimenResultVo>> {
    const validatedQry = QimenQrySchema.parse(qry);
    return this.request('POST', '/qimen', QimenResultVoSchema, validatedQry);
  }

  /**
   * POST /liuren - 大六壬 / 金口诀排盘
   */
  async liuren(qry: LiurenQry): Promise<ApiResp<LiurenResultVo>> {
    const validatedQry = LiurenQrySchema.parse(qry);
    return this.request('POST', '/liuren', LiurenResultVoSchema, validatedQry);
  }

  // ----- Qizheng (七政四余 / 政余) -----

  /**
   * POST /zhengyu/natal - 七政四余本命盘
   */
  async zhengyu_natal(qry: QizhengNatalQry): Promise<ApiResp<QizhengNatalVo>> {
    const validatedQry = QizhengNatalQrySchema.parse(qry);
    return this.request('POST', '/zhengyu/natal', QizhengNatalVoSchema, validatedQry);
  }

  /**
   * POST /zhengyu/chart - 七政四余排盘（本命+行运）
   */
  async zhengyu_chart(qry: QizhengQry): Promise<ApiResp<QizhengChartVo>> {
    const validatedQry = QizhengQrySchema.parse(qry);
    return this.request('POST', '/zhengyu/chart', QizhengChartVoSchema, validatedQry);
  }

  /**
   * POST /zhengyu/comparison - 七政四余比较盘
   */
  async zhengyu_comparison(qry: QizhengComparisonQry): Promise<ApiResp<QizhengComparisonVo>> {
    const validatedQry = QizhengComparisonQrySchema.parse(qry);
    return this.request('POST', '/zhengyu/comparison', QizhengComparisonVoSchema, validatedQry);
  }

  /**
   * GET /zhengyu/spirit-stars/catalog - 神煞目录
   */
  async zhengyu_spirit_stars_catalog(lang?: string): Promise<ApiResp<QizhengSpiritStarCatalogVo>> {
    const params = lang ? { lang } : undefined;
    return this.request(
      'GET',
      '/zhengyu/spirit-stars/catalog',
      QizhengSpiritStarCatalogVoSchema,
      undefined,
      params
    );
  }

  // ----- Report -----

  /**
   * POST /report/romantic - Romantic (peach blossom) report
   */
  async report_romantic(qry: RomanticCreateQry): Promise<ApiResp<AstroReportVo>> {
    const validatedQry = RomanticCreateQrySchema.parse(qry);
    return this.request('POST', '/report/romantic', AstroReportVoSchema, validatedQry);
  }

  /**
   * POST /report/weeklyScope - Weekly scope report
   */
  async report_weekly_scope(qry: WeeklyScopeCreateQry): Promise<ApiResp<AstroReportVo>> {
    const validatedQry = WeeklyScopeCreateQrySchema.parse(qry);
    return this.request('POST', '/report/weeklyScope', AstroReportVoSchema, validatedQry);
  }

  /**
   * POST /report/yearlyScope - Yearly scope report
   */
  async report_yearly_scope(qry: YearlyScopeCreateQry): Promise<ApiResp<AstroReportVo>> {
    const validatedQry = YearlyScopeCreateQrySchema.parse(qry);
    return this.request('POST', '/report/yearlyScope', AstroReportVoSchema, validatedQry);
  }

  /**
   * POST /report/together - Together (synastry) report
   */
  async report_together(qry: TogetherCreateQry): Promise<ApiResp<AstroReportVo>> {
    const validatedQry = TogetherCreateQrySchema.parse(qry);
    return this.request('POST', '/report/together', AstroReportVoSchema, validatedQry);
  }

  /**
   * POST /report/wealth - Wealth report
   */
  async report_wealth(qry: WealthCreateQry): Promise<ApiResp<AstroReportVo>> {
    const validatedQry = WealthCreateQrySchema.parse(qry);
    return this.request('POST', '/report/wealth', AstroReportVoSchema, validatedQry);
  }

  /**
   * GET /report/{uid}/{serial_no} - Get report JSON
   */
  async report_get(uid: string, serial_no: string): Promise<ApiResp<AstroReportVo>> {
    return this.request('GET', `/report/${uid}/${serial_no}`, AstroReportVoSchema);
  }

  /**
   * GET /report/{uid}/{serial_no}/html - Get report HTML (returns string)
   */
  async report_get_html(uid: string, serial_no: string): Promise<string> {
    const response = await this.axiosInstance.get(`/report/${uid}/${serial_no}/html`);
    return response.data;
  }
}
