import * as yup from "yup";

export const companyDetailsSchema = yup.object({
  companyName: yup.string().required("Company name is required"),
  registrationNumber: yup.string().required("Registration number is required"),
  country: yup.string().required("Country is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  postalCode: yup.string().required("Postal code is required"),
  phoneNumber: yup.string().required("Phone number is required"),
  website: yup.string().url("Must be a valid URL").optional(),
});

export type CompanyDetailsData = yup.InferType<typeof companyDetailsSchema>;

export const questionnaireSchema = yup.object({
  businessType: yup.string().required("Business type is required"),
  industry: yup.string().required("Industry is required"),
  expectedMonthlyVolume: yup
    .string()
    .required("Expected monthly volume is required"),
  sourceOfFunds: yup.string().required("Source of funds is required"),
  purposeOfAccount: yup.string().required("Purpose of account is required"),
});

export type QuestionnaireData = yup.InferType<typeof questionnaireSchema>;

export const documentsSchema = yup.object({
  certificateOfIncorporation: yup
    .mixed<File>()
    .required("Certificate of incorporation is required"),
  proofOfAddress: yup.mixed<File>().required("Proof of address is required"),
  directorId: yup.mixed<File>().required("Director ID is required"),
});

export type DocumentsData = yup.InferType<typeof documentsSchema>;

export type OnboardFormData = {
  companyDetails: CompanyDetailsData;
  questionnaire: QuestionnaireData;
  documents: {
    certificateOfIncorporation: File | null;
    proofOfAddress: File | null;
    directorId: File | null;
  };
};

export const defaultOnboardData: OnboardFormData = {
  companyDetails: {
    companyName: "",
    registrationNumber: "",
    country: "",
    address: "",
    city: "",
    postalCode: "",
    phoneNumber: "",
    website: "",
  },
  questionnaire: {
    businessType: "",
    industry: "",
    expectedMonthlyVolume: "",
    sourceOfFunds: "",
    purposeOfAccount: "",
  },
  documents: {
    certificateOfIncorporation: null,
    proofOfAddress: null,
    directorId: null,
  },
};
