const fetch = require('node-fetch');

async function testPetCRUD() {
  try {
    // First login to get token
    console.log('🔐 Logging in...');
    const loginResponse = await fetch('http://localhost:5000/api/v1/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@petcare.com', password: 'password123' })
    });
    
    const loginResult = await loginResponse.json();
    const token = loginResult.token;
    console.log('✅ Login successful');

    // Test getting all pets
    console.log('\n📋 Getting all pets...');
    const getPetsResponse = await fetch('http://localhost:5000/api/v1/pets/records/all');
    const petsResult = await getPetsResponse.json();
    console.log(`Found ${petsResult.total} pets`);

    if (petsResult.records.length > 0) {
      const testPet = petsResult.records[0];
      console.log(`\n✏️ Testing update on pet: ${testPet.name}`);
      
      // Test update
      const updateResponse = await fetch(`http://localhost:5000/api/v1/pets/update/${testPet._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: testPet.name + ' (Updated)' })
      });
      
      const updateResult = await updateResponse.json();
      if (updateResponse.ok) {
        console.log('✅ Pet updated successfully');
      } else {
        console.log('❌ Update failed:', updateResult.message);
      }
    }

  } catch (error) {
    console.error('🚨 Error:', error.message);
  }
}

testPetCRUD();