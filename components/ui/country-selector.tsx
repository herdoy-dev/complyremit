"use client";

import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface Country {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}

export const countries: Country[] = [
  { code: "AF", name: "Afghanistan", flag: "\u{1F1E6}\u{1F1EB}", dialCode: "+93" },
  { code: "AL", name: "Albania", flag: "\u{1F1E6}\u{1F1F1}", dialCode: "+355" },
  { code: "DZ", name: "Algeria", flag: "\u{1F1E9}\u{1F1FF}", dialCode: "+213" },
  { code: "AR", name: "Argentina", flag: "\u{1F1E6}\u{1F1F7}", dialCode: "+54" },
  { code: "AU", name: "Australia", flag: "\u{1F1E6}\u{1F1FA}", dialCode: "+61" },
  { code: "AT", name: "Austria", flag: "\u{1F1E6}\u{1F1F9}", dialCode: "+43" },
  { code: "BH", name: "Bahrain", flag: "\u{1F1E7}\u{1F1ED}", dialCode: "+973" },
  { code: "BD", name: "Bangladesh", flag: "\u{1F1E7}\u{1F1E9}", dialCode: "+880" },
  { code: "BE", name: "Belgium", flag: "\u{1F1E7}\u{1F1EA}", dialCode: "+32" },
  { code: "BR", name: "Brazil", flag: "\u{1F1E7}\u{1F1F7}", dialCode: "+55" },
  { code: "CA", name: "Canada", flag: "\u{1F1E8}\u{1F1E6}", dialCode: "+1" },
  { code: "CL", name: "Chile", flag: "\u{1F1E8}\u{1F1F1}", dialCode: "+56" },
  { code: "CN", name: "China", flag: "\u{1F1E8}\u{1F1F3}", dialCode: "+86" },
  { code: "CO", name: "Colombia", flag: "\u{1F1E8}\u{1F1F4}", dialCode: "+57" },
  { code: "HR", name: "Croatia", flag: "\u{1F1ED}\u{1F1F7}", dialCode: "+385" },
  { code: "CZ", name: "Czech Republic", flag: "\u{1F1E8}\u{1F1FF}", dialCode: "+420" },
  { code: "DK", name: "Denmark", flag: "\u{1F1E9}\u{1F1F0}", dialCode: "+45" },
  { code: "EG", name: "Egypt", flag: "\u{1F1EA}\u{1F1EC}", dialCode: "+20" },
  { code: "ET", name: "Ethiopia", flag: "\u{1F1EA}\u{1F1F9}", dialCode: "+251" },
  { code: "FI", name: "Finland", flag: "\u{1F1EB}\u{1F1EE}", dialCode: "+358" },
  { code: "FR", name: "France", flag: "\u{1F1EB}\u{1F1F7}", dialCode: "+33" },
  { code: "DE", name: "Germany", flag: "\u{1F1E9}\u{1F1EA}", dialCode: "+49" },
  { code: "GH", name: "Ghana", flag: "\u{1F1EC}\u{1F1ED}", dialCode: "+233" },
  { code: "GR", name: "Greece", flag: "\u{1F1EC}\u{1F1F7}", dialCode: "+30" },
  { code: "HK", name: "Hong Kong", flag: "\u{1F1ED}\u{1F1F0}", dialCode: "+852" },
  { code: "HU", name: "Hungary", flag: "\u{1F1ED}\u{1F1FA}", dialCode: "+36" },
  { code: "IN", name: "India", flag: "\u{1F1EE}\u{1F1F3}", dialCode: "+91" },
  { code: "ID", name: "Indonesia", flag: "\u{1F1EE}\u{1F1E9}", dialCode: "+62" },
  { code: "IE", name: "Ireland", flag: "\u{1F1EE}\u{1F1EA}", dialCode: "+353" },
  { code: "IL", name: "Israel", flag: "\u{1F1EE}\u{1F1F1}", dialCode: "+972" },
  { code: "IT", name: "Italy", flag: "\u{1F1EE}\u{1F1F9}", dialCode: "+39" },
  { code: "JP", name: "Japan", flag: "\u{1F1EF}\u{1F1F5}", dialCode: "+81" },
  { code: "JO", name: "Jordan", flag: "\u{1F1EF}\u{1F1F4}", dialCode: "+962" },
  { code: "KE", name: "Kenya", flag: "\u{1F1F0}\u{1F1EA}", dialCode: "+254" },
  { code: "KW", name: "Kuwait", flag: "\u{1F1F0}\u{1F1FC}", dialCode: "+965" },
  { code: "LB", name: "Lebanon", flag: "\u{1F1F1}\u{1F1E7}", dialCode: "+961" },
  { code: "MY", name: "Malaysia", flag: "\u{1F1F2}\u{1F1FE}", dialCode: "+60" },
  { code: "MX", name: "Mexico", flag: "\u{1F1F2}\u{1F1FD}", dialCode: "+52" },
  { code: "MA", name: "Morocco", flag: "\u{1F1F2}\u{1F1E6}", dialCode: "+212" },
  { code: "NL", name: "Netherlands", flag: "\u{1F1F3}\u{1F1F1}", dialCode: "+31" },
  { code: "NZ", name: "New Zealand", flag: "\u{1F1F3}\u{1F1FF}", dialCode: "+64" },
  { code: "NG", name: "Nigeria", flag: "\u{1F1F3}\u{1F1EC}", dialCode: "+234" },
  { code: "NO", name: "Norway", flag: "\u{1F1F3}\u{1F1F4}", dialCode: "+47" },
  { code: "OM", name: "Oman", flag: "\u{1F1F4}\u{1F1F2}", dialCode: "+968" },
  { code: "PK", name: "Pakistan", flag: "\u{1F1F5}\u{1F1F0}", dialCode: "+92" },
  { code: "PE", name: "Peru", flag: "\u{1F1F5}\u{1F1EA}", dialCode: "+51" },
  { code: "PH", name: "Philippines", flag: "\u{1F1F5}\u{1F1ED}", dialCode: "+63" },
  { code: "PL", name: "Poland", flag: "\u{1F1F5}\u{1F1F1}", dialCode: "+48" },
  { code: "PT", name: "Portugal", flag: "\u{1F1F5}\u{1F1F9}", dialCode: "+351" },
  { code: "QA", name: "Qatar", flag: "\u{1F1F6}\u{1F1E6}", dialCode: "+974" },
  { code: "RO", name: "Romania", flag: "\u{1F1F7}\u{1F1F4}", dialCode: "+40" },
  { code: "RU", name: "Russia", flag: "\u{1F1F7}\u{1F1FA}", dialCode: "+7" },
  { code: "SA", name: "Saudi Arabia", flag: "\u{1F1F8}\u{1F1E6}", dialCode: "+966" },
  { code: "SG", name: "Singapore", flag: "\u{1F1F8}\u{1F1EC}", dialCode: "+65" },
  { code: "ZA", name: "South Africa", flag: "\u{1F1FF}\u{1F1E6}", dialCode: "+27" },
  { code: "KR", name: "South Korea", flag: "\u{1F1F0}\u{1F1F7}", dialCode: "+82" },
  { code: "ES", name: "Spain", flag: "\u{1F1EA}\u{1F1F8}", dialCode: "+34" },
  { code: "LK", name: "Sri Lanka", flag: "\u{1F1F1}\u{1F1F0}", dialCode: "+94" },
  { code: "SE", name: "Sweden", flag: "\u{1F1F8}\u{1F1EA}", dialCode: "+46" },
  { code: "CH", name: "Switzerland", flag: "\u{1F1E8}\u{1F1ED}", dialCode: "+41" },
  { code: "TW", name: "Taiwan", flag: "\u{1F1F9}\u{1F1FC}", dialCode: "+886" },
  { code: "TZ", name: "Tanzania", flag: "\u{1F1F9}\u{1F1FF}", dialCode: "+255" },
  { code: "TH", name: "Thailand", flag: "\u{1F1F9}\u{1F1ED}", dialCode: "+66" },
  { code: "TR", name: "Turkey", flag: "\u{1F1F9}\u{1F1F7}", dialCode: "+90" },
  { code: "UA", name: "Ukraine", flag: "\u{1F1FA}\u{1F1E6}", dialCode: "+380" },
  { code: "AE", name: "United Arab Emirates", flag: "\u{1F1E6}\u{1F1EA}", dialCode: "+971" },
  { code: "GB", name: "United Kingdom", flag: "\u{1F1EC}\u{1F1E7}", dialCode: "+44" },
  { code: "US", name: "United States", flag: "\u{1F1FA}\u{1F1F8}", dialCode: "+1" },
  { code: "UY", name: "Uruguay", flag: "\u{1F1FA}\u{1F1FE}", dialCode: "+598" },
  { code: "VN", name: "Vietnam", flag: "\u{1F1FB}\u{1F1F3}", dialCode: "+84" },
  { code: "ZM", name: "Zambia", flag: "\u{1F1FF}\u{1F1F2}", dialCode: "+260" },
  { code: "ZW", name: "Zimbabwe", flag: "\u{1F1FF}\u{1F1FC}", dialCode: "+263" },
];

interface CountrySelectorProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
}

export function CountrySelector({
  value,
  onValueChange,
  placeholder = "Select country",
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);

  const selected = countries.find((c) => c.name === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "h-11 w-full justify-between rounded-lg border-input bg-transparent px-4 text-base font-normal shadow-xs md:text-sm",
            !selected && "text-muted-foreground"
          )}
        >
          {selected ? (
            <span className="flex items-center gap-2.5 truncate">
              <span className="text-lg leading-none">{selected.flag}</span>
              <span className="truncate">{selected.name}</span>
            </span>
          ) : (
            placeholder
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search country..." />
          <CommandList>
            <CommandEmpty>No country found.</CommandEmpty>
            <CommandGroup>
              {countries.map((country) => (
                <CommandItem
                  key={country.code}
                  value={`${country.name} ${country.code}`}
                  onSelect={() => {
                    onValueChange(country.name);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2.5"
                >
                  <span className="text-lg leading-none">{country.flag}</span>
                  <span className="flex-1 truncate">{country.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {country.dialCode}
                  </span>
                  <Check
                    className={cn(
                      "ml-1 h-4 w-4 shrink-0",
                      value === country.name ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
