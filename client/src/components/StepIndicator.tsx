interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
        <div key={step} className="flex items-center">
          <div className="relative">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold text-sm transition-all ${
              step === currentStep
                ? "bg-primary border-primary text-primary-foreground"
                : step < currentStep
                ? "bg-primary/20 border-primary text-primary"
                : "bg-background border-border text-muted-foreground"
            }`}
            >
              {step < currentStep ? (
                <Check className="w-5 h-5" />
              ) : (
                step
              )}
            </div>
            {step === currentStep && (
              <img
                src="/Vector.png"
                alt="Car"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-8 h-8 object-contain car-animated"
              />
            )}
          </div>
          {step < totalSteps && (
            <div
              className={`w-12 h-0.5 transition-all ${
                step < currentStep ? "bg-primary" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
import { Check } from "lucide-react";
