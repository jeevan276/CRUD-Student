<script setup lang="ts">
import { X } from "lucide-vue-next";
import { studentSchema, type Student } from "../../../shared/schemas";
import { ref, watch } from "vue";

// Form state
const initialValues = ref<Student>({
  id: "",
  name: "",
  course: "",
  email: "",
  phone: "",
});
const errors = ref<Record<string, string[]>>({});
const successMessage = ref("");

// Props & emits
const props = defineProps<{ isVisible: boolean; student: Student }>();
const emit = defineEmits<{
  (e: "close"): void;
  (e: "updated", student: Student): void;
}>();

// Prefill form when modal opens
watch(
  () => props.student,
  (newVal) => {
    if (newVal) {
      initialValues.value = { ...newVal };
    }
  },
  { immediate: true },
);

// Submit handler
const OnSubmit = async () => {
  const parsed = studentSchema.safeParse(initialValues.value);
  if (!parsed.success) {
    errors.value = parsed.error.flatten().fieldErrors;
    successMessage.value = "";
    return;
  }

  try {
    const updatedStudent = await $fetch<Student>("/api/student/ustudent", {
      method: "PUT",
      body: parsed.data, // includes id from initialValues
    });

    emit("updated", updatedStudent); // update table in parent
    emit("close");
    successMessage.value = "Student updated successfully!";
    alert(successMessage.value);
  } catch (err) {
    successMessage.value = "";
    errors.value = { form: ["Something went wrong!"] };
    console.error("Update error:", err);
  }
};
</script>

<template>
  <div
    v-if="props.isVisible"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
  >
    <div
      class="relative w-full max-w-screen-sm bg-white p-6 rounded-lg shadow-2xl"
    >
      <!-- Close button -->
      <button
        @click="emit('close')"
        class="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
      >
        <X />
      </button>

      <h1 class="text-xl text-center font-semibold mb-6">
        Edit Student Details
      </h1>

      <form @submit.prevent="OnSubmit" class="grid gap-5">
        <div>
          <label class="block text-sm font-medium mb-1">Name</label>
          <input
            v-model="initialValues.name"
            type="text"
            placeholder="Adam Smith"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
          <span v-if="errors.name" class="text-sm text-red-500">{{
            errors.name[0]
          }}</span>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Course</label>
          <input
            v-model="initialValues.course"
            type="text"
            placeholder="Web, DSA, Java, Python"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
          <span v-if="errors.course" class="text-sm text-red-500">{{
            errors.course[0]
          }}</span>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input
            v-model="initialValues.email"
            type="email"
            placeholder="adam@gmail.com"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
          <span v-if="errors.email" class="text-sm text-red-500">{{
            errors.email[0]
          }}</span>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Phone</label>
          <input
            v-model="initialValues.phone"
            type="tel"
            placeholder="9800000000"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
          <span v-if="errors.phone" class="text-sm text-red-500">{{
            errors.phone[0]
          }}</span>
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Save
        </button>
      </form>
    </div>
  </div>
</template>
