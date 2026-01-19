import { z } from "zod";

export const studentSchema = z.object({
  id: z.string().optional(),

  name: z
    .string()
    .nonempty("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),

  course: z.string().nonempty("Course is required"),

  email: z.string().nonempty("Email is required").email("Invalid email"),

  phone: z
    .string()
    .nonempty("Phone is required")
    .min(10, "Phone must be at least 10 digits"),

  createdAt: z.string().optional(),

  action: z.string().optional(),
});

// ✅ Type-safe Student type
export type Student = z.infer<typeof studentSchema>;
