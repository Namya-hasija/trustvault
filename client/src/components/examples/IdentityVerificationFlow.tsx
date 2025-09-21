import { IdentityVerificationFlow } from '../IdentityVerificationFlow';

export default function IdentityVerificationFlowExample() {
  return (
    <div className="p-8 max-w-4xl">
      <h3 className="text-lg font-semibold mb-6">Identity Verification Flow</h3>
      <IdentityVerificationFlow 
        currentStep={1}
        onStepComplete={(stepId) => console.log('Step completed:', stepId)}
      />
    </div>
  );
}