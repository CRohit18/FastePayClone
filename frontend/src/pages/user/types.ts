import * as yup from "yup";

export type UserRecord = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  projects: string[];
  budget: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type UserFormValues = {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  securePin: string;
  projects: string[];
  budget: string[];
};

export const projectOptions = [
  "Project Alpha",
  "Project Beacon",
  "Project Celeste",
  "Project Delta",
];

export const budgetOptions = [
  "10K - 50K",
  "50K - 100K",
  "100K - 250K",
  "250K+",
];

export const defaultUserFormValues: UserFormValues = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  securePin: "",
  projects: [],
  budget: [],
};

export const getUserValidationSchema = (mode: "create" | "edit") =>
  yup.object({
    fullName: yup.string().required("Full name is required."),
    email: yup
      .string()
      .email("Invalid email address")
      .required("Email is required."),
    mobile: yup.string().required("Mobile number is required."),
    password:
      mode === "create"
        ? yup
            .string()
            .required("Password is required.")
            .min(6, "Password must be at least 6 characters")
        : yup
            .string()
            .notRequired()
            .test(
              "password-length",
              "Password must be at least 6 characters",
              (value) => !value || value.length >= 6,
            ),
    securePin:
      mode === "create"
        ? yup
            .string()
            .required("Secure Pin is required.")
            .length(4, "Secure Pin must be exactly 4 digits")
        : yup
            .string()
            .notRequired()
            .test(
              "secure-pin-length",
              "Secure Pin must be exactly 4 digits",
              (value) => !value || value.length === 4,
            ),
    projects: yup
      .array()
      .min(1, "Choose at least one project.")
      .required("Project selection is required."),
    budget: yup
      .array()
      .min(1, "Choose at least one budget range.")
      .required("Budget selection is required."),
  });
