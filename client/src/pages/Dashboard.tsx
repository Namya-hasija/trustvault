import { SecurityDashboard } from "@/components/SecurityDashboard";
import { FraudDetectionChart } from "@/components/FraudDetectionChart";
import { TransactionCard } from "@/components/TransactionCard";
import { ComplianceStatus } from "@/components/ComplianceStatus";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Activity, Users, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  // todo: remove mock functionality
  const mockMetrics = [
    {
      label: "Active Threats",
      value: 3,
      trend: "down" as const,
      icon: AlertTriangle,
      color: "bg-red-500",
    },
    {
      label: "Protected Assets",
      value: "$2.4M",
      trend: "up" as const,
      icon: Shield,
      color: "bg-green-500",
    },
    {
      label: "Active Users",
      value: 1247,
      trend: "up" as const,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      label: "Daily Transactions",
      value: "8.2K",
      trend: "stable" as const,
      icon: Activity,
      color: "bg-purple-500",
    },
  ];

  const recentTransactions = [
    {
      id: "tx_001",
      amount: 2500.00,
      merchant: "Amazon Web Services",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: "approved" as const,
      riskScore: 15,
      location: "Seattle, WA",
      paymentMethod: "Business Credit Card"
    },
    {
      id: "tx_002", 
      amount: 15000.00,
      merchant: "Crypto Exchange Pro",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: "flagged" as const,
      riskScore: 78,
      location: "Unknown Location",
      paymentMethod: "Bank Transfer"
    },
  ];

  const fraudData = Array.from({ length: 24 }, (_, i) => {
    const now = new Date();
    const timestamp = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
    return {
      timestamp: timestamp.toISOString(),
      threats: Math.floor(Math.random() * 50) + 10,
      blocked: Math.floor(Math.random() * 30) + 5,
      flagged: Math.floor(Math.random() * 20) + 2,
    };
  });

  const complianceItems = [
    {
      id: "kyc",
      name: "KYC Compliance",
      status: "compliant" as const,
      score: 95,
      lastChecked: new Date(Date.now() - 1000 * 60 * 60 * 2),
      description: "Customer identity verification complete"
    },
    {
      id: "aml",
      name: "Anti-Money Laundering",
      status: "warning" as const,
      score: 78,
      lastChecked: new Date(Date.now() - 1000 * 60 * 30),
      description: "Some patterns require review"
    },
  ];

  return (
    <div className="p-6 space-y-8" data-testid="dashboard-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Security Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time fraud detection and compliance monitoring
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            System Operational
          </Badge>
        </div>
      </div>

      <SecurityDashboard 
        overallSecurity={87}
        metrics={mockMetrics}
        recentAlerts={3}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FraudDetectionChart data={fraudData} timeframe="24h" />
        <ComplianceStatus items={complianceItems} overallScore={85} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <Button variant="outline" size="sm" data-testid="button-view-all-transactions">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <TransactionCard 
                key={transaction.id}
                transaction={transaction}
                onViewDetails={(id) => console.log('Viewing details for transaction:', id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}