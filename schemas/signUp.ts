import z from "zod";

export const signUpSchema = z.object({
  email: z.email("Please enter a valid email").trim(),
  password: z.string().min(1, "Enter a password."),
  confirmPassword: z.string().min(1, "Confirm your password."),
}).refine((data) => data.password === data.confirmPassword, {
  error: "Passwords don't match.",
  path: ["confirmPassword"],
});

export type SignUpInput = z.infer<typeof signUpSchema>;