"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FileText, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import type { OnboardFormData } from "@/schemas/onboard.schema";

interface ReviewRowProps {
  label: string;
  value: string;
}

function ReviewRow({ label, value }: ReviewRowProps) {
  return (
    <div className="flex justify-between gap-4 py-2 text-sm">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value || "\u2014"}</span>
    </div>
  );
}

interface StepReviewProps {
  data: OnboardFormData;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function StepReview({
  data,
  onBack,
  onSubmit,
  isSubmitting,
}: StepReviewProps) {
  const { companyDetails, questionnaire, documents } = data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Review & Submit</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Please review your information before submitting.
        </p>
      </div>

      <div className="space-y-1 rounded-lg border bg-muted/30 p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Company Details
        </h3>
        <ReviewRow label="Company Name" value={companyDetails.companyName} />
        <ReviewRow
          label="Registration No."
          value={companyDetails.registrationNumber}
        />
        <ReviewRow label="Country" value={companyDetails.country} />
        <ReviewRow label="Address" value={companyDetails.address} />
        <ReviewRow
          label="City / Postal Code"
          value={`${companyDetails.city}, ${companyDetails.postalCode}`}
        />
        <ReviewRow label="Phone" value={companyDetails.phoneNumber} />
        {companyDetails.website && (
          <ReviewRow label="Website" value={companyDetails.website} />
        )}
      </div>

      <div className="space-y-1 rounded-lg border bg-muted/30 p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Questionnaire
        </h3>
        <ReviewRow label="Business Type" value={questionnaire.businessType} />
        <ReviewRow label="Industry" value={questionnaire.industry} />
        <ReviewRow
          label="Monthly Volume"
          value={questionnaire.expectedMonthlyVolume}
        />
        <ReviewRow label="Source of Funds" value={questionnaire.sourceOfFunds} />
        <ReviewRow
          label="Purpose of Account"
          value={questionnaire.purposeOfAccount}
        />
      </div>

      <div className="space-y-1 rounded-lg border bg-muted/30 p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Documents
        </h3>
        {[
          {
            label: "Certificate of Incorporation",
            file: documents.certificateOfIncorporation,
          },
          { label: "Proof of Address", file: documents.proofOfAddress },
          { label: "Director ID", file: documents.directorId },
        ].map(({ label, file }) => (
          <div key={label} className="flex items-center gap-3 py-2 text-sm">
            <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="text-muted-foreground">{label}:</span>
            <span className="font-medium">
              {file ? (
                <span className="flex items-center gap-1.5">
                  {file.name}
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                </span>
              ) : (
                <span className="text-muted-foreground/60">Not uploaded</span>
              )}
            </span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex justify-between pt-2">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
      </div>
    </div>
  );
}
