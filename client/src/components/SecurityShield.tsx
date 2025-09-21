import { Shield, ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SecurityShieldProps {
  level: "high" | "medium" | "low" | "critical";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const shieldConfig = {
  high: {
    icon: ShieldCheck,
    label: "Secure",
    variant: "default" as const,
    color: "text-green-500",
  },
  medium: {
    icon: Shield,
    label: "Protected",
    variant: "secondary" as const,
    color: "text-blue-500",
  },
  low: {
    icon: ShieldAlert,
    label: "Alert",
    variant: "outline" as const,
    color: "text-yellow-500",
  },
  critical: {
    icon: ShieldX,
    label: "Risk",
    variant: "destructive" as const,
    color: "text-red-500",
  },
};

export function SecurityShield({ level, size = "md", showLabel = false }: SecurityShieldProps) {
  const config = shieldConfig[level];
  const Icon = config.icon;
  
  const iconSize = size === "sm" ? 16 : size === "lg" ? 24 : 20;

  if (showLabel) {
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon size={14} />
        {config.label}
      </Badge>
    );
  }

  return <Icon size={iconSize} className={config.color} data-testid={`shield-${level}`} />;
}