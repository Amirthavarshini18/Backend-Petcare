const fetch = require('node-fetch');

async function testAPI() {
  try {
    console.log('🧪 Testing pets API...');
    
    const response = await fetch('http://localhost:5000/api/v1/pets/records/all');
    const result = await response.json();
    
    console.log('📊 Response:', result);
    console.log(`📋 Found ${result.total} pets`);
    
    if (result.records && result.records.length > 0) {
      console.log('🐾 Pets:');
      result.records.forEach(pet => {
        console.log(`- ${pet.name} (${pet.type}) - ID: ${pet._id}`);
      });
    }
    
  } catch (error) {
    console.error('🚨 Error:', error.message);
  }
}

testAPI();