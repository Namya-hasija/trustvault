import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SecurityShield } from "./SecurityShield";
import { RiskScore } from "./RiskScore";
import { Eye, AlertTriangle, CheckCircle2 } from "lucide-react";

interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  timestamp: Date;
  status: "approved" | "flagged" | "blocked";
  riskScore: number;
  location: string;
  paymentMethod: string;
}

interface TransactionCardProps {
  transaction: Transaction;
  onViewDetails?: (id: string) => void;
}

export function TransactionCard({ transaction, onViewDetails }: TransactionCardProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "approved":
        return { 
          variant: "default" as const, 
          icon: CheckCircle2, 
          color: "text-green-500",
          label: "Approved"
        };
      case "flagged":
        return { 
          variant: "outline" as const, 
          icon: AlertTriangle, 
          color: "text-yellow-500",
          label: "Flagged"
        };
      case "blocked":
        return { 
          variant: "destructive" as const, 
          icon: AlertTriangle, 
          color: "text-red-500",
          label: "Blocked"
        };
      default:
        return { 
          variant: "secondary" as const, 
          icon: CheckCircle2, 
          color: "text-gray-500",
          label: "Unknown"
        };
    }
  };

  const statusConfig = getStatusConfig(transaction.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Card className="hover-elevate" data-testid={`transaction-${transaction.id}`}>
      <CardContent className="p-4">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold" data-testid="merchant-name">{transaction.merchant}</h3>
                <Badge variant={statusConfig.variant} className="gap-1">
                  <StatusIcon size={12} />
                  {statusConfig.label}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Amount: <span className="font-mono font-medium">${transaction.amount.toFixed(2)}</span></p>
                <p>Location: {transaction.location}</p>
                <p>Payment: {transaction.paymentMethod}</p>
                <p>Time: {transaction.timestamp.toLocaleString()}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-mono font-bold" data-testid="transaction-amount">
                ${transaction.amount.toFixed(2)}
              </div>
            </div>
          </div>
          
          <RiskScore score={transaction.riskScore} />
          
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-muted-foreground">
              ID: <span className="font-mono">{transaction.id}</span>
            </span>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => onViewDetails?.(transaction.id)}
              className="gap-2"
              data-testid="button-view-details"
            >
              <Eye size={14} />
              Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}