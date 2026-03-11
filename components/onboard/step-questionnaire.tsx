"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { QuestionnaireData } from "@/schemas/onboard.schema";

const businessTypes = [
  "Sole Proprietorship",
  "Partnership",
  "Limited Liability Company (LLC)",
  "Corporation",
  "Non-Profit",
  "Trust",
  "Other",
];

const industries = [
  "Financial Services",
  "Technology",
  "E-Commerce",
  "Import/Export",
  "Real Estate",
  "Healthcare",
  "Manufacturing",
  "Consulting",
  "Retail",
  "Other",
];

const monthlyVolumes = [
  "Less than $10,000",
  "$10,000 - $50,000",
  "$50,000 - $100,000",
  "$100,000 - $500,000",
  "$500,000 - $1,000,000",
  "More than $1,000,000",
];

interface StepQuestionnaireProps {
  data: QuestionnaireData;
  onChange: (data: QuestionnaireData) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepQuestionnaire({
  data,
  onChange,
  onNext,
  onBack,
}: StepQuestionnaireProps) {
  const updateField = (field: keyof QuestionnaireData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Questionnaire</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Help us understand your business better.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="businessType">Business Type</Label>
          <Select
            value={data.businessType}
            onValueChange={(value) => updateField("businessType", value)}
          >
            <SelectTrigger id="businessType" className="w-full">
              <SelectValue placeholder="Select business type" />
            </SelectTrigger>
            <SelectContent>
              {businessTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">Industry</Label>
          <Select
            value={data.industry}
            onValueChange={(value) => updateField("industry", value)}
          >
            <SelectTrigger id="industry" className="w-full">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((ind) => (
                <SelectItem key={ind} value={ind}>
                  {ind}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="expectedMonthlyVolume">
            Expected Monthly Transaction Volume
          </Label>
          <Select
            value={data.expectedMonthlyVolume}
            onValueChange={(value) =>
              updateField("expectedMonthlyVolume", value)
            }
          >
            <SelectTrigger id="expectedMonthlyVolume" className="w-full">
              <SelectValue placeholder="Select volume range" />
            </SelectTrigger>
            <SelectContent>
              {monthlyVolumes.map((vol) => (
                <SelectItem key={vol} value={vol}>
                  {vol}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="sourceOfFunds">Source of Funds</Label>
          <Textarea
            id="sourceOfFunds"
            placeholder="Describe the primary source of funds for your business..."
            value={data.sourceOfFunds}
            onChange={(e) => updateField("sourceOfFunds", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="purposeOfAccount">Purpose of Account</Label>
          <Textarea
            id="purposeOfAccount"
            placeholder="Describe why you need this account and how you plan to use it..."
            value={data.purposeOfAccount}
            onChange={(e) => updateField("purposeOfAccount", e.target.value)}
            required
          />
        </div>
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
