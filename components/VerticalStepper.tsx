"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  label: string;
  description?: string;
}

interface VerticalStepperProps {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
}

export function VerticalStepper({
  steps,
  currentStep,
  completedSteps,
}: VerticalStepperProps) {
  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, index) => {
        const isCompleted = completedSteps.includes(step.id);
        const isCurrent = step.id === currentStep;
        const isUpcoming = step.id > currentStep && !isCompleted;

        return (
          <div key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isCompleted
                    ? "bg-primary border-primary-light text-white"
                    : isCurrent
                    ? "bg-primary border-primary-light text-white scale-110"
                    : "bg-white border-gray-300 text-gray-400"
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="text-xs font-bold">{step.id}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-0.5 h-10 mt-2 transition-colors",
                    isCompleted 
                      ? "bg-primary" 
                      : "bg-gray-200"
                  )}
                />
              )}
            </div>
            <div className="flex-1 pb-6">
              <div
                className={cn(
                  "font-semibold text-sm transition-colors",
                  isCurrent
                    ? "text-primary"
                    : isCompleted
                    ? "text-secondary"
                    : "text-gray-400"
                )}
              >
                {step.label}
              </div>
              {step.description && (
                <div className="text-xs text-gray-500 mt-0.5">
                  {step.description}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

