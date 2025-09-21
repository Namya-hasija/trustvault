import { IdentityVerificationFlow } from "@/components/IdentityVerificationFlow";

export default function IdentityPage() {
  return (
    <div className="p-6" data-testid="identity-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Identity Verification</h1>
        <p className="text-muted-foreground">
          Blockchain-based digital identity management
        </p>
      </div>
      
      <IdentityVerificationFlow 
        onStepComplete={(stepId) => console.log('Step completed:', stepId)}
      />
    </div>
  );
}