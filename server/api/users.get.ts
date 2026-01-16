import { prisma } from "../../db/client";

export default defineEventHandler(async (event) => {
  const users = await prisma.user.findMany();

  console.log("users: ", users);

  return users;
});
