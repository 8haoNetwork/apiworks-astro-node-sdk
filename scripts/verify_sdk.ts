import { AstroCloudClient, SinglePointQry } from '../src';

async function verifySDK() {
  // Get app_id and app_key from environment variables
  const appId = process.env.APIWORKS_APP_ID;
  const appKey = process.env.APIWORKS_APP_KEY;

  if (!appId || !appKey) {
    console.error('Please set APIWORKS_APP_ID and APIWORKS_APP_KEY environment variables');
    process.exit(1);
  }

  try {
    // Create client
    const client = new AstroCloudClient({ app_id: appId, app_key: appKey });

    // Test with natal chart
    const qry: SinglePointQry = {
      birth_dt: '1990-08-14 12:00:00',
      tz: 8,
      longitude: 116.4074,
      latitude: 39.9042
    };

    console.log('Testing SDK with natal chart...');
    const resp = await client.chart_natal(qry);

    if (resp.code === 0 && resp.data) {
      console.log('验证通过，SDK 可用。');
      console.log(`Execution time: ${resp.exe_time} seconds`);
      console.log(`Data received: ${Object.keys(resp.data).length} keys`);
    } else {
      console.error('验证失败，返回码：', resp.code);
      console.error('错误信息：', resp.msg);
      process.exit(1);
    }
  } catch (error) {
    console.error('验证失败，发生错误：', error);
    process.exit(1);
  }
}

// Run verification
verifySDK();
