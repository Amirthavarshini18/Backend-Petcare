const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000';

async function testSignup() {
  try {
    console.log('Testing signup...');
    
    const response = await fetch(`${API_BASE_URL}/api/v1/users/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'testuser@petcare.com',
        password: 'password123',
        passwordConfirm: 'password123',
        role: 'user'
      })
    });

    const result = await response.json();
    console.log('Signup Response:', response.status, result);
    
    if (result.success) {
      console.log('✅ Signup successful');
      return result.user.email;
    } else {
      console.log('❌ Signup failed:', result.message);
      return null;
    }
  } catch (error) {
    console.error('Signup error:', error.message);
    return null;
  }
}

async function testLogin(email = 'testuser@petcare.com') {
  try {
    console.log('\nTesting login...');
    
    const response = await fetch(`${API_BASE_URL}/api/v1/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        password: 'password123'
      })
    });

    const result = await response.json();
    console.log('Login Response:', response.status, result);
    
    if (result.success) {
      console.log('✅ Login successful');
      console.log('🔗 Redirect URL:', result.redirectUrl);
      console.log('👤 User:', result.user.name);
    } else {
      console.log('❌ Login failed:', result.message);
    }
  } catch (error) {
    console.error('Login error:', error.message);
  }
}

async function runTests() {
  console.log('🧪 Starting Auth Tests...\n');
  
  const email = await testSignup();
  if (email) {
    await testLogin(email);
  } else {
    // Try with existing user
    await testLogin('test@petcare.com');
  }
}

runTests();