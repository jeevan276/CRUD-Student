import { prisma } from "~~/db/client";
import { studentSchema } from "~~/shared/schemas";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsed = studentSchema.safeParse(body);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      throw createError({
        statusCode: 400,
        statusMessage: "Validation Error !",

        data: errors,
      });
    }
    const { id, name, course, email, phone } = parsed.data as any;

    const updateStudent = await prisma.student.update({
      where: { id },
      data: { name, course, email, phone },
    });
    return {
      success: true,
      student: updateStudent,
    };
  } catch (error: any) {
    console.error("Updated student error:", error);
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "Internal server error !",
    });
  }
});
