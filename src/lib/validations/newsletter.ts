import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address").max(254, "That email address is too long"),
});
