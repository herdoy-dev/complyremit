"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Stepper } from "@/components/onboard/stepper";
import { StepCompanyDetails } from "@/components/onboard/step-company-details";
import { StepQuestionnaire } from "@/components/onboard/step-questionnaire";
import { StepDocuments } from "@/components/onboard/step-documents";
import { StepReview } from "@/components/onboard/step-review";
import {
  defaultOnboardData,
  type OnboardFormData,
} from "@/schemas/onboard.schema";

const stepVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 24 : -24,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -24 : 24,
    opacity: 0,
  }),
};

export default function OnboardPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<OnboardFormData>(defaultOnboardData);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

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
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
      {/* Left sidebar stepper */}
      <div className="shrink-0 lg:w-56">
        <div className="rounded-xl border bg-background p-5 shadow-sm">
          <Stepper currentStep={step} />
        </div>
      </div>

      {/* Right content area */}
      <div className="min-w-0 flex-1">
        <div className="rounded-xl border bg-background p-6 shadow-sm sm:p-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {step === 0 && (
                <StepCompanyDetails
                  data={formData.companyDetails}
                  onChange={(companyDetails) =>
                    setFormData((prev) => ({ ...prev, companyDetails }))
                  }
                  onNext={() => goTo(1)}
                />
              )}

              {step === 1 && (
                <StepQuestionnaire
                  data={formData.questionnaire}
                  onChange={(questionnaire) =>
                    setFormData((prev) => ({ ...prev, questionnaire }))
                  }
                  onNext={() => goTo(2)}
                  onBack={() => goTo(0)}
                />
              )}

              {step === 2 && (
                <StepDocuments
                  data={formData.documents}
                  onChange={(documents) =>
                    setFormData((prev) => ({ ...prev, documents }))
                  }
                  onNext={() => goTo(3)}
                  onBack={() => goTo(1)}
                />
              )}

              {step === 3 && (
                <StepReview
                  data={formData}
                  onBack={() => goTo(2)}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
