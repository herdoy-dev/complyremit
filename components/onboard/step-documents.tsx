"use client";

import { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OnboardFormData } from "@/schemas/onboard.schema";

interface FileUploadProps {
  label: string;
  description: string;
  file: File | null;
  onSelect: (file: File | null) => void;
  accept?: string;
}

function FileUpload({
  label,
  description,
  file,
  onSelect,
  accept = ".pdf,.jpg,.jpeg,.png",
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <p className="text-xs text-muted-foreground">{description}</p>
      {file ? (
        <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 transition-colors">
          <FileText className="h-5 w-5 shrink-0 text-primary" />
          <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex w-full flex-col items-center gap-2 rounded-lg border-2 border-dashed px-6 py-8 text-center transition-all",
            "hover:border-primary/40 hover:bg-muted/50"
          )}
        >
          <Upload className="h-6 w-6 text-muted-foreground" />
          <span className="text-sm font-medium">Click to upload</span>
          <span className="text-xs text-muted-foreground">
            PDF, JPG or PNG (max 10MB)
          </span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const selected = e.target.files?.[0] ?? null;
          onSelect(selected);
          e.target.value = "";
        }}
      />
    </div>
  );
}

interface StepDocumentsProps {
  data: OnboardFormData["documents"];
  onChange: (data: OnboardFormData["documents"]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepDocuments({
  data,
  onChange,
  onNext,
  onBack,
}: StepDocumentsProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Company Documents</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload required documents for verification.
        </p>
      </div>

      <div className="space-y-6">
        <FileUpload
          label="Certificate of Incorporation"
          description="Official document proving company registration."
          file={data.certificateOfIncorporation}
          onSelect={(file) =>
            onChange({ ...data, certificateOfIncorporation: file })
          }
        />

        <FileUpload
          label="Proof of Address"
          description="Utility bill or bank statement (less than 3 months old)."
          file={data.proofOfAddress}
          onSelect={(file) => onChange({ ...data, proofOfAddress: file })}
        />

        <FileUpload
          label="Director ID"
          description="Government-issued ID of the company director."
          file={data.directorId}
          onSelect={(file) => onChange({ ...data, directorId: file })}
        />
      </div>

      <div className="flex justify-between pt-2">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button type="submit">
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
