import { prisma } from "~~/db/client";
import { studentSchema } from "~~/shared/schemas";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsedBody = studentSchema.safeParse(body);

    if (!parsedBody.success) {
      const flattened = parsedBody.error.flatten();
      throw createError({
        statusCode: 400,
        statusMessage: "Validation Error !",
        data: flattened.fieldErrors,
      });
    }

    const { name, course, email, phone } = parsedBody.data;
    const existingUser = await prisma.student.findUnique({ where: { email } });
    if (existingUser) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email is already register",
        data: { email: "Email is already register" },
      });
    }

    const newStudent = await prisma.student.create({
      data: {
        name,
        course,
        email,
        phone,
      },
    });
    return {
      success: true,
      student: {
        id: newStudent.id,
        name: newStudent.name,
        course: newStudent.course,
        email: newStudent.email,
        phone: newStudent.phone,
        createdAt: newStudent.createdAt,
      },
    };
  } catch (err: any) {
    console.error("Student added Error:", err);
    throw createError({
      statusCode: err.statusCode || 500,
      statusMessage: err.statusMessage || "Internal server error !",
      data: err.data || undefined,
    });
  }
});
