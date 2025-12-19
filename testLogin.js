// Use built-in fetch (Node.js 18+) or install node-fetch
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000';
const TEST_EMAIL = process.env.TEST_EMAIL || 'test@petcare.com';
const TEST_PASSWORD = process.env.TEST_PASSWORD || 'password123';

async function testLogin() {
  try {
    console.log('Testing login API...');

    const response = await fetch(`${API_BASE_URL}/api/v1/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: TEST_EMAIL,
        password: TEST_PASSWORD
      })
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.log('Login test failed - Status:', response.status);
      console.log('Error response:', errorText);
      return;
    }

    const result = await response.json();
    console.log('Login test successful');
    console.log('Token:', result.token || 'No token received');
    console.log('Response data:', result);

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('Connection refused - Is the server running on', API_BASE_URL + '?');
    } else {
      console.error('Error during login test:', error.message);
    }
  }
}

testLogin();