import { prisma } from "~~/db/client";

export default defineEventHandler(async (event) => {
  try {
    const students = await prisma.student.findMany({
      orderBy: { createdAt: "asc" },
    });
    return students;
  } catch (err) {
    console.error("Error fetching students:", err);
    throw createError({
      statusCode: 500,
      statusMessage: "Unable to fetch students",
    });
  }
});
