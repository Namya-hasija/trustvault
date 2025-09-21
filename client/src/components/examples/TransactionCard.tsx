import { TransactionCard } from '../TransactionCard';

export default function TransactionCardExample() {
  // todo: remove mock functionality
  const sampleTransactions = [
    {
      id: "tx_001",
      amount: 2500.00,
      merchant: "Amazon Web Services",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: "approved" as const,
      riskScore: 15,
      location: "Seattle, WA",
      paymentMethod: "Business Credit Card"
    },
    {
      id: "tx_002", 
      amount: 15000.00,
      merchant: "Crypto Exchange Pro",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: "flagged" as const,
      riskScore: 78,
      location: "Unknown Location",
      paymentMethod: "Bank Transfer"
    },
    {
      id: "tx_003",
      amount: 50000.00,
      merchant: "Suspicious Merchant LLC",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      status: "blocked" as const,
      riskScore: 95,
      location: "Unverified Location",
      paymentMethod: "Credit Card"
    }
  ];

  return (
    <div className="p-8 space-y-6 max-w-2xl">
      <h3 className="text-lg font-semibold">Transaction Cards</h3>
      
      <div className="space-y-4">
        {sampleTransactions.map((transaction) => (
          <TransactionCard 
            key={transaction.id}
            transaction={transaction}
            onViewDetails={(id) => console.log('Viewing details for transaction:', id)}
          />
        ))}
      </div>
    </div>
  );
}