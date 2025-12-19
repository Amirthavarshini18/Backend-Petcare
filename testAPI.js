const fetch = require('node-fetch');

async function testAddPet() {
  try {
    const testPet = {
      petId: "TEST001",
      name: "Test Pet",
      type: "Dog",
      age: "2",
      breed: "Test Breed"
    };

    console.log('🧪 Testing API with data:', testPet);

    const response = await fetch('http://localhost:5000/api/v1/pets/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testPet)
    });

    const result = await response.json();
    
    console.log('📊 Response status:', response.status);
    console.log('📋 Response data:', result);

    if (response.ok) {
      console.log('✅ Pet added successfully to database');
    } else {
      console.log('❌ Failed to add pet:', result.message);
    }

  } catch (error) {
    console.error('🚨 Network error:', error.message);
  }
}

testAddPet();