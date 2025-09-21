import { SecurityShield } from '../SecurityShield';

export default function SecurityShieldExample() {
  return (
    <div className="p-8 space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Security Shield Icons</h3>
        <div className="flex items-center gap-4">
          <SecurityShield level="high" />
          <SecurityShield level="medium" />
          <SecurityShield level="low" />
          <SecurityShield level="critical" />
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">With Labels</h3>
        <div className="flex items-center gap-4">
          <SecurityShield level="high" showLabel />
          <SecurityShield level="medium" showLabel />
          <SecurityShield level="low" showLabel />
          <SecurityShield level="critical" showLabel />
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Different Sizes</h3>
        <div className="flex items-center gap-4">
          <SecurityShield level="high" size="sm" />
          <SecurityShield level="high" size="md" />
          <SecurityShield level="high" size="lg" />
        </div>
      </div>
    </div>
  );
}