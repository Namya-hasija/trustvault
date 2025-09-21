import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SecurityShield } from "./SecurityShield";
import { 
  User, 
  FileText, 
  Camera, 
  Fingerprint, 
  CheckCircle2,
  Upload,
  Eye
} from "lucide-react";

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  icon: any;
}

interface IdentityVerificationFlowProps {
  currentStep?: number;
  onStepComplete?: (stepId: string) => void;
}

export function IdentityVerificationFlow({ 
  currentStep = 0, 
  onStepComplete 
}: IdentityVerificationFlowProps) {
  const [activeStep, setActiveStep] = useState(currentStep);
  const [formData, setFormData] = useState({
    fullName: "",
    documentNumber: "",
    dateOfBirth: "",
  });

  // todo: remove mock functionality
  const verificationSteps: VerificationStep[] = [
    {
      id: "personal-info",
      title: "Personal Information",
      description: "Provide your basic identity details",
      status: activeStep > 0 ? "completed" : activeStep === 0 ? "in-progress" : "pending",
      icon: User,
    },
    {
      id: "document-upload",
      title: "Document Upload",
      description: "Upload government-issued ID",
      status: activeStep > 1 ? "completed" : activeStep === 1 ? "in-progress" : "pending",
      icon: FileText,
    },
    {
      id: "selfie-verification",
      title: "Selfie Verification",
      description: "Take a live photo for facial recognition",
      status: activeStep > 2 ? "completed" : activeStep === 2 ? "in-progress" : "pending",
      icon: Camera,
    },
    {
      id: "biometric-scan",
      title: "Biometric Authentication",
      description: "Fingerprint or voice verification",
      status: activeStep > 3 ? "completed" : activeStep === 3 ? "in-progress" : "pending",
      icon: Fingerprint,
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "completed":
        return { color: "text-green-500", variant: "default" as const };
      case "in-progress":
        return { color: "text-blue-500", variant: "secondary" as const };
      case "failed":
        return { color: "text-red-500", variant: "destructive" as const };
      default:
        return { color: "text-muted-foreground", variant: "outline" as const };
    }
  };

  const handleNext = () => {
    const currentStepId = verificationSteps[activeStep]?.id;
    if (currentStepId) {
      onStepComplete?.(currentStepId);
      setActiveStep(prev => Math.min(prev + 1, verificationSteps.length));
      console.log(`Completed step: ${currentStepId}`);
    }
  };

  const progress = ((activeStep + 1) / verificationSteps.length) * 100;

  return (
    <Card data-testid="identity-verification-flow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <SecurityShield level="high" size="sm" />
            Identity Verification
          </CardTitle>
          <Badge variant="outline">
            Step {activeStep + 1} of {verificationSteps.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Steps Overview */}
        <div className="grid gap-3">
          {verificationSteps.map((step, index) => {
            const Icon = step.icon;
            const config = getStatusConfig(step.status);
            
            return (
              <div 
                key={step.id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  index === activeStep ? 'border-primary bg-primary/5' : ''
                }`}
                data-testid={`step-${step.id}`}
              >
                <div className={`p-2 rounded-full ${
                  step.status === 'completed' ? 'bg-green-100 text-green-600' :
                  step.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <Icon size={16} />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                <Badge variant={config.variant}>
                  {step.status.replace('-', ' ')}
                </Badge>
              </div>
            );
          })}
        </div>

        {/* Current Step Form */}
        <div className="space-y-4 p-4 border rounded-lg">
          {activeStep === 0 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Personal Information</h3>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Legal Name</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                    placeholder="Enter your full legal name"
                    data-testid="input-full-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                    data-testid="input-date-of-birth"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="documentNumber">Government ID Number</Label>
                  <Input
                    id="documentNumber"
                    value={formData.documentNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, documentNumber: e.target.value }))}
                    placeholder="Driver's License, Passport, etc."
                    data-testid="input-document-number"
                  />
                </div>
              </div>
            </div>
          )}

          {activeStep === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Document Upload</h3>
              <p className="text-sm text-muted-foreground">
                Upload a clear photo of your government-issued ID (both front and back)
              </p>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload size={32} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop your document or click to browse
                </p>
                <Button variant="outline" data-testid="button-upload-document">
                  Select Files
                </Button>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Selfie Verification</h3>
              <p className="text-sm text-muted-foreground">
                Take a live selfie to verify your identity matches your document
              </p>
              <div className="border rounded-lg p-8 text-center bg-muted/10">
                <Camera size={32} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  Position your face in the frame and click to capture
                </p>
                <Button data-testid="button-take-selfie">
                  <Camera size={16} className="mr-2" />
                  Take Photo
                </Button>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Biometric Authentication</h3>
              <p className="text-sm text-muted-foreground">
                Complete final verification with biometric authentication
              </p>
              <div className="border rounded-lg p-8 text-center bg-muted/10">
                <Fingerprint size={32} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  Place your finger on the sensor or use voice verification
                </p>
                <div className="flex gap-2 justify-center">
                  <Button data-testid="button-fingerprint">
                    <Fingerprint size={16} className="mr-2" />
                    Fingerprint
                  </Button>
                  <Button variant="outline" data-testid="button-voice">
                    Voice Verification
                  </Button>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <Button 
              variant="outline" 
              disabled={activeStep === 0}
              onClick={() => setActiveStep(prev => Math.max(prev - 1, 0))}
              data-testid="button-previous"
            >
              Previous
            </Button>
            <Button 
              onClick={handleNext}
              disabled={activeStep >= verificationSteps.length}
              data-testid="button-next"
            >
              {activeStep === verificationSteps.length - 1 ? "Complete" : "Continue"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}