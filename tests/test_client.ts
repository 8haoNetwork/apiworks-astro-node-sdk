import { AstroCloudClient, SinglePointQry } from '../src';

// This is a simple test to verify the client can be instantiated
// For actual testing, you would need to set up API credentials

async function testClientInstantiation() {
  try {
    // Create client with dummy credentials
    const client = new AstroCloudClient({
      app_id: 'test-app-id',
      app_key: 'test-app-key'
    });

    console.log('Client instantiated successfully');
    console.log('SDK test passed: Client can be created');

    // Test that we can create a valid request object
    const qry: SinglePointQry = {
      birth_dt: '1990-08-14 12:00:00',
      tz: 8,
      longitude: 116.4074,
      latitude: 39.9042
    };

    console.log('Request object created successfully:', qry);
    console.log('SDK test passed: Request objects can be created');

  } catch (error) {
    console.error('SDK test failed:', error);
  }
}

testClientInstantiation();
