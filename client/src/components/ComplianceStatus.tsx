import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, AlertCircle, Clock, XCircle } from "lucide-react";

interface ComplianceItem {
  id: string;
  name: string;
  status: "compliant" | "warning" | "pending" | "non-compliant";
  score: number;
  lastChecked: Date;
  description: string;
}

interface ComplianceStatusProps {
  items: ComplianceItem[];
  overallScore: number;
}

export function ComplianceStatus({ items, overallScore }: ComplianceStatusProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "compliant":
        return { 
          icon: CheckCircle2, 
          color: "text-green-500", 
          variant: "default" as const,
          label: "Compliant"
        };
      case "warning":
        return { 
          icon: AlertCircle, 
          color: "text-yellow-500", 
          variant: "outline" as const,
          label: "Warning"
        };
      case "pending":
        return { 
          icon: Clock, 
          color: "text-blue-500", 
          variant: "secondary" as const,
          label: "Pending"
        };
      case "non-compliant":
        return { 
          icon: XCircle, 
          color: "text-red-500", 
          variant: "destructive" as const,
          label: "Non-Compliant"
        };
      default:
        return { 
          icon: Clock, 
          color: "text-gray-500", 
          variant: "secondary" as const,
          label: "Unknown"
        };
    }
  };

  const getOverallStatus = (score: number) => {
    if (score >= 95) return "Excellent";
    if (score >= 85) return "Good";
    if (score >= 70) return "Needs Attention";
    return "Critical";
  };

  const getScoreColor = (score: number) => {
    if (score >= 95) return "text-green-600";
    if (score >= 85) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card data-testid="compliance-status">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Regulatory Compliance</CardTitle>
          <div className="text-right">
            <div className={`text-2xl font-bold ${getScoreColor(overallScore)}`} data-testid="overall-score">
              {overallScore}%
            </div>
            <div className="text-sm text-muted-foreground">
              {getOverallStatus(overallScore)}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={overallScore} className="h-3" />
        
        <div className="space-y-3">
          {items.map((item) => {
            const config = getStatusConfig(item.status);
            const StatusIcon = config.icon;
            
            return (
              <div 
                key={item.id} 
                className="flex items-center justify-between p-3 rounded-lg border"
                data-testid={`compliance-item-${item.id}`}
              >
                <div className="flex items-start gap-3">
                  <StatusIcon size={20} className={config.color} />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{item.name}</h4>
                      <Badge variant={config.variant}>
                        {config.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Last checked: {item.lastChecked.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${getScoreColor(item.score)}`}>
                    {item.score}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}