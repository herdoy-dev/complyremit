"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const steps = [
  {
    label: "Company Details",
    description: "Basic company information",
  },
  {
    label: "Questionnaire",
    description: "Business & compliance info",
  },
  {
    label: "Documents",
    description: "Upload required files",
  },
  {
    label: "Review & Submit",
    description: "Confirm and submit",
  },
];

interface StepperProps {
  currentStep: number;
}

export function Stepper({ currentStep }: StepperProps) {
  return (
    <nav className="flex flex-col gap-0">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={step.label} className="flex gap-4">
            {/* Circle + Connector line */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300",
                  isCompleted &&
                    "border-primary bg-primary text-primary-foreground shadow-sm",
                  isActive &&
                    "border-primary bg-primary/10 text-primary shadow-[0_0_0_4px] shadow-primary/10",
                  !isCompleted &&
                    !isActive &&
                    "border-muted-foreground/20 bg-muted/50 text-muted-foreground/40"
                )}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 min-h-8 transition-colors duration-300",
                    index < currentStep ? "bg-primary" : "bg-muted-foreground/15"
                  )}
                />
              )}
            </div>

            {/* Label + Description */}
            <div className={cn("pb-8", isLast && "pb-0")}>
              <p
                className={cn(
                  "text-sm font-medium leading-9 transition-colors duration-300",
                  isActive && "text-foreground",
                  isCompleted && "text-foreground",
                  !isCompleted && !isActive && "text-muted-foreground/50"
                )}
              >
                {step.label}
              </p>
              <p
                className={cn(
                  "text-xs transition-colors duration-300",
                  isActive
                    ? "text-muted-foreground"
                    : "text-muted-foreground/40"
                )}
              >
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
