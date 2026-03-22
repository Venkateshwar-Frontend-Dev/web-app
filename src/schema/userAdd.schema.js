import { z } from "zod";

export const userAddSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email"),

  mobile: z
    .string()
    .min(10, "Enter valid number")
    .max(10, "Enter valid number"),

  department: z.string().min(1, "Select department"),

  state: z.string().min(1, "Select state"),
  city: z.string().min(1, "Select city"),

  address: z.string().min(5, "Address required"),

  working: z.enum(["yes", "no"]),
  experience: z.string().optional(),
});