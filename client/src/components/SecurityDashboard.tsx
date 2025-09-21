import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SecurityShield } from "./SecurityShield";
import { RiskScore } from "./RiskScore";
import { 
  Shield, 
  Activity, 
  Users, 
  AlertTriangle,
  TrendingUp,
  Eye
} from "lucide-react";

interface SecurityMetric {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "stable";
  icon: any;
  color: string;
}

interface SecurityDashboardProps {
  overallSecurity: number;
  metrics: SecurityMetric[];
  recentAlerts: number;
  onViewDetails?: () => void;
}

export function SecurityDashboard({ 
  overallSecurity, 
  metrics, 
  recentAlerts,
  onViewDetails 
}: SecurityDashboardProps) {
  const getTrendIcon = (trend?: string) => {
    if (trend === "up") return <TrendingUp size={12} className="text-green-500" />;
    if (trend === "down") return <TrendingUp size={12} className="text-red-500 rotate-180" />;
    return null;
  };

  const getSecurityLevel = (score: number) => {
    if (score >= 90) return { level: "high", status: "Excellent Security" };
    if (score >= 75) return { level: "medium", status: "Good Security" };
    if (score >= 60) return { level: "low", status: "Needs Attention" };
    return { level: "critical", status: "Critical Issues" };
  };

  const securityStatus = getSecurityLevel(overallSecurity);

  return (
    <div className="space-y-6" data-testid="security-dashboard">
      {/* Overall Security Score */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <SecurityShield level={securityStatus.level as any} size="sm" />
              Security Overview
            </CardTitle>
            <Badge variant={recentAlerts > 0 ? "destructive" : "default"}>
              {recentAlerts} Active Alerts
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold" data-testid="security-score">
                  {overallSecurity}%
                </div>
                <div className="text-sm text-muted-foreground">
                  {securityStatus.status}
                </div>
              </div>
              <SecurityShield level={securityStatus.level as any} size="lg" />
            </div>
            <RiskScore score={100 - overallSecurity} label="Risk Level" showShield={false} />
          </div>
        </CardContent>
      </Card>

      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="hover-elevate" data-testid={`metric-${index}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className={`p-2 rounded-lg ${metric.color}`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold" data-testid={`metric-value-${index}`}>
                        {metric.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                  {getTrendIcon(metric.trend)}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => console.log("View full report clicked")}
              data-testid="button-full-report"
            >
              <Eye size={20} />
              <span className="text-sm">Full Report</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => console.log("Security scan clicked")}
              data-testid="button-security-scan"
            >
              <Shield size={20} />
              <span className="text-sm">Security Scan</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => console.log("View activity clicked")}
              data-testid="button-view-activity"
            >
              <Activity size={20} />
              <span className="text-sm">View Activity</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => console.log("Manage users clicked")}
              data-testid="button-manage-users"
            >
              <Users size={20} />
              <span className="text-sm">Manage Users</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}