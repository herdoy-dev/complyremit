"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { CompanyDetailsData } from "@/schemas/onboard.schema";

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "Australia",
  "Singapore",
  "United Arab Emirates",
  "India",
  "Nigeria",
  "South Africa",
  "Brazil",
];

interface StepCompanyDetailsProps {
  data: CompanyDetailsData;
  onChange: (data: CompanyDetailsData) => void;
  onNext: () => void;
}

export function StepCompanyDetails({
  data,
  onChange,
  onNext,
}: StepCompanyDetailsProps) {
  const updateField = (field: keyof CompanyDetailsData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Company Details</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Provide your company&apos;s basic information.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name</Label>
          <Input
            id="companyName"
            placeholder="Acme Inc."
            value={data.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="registrationNumber">Registration Number</Label>
          <Input
            id="registrationNumber"
            placeholder="e.g. 12345678"
            value={data.registrationNumber}
            onChange={(e) => updateField("registrationNumber", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Select
            value={data.country}
            onValueChange={(value) => updateField("country", value)}
          >
            <SelectTrigger id="country" className="w-full">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={data.phoneNumber}
            onChange={(e) => updateField("phoneNumber", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            placeholder="123 Business St, Suite 100"
            value={data.address}
            onChange={(e) => updateField("address", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            placeholder="New York"
            value={data.city}
            onChange={(e) => updateField("city", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="postalCode">Postal Code</Label>
          <Input
            id="postalCode"
            placeholder="10001"
            value={data.postalCode}
            onChange={(e) => updateField("postalCode", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="website">
            Website <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="website"
            type="url"
            placeholder="https://example.com"
            value={data.website ?? ""}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit">
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
