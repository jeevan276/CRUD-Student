<script setup lang="ts">

 import { loginSchema, type LoginInput } from "../../../shared/schemas";
const initialValues = ref<LoginInput>({
  email: "",
  password: "",
});

const errors = ref<Record <string, string[]>>({});
const successMessage = ref('')
const OnSubmit = async () =>{
  const parsed = loginSchema.safeParse(initialValues.value)
 
  if(!parsed.success){
    errors.value = parsed.error.flatten().fieldErrors;
    return
  }
try{
 await $fetch(`/api/signin`,{
    method:"POST",
   body: parsed.data
  })


    successMessage.value="Login Successfully !"
    console.log(successMessage)
    errors.value={},
    initialValues.value = {
      email: "",
      password: "",
    };
  

}
catch(error){
successMessage.value = "",
errors.value= { form: [error?.data?.message || "Invalid email or password !"] };
console.error(error)
}
}
</script>

<template>
  <div
    class="bg-neutral-100 max-w-screen-sm mx-auto m-10 p-10 space-y-6 shadow-2xl"
  >
    <h1 class="text-center font-semibold">Create a User Account</h1>
    <form @submit.prevent="OnSubmit" class="flex flex-col justify-center gap-5">
      <div class="grid gap-2">
        <label for="email">Email</label>
        <input
        v-model="initialValues.email"
          type="text"
          placeholder="test@email.com"
          class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
        />
         <span v-if="errors.email" class="text-red-500 text-sm">{{
            errors.email[0]
          }}</span>
      </div>
      <div class="grid gap-2">
        <label for="password">Password</label>
        <input
        v-model="initialValues.password"
          type="text"
          placeholder="password"
          class="outline-none px-3 py-1 border border-neutral-200 rounded-md focus:ring-2 focus:ring-green-600"
        />
               <span v-if="errors.password" class="text-red-500 text-sm">{{ errors.password[0] }}</span>
      </div>
            <span v-if="errors.form" class="text-red-500 text-sm">{{ errors.form[0] }}</span>
      <button  class="bg-green-600 px-3 py-2 rounded-xl text-white cursor-pointer ">Sign In</button>
    </Form>
  </div>
</template>
