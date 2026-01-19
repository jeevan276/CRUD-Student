import bcrypt from "bcrypt";
import { prisma } from "~~/db/client";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  if (!body.email || !body.password) {
    throw createError({
      statusCode: 401,
      statusMessage: "Email and password is required !",
    });
  }
  const user = await prisma.user.findUnique({ where: { email: body.email } });
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid email or password",
    });
  }
  const validPassword = await bcrypt.compare(body.password, user.password);
  if (!validPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid email or password",
    });
  }
  return {
    message: "Login Successfully !",
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    },
  };
});
