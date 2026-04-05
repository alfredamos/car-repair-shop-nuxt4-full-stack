<script setup lang="ts">
import type { SignupUser } from "#shared/auth.validation";
import { Method } from "#shared/method.model";

const { fetcher } = useApiClient();

const signupForm = ref<SignupUser>({
  name: "",
  phone: "",
  password: "",
  email: "",
  image: "",
  confirmPassword: "",
  gender: "Male",
});

const submitSignupForm = async (signupUser: SignupUser) => {
  console.log("In signup-page", signupUser);
  await fetcher<ResponseMessage>("/api/auth/signup", Method.POST, signupUser);
  navigateTo("/login");
};

const backToList = () => {
  navigateTo("/");
};
</script>

<template>
  <AuthSignupForm
    v-model:signup-user-form="signupForm"
    @onSubmit="submitSignupForm($event)"
    @onBack="backToList"
  />
</template>
