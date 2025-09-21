import { FraudDetectionChart } from '../FraudDetectionChart';

export default function FraudDetectionChartExample() {
  // todo: remove mock functionality
  const generateMockData = (timeframe: "24h" | "7d" | "30d") => {
    const dataPoints = timeframe === "24h" ? 24 : timeframe === "7d" ? 7 : 30;
    const data = [];
    
    for (let i = 0; i < dataPoints; i++) {
      const now = new Date();
      let timestamp;
      
      if (timeframe === "24h") {
        timestamp = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
      } else if (timeframe === "7d") {
        timestamp = new Date(now.getTime() - (6 - i) * 24 * 60 * 60 * 1000);
      } else {
        timestamp = new Date(now.getTime() - (29 - i) * 24 * 60 * 60 * 1000);
      }
      
      data.push({
        timestamp: timestamp.toISOString(),
        threats: Math.floor(Math.random() * 50) + 10,
        blocked: Math.floor(Math.random() * 30) + 5,
        flagged: Math.floor(Math.random() * 20) + 2,
      });
    }
    
    return data;
  };

  return (
    <div className="p-8 space-y-8">
      <h3 className="text-lg font-semibold">Fraud Detection Charts</h3>
      
      <div className="space-y-8">
        <div>
          <h4 className="font-medium mb-4">24 Hour View</h4>
          <FraudDetectionChart data={generateMockData("24h")} timeframe="24h" />
        </div>
        
        <div>
          <h4 className="font-medium mb-4">7 Day View</h4>
          <FraudDetectionChart data={generateMockData("7d")} timeframe="7d" />
        </div>
        
        <div>
          <h4 className="font-medium mb-4">30 Day View</h4>
          <FraudDetectionChart data={generateMockData("30d")} timeframe="30d" />
        </div>
      </div>
    </div>
  );
}