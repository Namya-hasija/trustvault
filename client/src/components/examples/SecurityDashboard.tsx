import { SecurityDashboard } from '../SecurityDashboard';
import { Shield, Activity, Users, AlertTriangle } from 'lucide-react';

export default function SecurityDashboardExample() {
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

  return (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-6">Security Dashboard</h3>
      <SecurityDashboard 
        overallSecurity={87}
        metrics={mockMetrics}
        recentAlerts={3}
        onViewDetails={() => console.log('View details clicked')}
      />
    </div>
  );
}