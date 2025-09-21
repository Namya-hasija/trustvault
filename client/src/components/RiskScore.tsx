import { Progress } from "@/components/ui/progress";
import { SecurityShield } from "./SecurityShield";

interface RiskScoreProps {
  score: number; // 0-100
  label?: string;
  showShield?: boolean;
}

export function RiskScore({ score, label = "Risk Score", showShield = true }: RiskScoreProps) {
  const getRiskLevel = (score: number) => {
    if (score >= 90) return "critical";
    if (score >= 70) return "low";
    if (score >= 40) return "medium";
    return "high";
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-red-500";
    if (score >= 70) return "bg-yellow-500";
    if (score >= 40) return "bg-blue-500";
    return "bg-green-500";
  };

  const riskLevel = getRiskLevel(score);

  return (
    <div className="space-y-2" data-testid="risk-score">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showShield && <SecurityShield level={riskLevel} size="sm" />}
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className="text-sm text-muted-foreground" data-testid="score-value">{score}%</span>
      </div>
      <div className="relative">
        <Progress value={score} className="h-2" />
        <div 
          className={`absolute top-0 left-0 h-2 rounded-full transition-all ${getScoreColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}