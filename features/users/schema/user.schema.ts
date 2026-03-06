import { z } from "zod";
import { TFunction } from "i18next";

const noSpecialCharsRegex = /^[a-zA-Z0-9\s]*$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export const getUserSchema = (t: TFunction) => z.object({
  fullName: z
    .string()
    .trim()
    .min(2, t("validation.name_min_length", "Name must be at least 2 characters"))
    .max(50, t("validation.name_max_length", "Name must be less than 50 characters"))
    .regex(noSpecialCharsRegex, t("validation.name_no_special_chars", "Name cannot contain special characters")),

  email: z.string().trim().email(t("validation.invalid_email", "Invalid email address")).toLowerCase(),

  password: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true; // Allow empty if optional (edit mode)
        return passwordRegex.test(val);
      },
      {
        message: t(
          "validation.password_complexity",
          "Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number"
        ),
      },
    ),

  bio: z
    .string()
    .trim()
    .max(500, t("validation.bio_max_length", "Bio must be less than 500 characters"))
    .optional(),

  role: z
    .string()
    .min(1, t("validation.select_role", "Please select a role"))
    .refine(
      (val) => ["admin", "editor", "user"].includes(val),
      t("validation.invalid_role", "Invalid role selected")
    ),

  status: z
    .string()
    .min(1, t("validation.select_status", "Please select a status"))
    .refine(
      (val) => ["active", "inactive", "suspended"].includes(val),
      t("validation.invalid_status", "Invalid status")
    ),

  gender: z
    .string()
    .min(1, t("validation.select_gender", "Please select gender"))
    .refine(
      (val) => ["male", "female", "other", "secret"].includes(val),
      t("validation.invalid_gender", "Invalid gender option")
    ),

  interests: z
    .array(z.string())
    .min(1, t("validation.select_interest", "Please select at least one interest"))
    .max(5, t("validation.max_interests", "You can select up to 5 interests")),

  newsletter: z.boolean(),

  notifications: z.boolean(),

  avatar: z.string().optional(),

  introVideo: z.string().optional(),

  voiceNote: z.string().optional(),

  document: z.string().optional(),
});

export type UserFormSchemaType = z.infer<ReturnType<typeof getUserSchema>>;
