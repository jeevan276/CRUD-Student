import { prisma } from "~~/db/client";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody<{ id: string }>(event);
    if (!body?.id) {
      throw createError({
        statusCode: 400,
        statusMessage: "Student Id is required",
      });
    }

    const deleteStudent = await prisma.student.delete({
      where: { id: body.id },
    });
    return {
      success: true,
      student: deleteStudent,
    };
  } catch (err: any) {
    console.error("Deletion error:", err);
    throw createError({
      statusCode: err.statusCode || 500,
      statusMessage: err.statusMessage || "Internal Server Error !",
    });
  }
});
