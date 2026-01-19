<script setup lang="ts">
import { EyeOff, Eye } from "lucide-vue-next";
import { signUpSchema, type SignUpInput } from "../../../shared/schemas";
const initialValues = ref<Partial<SignUpInput>>({
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const errors = ref<Record<string, string[]>>({});

const successMessage = ref("");

const OnSubmit = async () => {
  const parsed = signUpSchema.safeParse(initialValues.value);

  if (!parsed.success) {
    errors.value = parsed.error.flatten().fieldErrors;
    successMessage.value = "";
    return;
  }

  try {
    await $fetch("/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
    });

    successMessage.value = "Sign Up Successfully !";
    errors.value = {};
    initialValues.value = {
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    console.log(initialValues);
  } catch (error) {
    successMessage.value = "";
    errors.value = { form: ["Something went wrong !"] };
    console.error(error);
  }
};

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const agreeTerms = ref(false);
</script>

<template>
  <div
    class="bg-neutral-100 max-w-screen-sm mx-auto m-10 p-10 space-y-6 shadow-2xl"
  >
    <h1 class="text-center font-semibold">Create a User Account</h1>
    <form @submit.prevent="OnSubmit" class="flex flex-col justify-center gap-5">
      <section class="grid grid-cols-2 gap-5">
        <div class="grid">
          <label for="firstName">First Name</label>
          <input
            v-model="initialValues.firstName"
            type="text"
            id="firstName"
            placeholder="Yuki"
            class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
          />
          <span v-if="errors.firstName" class="text-red-500 text-sm">{{
            errors.firstName[0]
          }}</span>
        </div>

        <div class="grid">
          <label for="lastName">Middle Name</label>
          <input
            v-model="initialValues.middleName"
            type="text"
            id="middleName"
            placeholder="optional"
            class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
          />
          <span v-if="errors.middleName" class="text-red-500 text-sm">{{
            errors.middleName[0]
          }}</span>
        </div>

        <div class="grid">
          <label for="lastName">Last Name</label>
          <input
            v-model="initialValues.lastName"
            type="text"
            id="lastName"
            placeholder="Ishikawa"
            class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
          />
          <span v-if="errors.lastName" class="text-red-500 text-sm">{{
            errors.lastName[0]
          }}</span>
        </div>
      </section>

      <div class="grid">
        <label for="email">Email</label>
        <input
          v-model="initialValues.email"
          type="email"
          placeholder="yuki@gmail.com"
          name="email"
          id="email"
          class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
        />
        <span v-if="errors.email" class="text-red-500 text-sm">{{
          errors.email[0]
        }}</span>
      </div>

      <div class="grid relative">
        <label for="password">Password</label>
        <input
          v-model="initialValues.password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Create a strong password"
          name="password"
          id="password"
          class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
        />
        <button
          type="button"
          @click="showPassword = !showPassword"
          class="absolute right-2 bottom-0 -translate-y-1/2"
        >
          <component
            :is="showPassword ? EyeOff : Eye"
            class="w-5 h-5 text-gray-400"
          />
        </button>
        <span v-if="errors.password" class="text-red-500 text-sm">{{
          errors.password[0]
        }}</span>
      </div>

      <div class="grid relative">
        <label for="confirmPassword">Confirm Password</label>
        <input
          v-model="initialValues.confirmPassword"
          :type="showConfirmPassword ? 'text' : 'password'"
          placeholder="Confirm your password"
          name="confirmPassword"
          id="confirmPassword"
          class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
        />
        <button
          type="button"
          @click="showConfirmPassword = !showConfirmPassword"
          class="absolute right-2 bottom-0 -translate-y-1/2"
        >
          <component
            :is="showConfirmPassword ? EyeOff : Eye"
            class="w-5 h-5 text-gray-400"
          />
        </button>
        <span v-if="errors.confirmPassword" class="text-red-500 text-sm">{{
          errors.confirmPassword[0]
        }}</span>
      </div>

      <label>
        <input v-model="agreeTerms" type="checkbox" class="cursor-pointer" />
        I agree to the
        <NuxtLink to="/terms" target="_blank">Terms of Service</NuxtLink>
        and
        <NuxtLink to="/privacy" target="_blank">Privacy Policy</NuxtLink>
      </label>

      <button
        type="submit"
        class="bg-green-600 px-3 py-2 rounded-xl text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="!agreeTerms"
      >
        Sign Up
      </button>
      <p class="text-sm text-center">
        Already have an account?
        <NuxtLink to="/login" class="text-green-600 font-medium">
          Sign in
        </NuxtLink>
      </p>
    </form>
  </div>
</template>
