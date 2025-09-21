// Test script to create sample data and test AI fraud detection
const baseUrl = 'http://localhost:5000';

async function createSampleData() {
  console.log('Creating sample transaction data...');
  
  let userId = 'demo-user';
  
  // Create a demo user first
  try {
    const userResponse = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'demo-user',
        password: 'password123',
        email: 'demo@example.com',
        fullName: 'Demo User'
      })
    });
    
    if (userResponse.ok) {
      const userData = await userResponse.json();
      userId = userData.id;  // Use the actual generated UUID
      console.log('Demo user created successfully with ID:', userId);
    }
  } catch (error) {
    console.log('Demo user might already exist, continuing...');
  }

  // Test fraud detection with a normal transaction
  const normalTransaction = {
    userId: userId,
    amount: 150.00,
    merchant: 'Amazon',
    location: 'Seattle, WA',
    paymentMethod: 'Credit Card',
    timestamp: new Date()
  };

  try {
    const response1 = await fetch(`${baseUrl}/api/transactions/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(normalTransaction)
    });
    
    const result1 = await response1.json();
    console.log('Normal transaction result:', result1);
  } catch (error) {
    console.error('Error with normal transaction:', error);
  }

  // Test fraud detection with a suspicious transaction
  const suspiciousTransaction = {
    userId: userId,
    amount: 9999.99,
    merchant: 'Unknown Crypto Exchange',
    location: 'Unknown Location',
    paymentMethod: 'Wire Transfer',
    timestamp: new Date()
  };

  try {
    const response2 = await fetch(`${baseUrl}/api/transactions/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(suspiciousTransaction)
    });
    
    const result2 = await response2.json();
    console.log('Suspicious transaction result:', result2);
  } catch (error) {
    console.error('Error with suspicious transaction:', error);
  }

  // Test compliance analysis
  try {
    const complianceResponse = await fetch(`${baseUrl}/api/compliance/analyze/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    
    const complianceResult = await complianceResponse.json();
    console.log('Compliance analysis result:', complianceResult);
  } catch (error) {
    console.error('Error with compliance analysis:', error);
  }

  // Create sample wallet assets
  const cryptoAssets = [
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      balance: '0.5',
      usdValue: '22500.00',
      network: 'Bitcoin'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      balance: '10.0',
      usdValue: '18000.00',
      network: 'Ethereum'
    }
  ];

  for (const asset of cryptoAssets) {
    try {
      const assetResponse = await fetch(`${baseUrl}/api/wallet/${userId}/assets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(asset)
      });
      
      if (assetResponse.ok) {
        console.log(`Created ${asset.symbol} asset`);
      }
    } catch (error) {
      console.error(`Error creating ${asset.symbol} asset:`, error);
    }
  }

  console.log('Sample data creation complete!');
}

createSampleData();