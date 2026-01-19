import { prisma } from "./../../db/client";
import bcrypt from "bcrypt";
import { signUpSchema } from "../../shared/schemas";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    const parsedBody = signUpSchema.safeParse(body);
    if (!parsedBody.success) {
      const flattened = parsedBody.error.flatten();
      throw createError({
        statusCode: 400,
        statusMessage: "Validation Failed !",
        data: flattened.fieldErrors,
      });
    }

    const { firstName, lastName, email, password } = parsedBody.data;
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email is already register",
        data: { email: ["Email is already register."] },
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
      },
    });
    return {
      success: true,
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
      },
    };
  } catch (err: any) {
    console.error("Sign Up Error", err);
    throw createError({
      statusCode: err.statusCode || 500,
      statusMessage: err.statusMessage || "Internal Server Error",
      data: err.data || undefined,
    });
  }
});
