import z from "zod";
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const signUpSchema = z
  .object({
    firstName: z
      .string()
      .nonempty("first name is required.")
      .min(2, "first name must be at least 2 characters")
      .max(50, "first name is too long"),
    middleName: z.string().optional(),
    lastName: z
      .string()
      .nonempty("last name is required.")
      .min(2, "last name must be at least 2 characters")
      .max(50, "last name is too long"),

    email: z
      .string()
      .nonempty("email is required.")
      .email("Invalid email !")
      .regex(
        emailRegex,
        "Email can't contain special symbols except @, ., _, % and -",
      ),
    password: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be contain at least 8 characters")
      .max(50, "Password is too long"),
    confirmPassword: z.string().nonempty("confirm your password !"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password must be match !",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;
