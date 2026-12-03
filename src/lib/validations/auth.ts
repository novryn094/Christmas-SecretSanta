import { z } from "zod";

const email = z.email("Enter a valid email address").max(254, "That email address is too long");
const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use 72 characters or fewer");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
  remember: z.boolean(),
});

export const signUpSchema = z.object({
  displayName: z.string().trim().min(1, "Enter your name").max(60, "Use 60 characters or fewer"),
  email,
  password: newPassword,
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({ password: newPassword, confirmPassword: z.string() })
  .refine((values) => values.password === values.confirmPassword, {
    message: "The passwords don't match",
    path: ["confirmPassword"],
  });

export const OAUTH_PROVIDERS = ["google", "apple", "azure"] as const;
export const oauthProviderSchema = z.enum(OAUTH_PROVIDERS);

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type OAuthProvider = z.infer<typeof oauthProviderSchema>;
