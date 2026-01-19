<script setup lang="ts">
import { studentSchema, type Student } from "../../../shared/schemas";
import create from "./create.vue";
import UpdateStudent from "./update.vue";

const studentDetails = ref<Student[]>([]);
const tableData = ref<Omit<Student, "id" | "createdAt" | "action">>({
  name: "",
  course: "",
  email: "",
  phone: "",
});
const isPostOpen = ref(false);
const isEditOpen = ref(false);
const selectedStudent = ref<Student | null>(null);
// fetch students
const fetchStudents = async () => {
  studentDetails.value = await $fetch("/api/student/rstudent");
};

onMounted(fetchStudents);

const openEditModal = (student: Student) => {
  selectedStudent.value = student;
  isEditOpen.value = true;
};

const deleteStudent = async (id: string) => {
  await $fetch("/api/student/dstudent", {
    method: "DELETE",
    body: { id },
  });
  studentDetails.value = studentDetails.value.filter(
    (student) => student.id !== id,
  );
};
</script>

<template>
  <div class="p-4 sm:p-6">
    <h1 class="text-lg sm:text-xl font-semibold mb-4">
      Student's Details Table
    </h1>

    <div class="overflow-x-auto rounded-lg border border-gray-300">
      <!-- Header -->
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4"
      >
        <h2 class="text-base sm:text-lg font-semibold">Student List</h2>

        <button
          @click="isPostOpen = true"
          class="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>

        <create :isVisible="isPostOpen" @close="isPostOpen = false" />

        <UpdateStudent
          :isVisible="isEditOpen"
          :student="selectedStudent"
          @close="isEditOpen = false"
        />
      </div>

      <!-- Table -->
      <table class="min-w-[900px] w-full border-collapse text-sm">
        <thead class="bg-gray-100">
          <tr>
            <th class="border px-4 py-3 text-left">ID</th>
            <th class="border px-4 py-3 text-left">Name</th>
            <th class="border px-4 py-3 text-left">Course</th>

            <!-- Hide on very small screens -->
            <th class="border px-4 py-3 text-left hidden sm:table-cell">
              Email
            </th>

            <th class="border px-4 py-3 text-left">Phone</th>

            <!-- Hide on mobile -->
            <th class="border px-4 py-3 text-left hidden md:table-cell">
              Created At
            </th>

            <th class="border px-4 py-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(details, i) in studentDetails"
            :key="i"
            class="hover:bg-gray-50 transition"
          >
            <td class="border px-4 py-2">{{ i + 1 }}</td>
            <td class="border px-4 py-2">{{ details.name }}</td>
            <td class="border px-4 py-2">{{ details.course }}</td>

            <td class="border px-4 py-2 hidden sm:table-cell">
              {{ details.email }}
            </td>

            <td class="border px-4 py-2">{{ details.phone }}</td>

            <td class="border px-4 py-2 hidden md:table-cell">
              {{ new Date(details.createdAt).toLocaleDateString() }}
            </td>

            <td class="border px-4 py-2">
              <div class="flex flex-col sm:flex-row gap-2">
                <button
                  @click="openEditModal(details)"
                  class="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  @click="deleteStudent(details.id)"
                  class="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>

          <tr v-if="studentDetails.length === 0">
            <td colspan="7" class="text-center py-6 text-gray-500">
              No student records found
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
