"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Stepper } from "@/components/onboard/stepper";
import { StepCompanyDetails } from "@/components/onboard/step-company-details";
import { StepQuestionnaire } from "@/components/onboard/step-questionnaire";
import { StepDocuments } from "@/components/onboard/step-documents";
import { StepReview } from "@/components/onboard/step-review";
import {
  defaultOnboardData,
  type OnboardFormData,
} from "@/schemas/onboard.schema";

export default function OnboardPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<OnboardFormData>(defaultOnboardData);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Application submitted successfully!");
      router.push("/");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <Stepper currentStep={step} />

      {step === 0 && (
        <StepCompanyDetails
          data={formData.companyDetails}
          onChange={(companyDetails) =>
            setFormData((prev) => ({ ...prev, companyDetails }))
          }
          onNext={() => setStep(1)}
        />
      )}

      {step === 1 && (
        <StepQuestionnaire
          data={formData.questionnaire}
          onChange={(questionnaire) =>
            setFormData((prev) => ({ ...prev, questionnaire }))
          }
          onNext={() => setStep(2)}
          onBack={() => setStep(0)}
        />
      )}

      {step === 2 && (
        <StepDocuments
          data={formData.documents}
          onChange={(documents) =>
            setFormData((prev) => ({ ...prev, documents }))
          }
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <StepReview
          data={formData}
          onBack={() => setStep(2)}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}
