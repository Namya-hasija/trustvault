import { RiskScore } from '../RiskScore';

export default function RiskScoreExample() {
  return (
    <div className="p-8 space-y-6 max-w-md">
      <h3 className="text-lg font-semibold">Risk Score Examples</h3>
      
      <div className="space-y-4">
        <RiskScore score={15} label="Low Risk Transaction" />
        <RiskScore score={45} label="Medium Risk Account" />
        <RiskScore score={75} label="High Risk Activity" />
        <RiskScore score={95} label="Critical Threat Detected" />
      </div>
      
      <div className="space-y-4">
        <h4 className="font-medium">Without Shield</h4>
        <RiskScore score={60} label="Custom Risk Assessment" showShield={false} />
      </div>
    </div>
  );
}