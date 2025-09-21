import { ComplianceStatus } from '../ComplianceStatus';

export default function ComplianceStatusExample() {
  // todo: remove mock functionality
  const complianceItems = [
    {
      id: "kyc",
      name: "KYC Compliance",
      status: "compliant" as const,
      score: 95,
      lastChecked: new Date(Date.now() - 1000 * 60 * 60 * 2),
      description: "Customer identity verification and documentation complete"
    },
    {
      id: "aml",
      name: "Anti-Money Laundering",
      status: "warning" as const,
      score: 78,
      lastChecked: new Date(Date.now() - 1000 * 60 * 30),
      description: "Transaction monitoring active, some patterns require review"
    },
    {
      id: "gdpr",
      name: "GDPR Compliance",
      status: "compliant" as const,
      score: 92,
      lastChecked: new Date(Date.now() - 1000 * 60 * 60 * 6),
      description: "Data protection and privacy controls implemented"
    },
    {
      id: "psd2",
      name: "PSD2 Compliance",
      status: "pending" as const,
      score: 65,
      lastChecked: new Date(Date.now() - 1000 * 60 * 60 * 12),
      description: "Strong customer authentication implementation in progress"
    }
  ];

  return (
    <div className="p-8 max-w-4xl">
      <h3 className="text-lg font-semibold mb-6">Compliance Status</h3>
      <ComplianceStatus items={complianceItems} overallScore={85} />
    </div>
  );
}