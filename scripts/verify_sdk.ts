/// <reference types="node" />
import {
  AstroCloudClient,
  SinglePointQry,
  QizhengNatalQry,
  QizhengQry,
  QizhengComparisonQry,
} from '../src';

function checkOk(label: string, resp: { code: number; msg?: string; data?: unknown }) {
  if (resp.code !== 0 || !resp.data) {
    console.error(`${label} 验证失败，返回码：`, resp.code);
    console.error('错误信息：', resp.msg);
    process.exit(1);
  }
}

async function verifyChartNatal(client: AstroCloudClient) {
  const qry: SinglePointQry = {
    birth_dt: '1990-08-14 12:00:00',
    tz: 8,
    longitude: 116.4074,
    latitude: 39.9042,
  };

  console.log('调用 chart_natal（本命盘）...');
  const resp = await client.chart_natal(qry);
  checkOk('chart_natal', resp);
  console.log(`  Execution time: ${resp.exe_time} seconds`);
  console.log(`  Data keys: ${Object.keys(resp.data!).length}`);
}

async function verifyZhengyu(client: AstroCloudClient) {
  const birth = '1973-09-05 05:48:31';
  const natalQry: QizhengNatalQry = {
    birth_dt: birth,
    tz: 8,
    gender: 'male',
    longitude: 116.39,
    latitude: 39.91,
  };

  console.log('调用 zhengyu_natal（七政四余本命盘）...');
  const natalResp = await client.zhengyu_natal(natalQry);
  checkOk('zhengyu_natal', natalResp);
  const natal = natalResp.data!;
  console.log(
    `  stars=${natal.stars.length}, palaces=${natal.palaces.length}, aspects=${natal.aspects.length}`
  );

  console.log('调用 zhengyu_chart（七政四余排盘）...');
  const chartQry: QizhengQry = {
    birth_dt: birth,
    tz: 8,
    gender: 'male',
    longitude: 116.39,
    latitude: 39.91,
    target_dt: '2026-08-28 12:00:00',
  };
  const chartResp = await client.zhengyu_chart(chartQry);
  checkOk('zhengyu_chart', chartResp);
  const chart = chartResp.data!;
  console.log(
    `  target_dt=${chart.target_dt}, flow_stars=${chart.flow_stars.length}, limit_years=${chart.limit_years.length}`
  );

  console.log('调用 zhengyu_comparison（七政四余比较盘）...');
  const cmpQry: QizhengComparisonQry = {
    user_list: [
      { birth_dt: birth, tz: 8, gender: 'male', longitude: 116.39, latitude: 39.91 },
      {
        birth_dt: '2000-06-15 12:00:00',
        tz: 8,
        gender: 'female',
        longitude: 116.39,
        latitude: 39.91,
      },
    ],
  };
  const cmpResp = await client.zhengyu_comparison(cmpQry);
  checkOk('zhengyu_comparison', cmpResp);
  const cmp = cmpResp.data!;
  console.log(
    `  other_birth_dt=${cmp.other_birth_dt}, flow_stars=${cmp.flow_stars.length}, flow_aspects=${cmp.flow_aspects.length}`
  );
}

async function verifySDK() {
  const appId = process.env.APIWORKS_APP_ID;
  const appKey = process.env.APIWORKS_APP_KEY;

  if (!appId || !appKey) {
    console.error('Please set APIWORKS_APP_ID and APIWORKS_APP_KEY environment variables');
    process.exit(1);
  }

  try {
    const client = new AstroCloudClient({ app_id: appId, app_key: appKey });
    await verifyChartNatal(client);
    await verifyZhengyu(client);
    console.log('验证通过，SDK 可用（含政余）。');
  } catch (error) {
    console.error('验证失败，发生错误：', error);
    process.exit(1);
  }
}

verifySDK();
