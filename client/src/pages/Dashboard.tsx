import { SecurityDashboard } from "@/components/SecurityDashboard";
import { FraudDetectionChart } from "@/components/FraudDetectionChart";
import { TransactionCard } from "@/components/TransactionCard";
import { ComplianceStatus } from "@/components/ComplianceStatus";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Activity, Users, AlertTriangle, TrendingUp, Loader2 } from 'lucide-react';
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  // Use a real user ID - in a real app, this would come from authentication
  const userId = "c94061d4-4da7-495c-8948-880857b7e75b"; // The demo user ID from our test

  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ["/api/dashboard", userId],
    enabled: true,
  });

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center h-96" data-testid="dashboard-loading">
        <div className="flex items-center gap-2">
          <Loader2 className="animate-spin" />
          <span>Loading security dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 flex items-center justify-center h-96" data-testid="dashboard-error">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Unable to load dashboard</h2>
          <p className="text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  const data = dashboardData as any || {};
  const metrics = data.metrics || {
    totalAssets: 0,
    activeAlerts: 0,
    avgCompliance: 0,
    dailyTransactions: 0
  };
  const fraudData = data.fraudData || [];
  const recentTransactions = data.recentTransactions || [];
  const complianceRecords = data.complianceRecords || [];

  const securityMetrics = [
    {
      label: "Active Alerts",
      value: metrics.activeAlerts || 0,
      trend: "down" as const,
      icon: AlertTriangle,
      color: "bg-red-500",
    },
    {
      label: "Total Assets",
      value: `$${(metrics.totalAssets || 0).toLocaleString()}`,
      trend: "up" as const,
      icon: Shield,
      color: "bg-green-500",
    },
    {
      label: "Compliance Score",
      value: `${metrics.avgCompliance || 0}%`,
      trend: "stable" as const,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      label: "Daily Transactions",
      value: metrics.dailyTransactions || 0,
      trend: "stable" as const,
      icon: Activity,
      color: "bg-purple-500",
    },
  ];

  const complianceItems = complianceRecords.map((record: any) => ({
    id: record.id,
    name: record.type.toUpperCase() + " Compliance",
    status: record.status,
    score: record.score,
    lastChecked: new Date(record.lastChecked),
    description: record.description
  }));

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
        overallSecurity={metrics.avgCompliance || 87}
        metrics={securityMetrics}
        recentAlerts={metrics.activeAlerts || 0}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FraudDetectionChart data={fraudData} timeframe="24h" />
        <ComplianceStatus 
          items={complianceItems} 
          overallScore={metrics.avgCompliance || 85} 
        />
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
            {recentTransactions.map((transaction: any) => (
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