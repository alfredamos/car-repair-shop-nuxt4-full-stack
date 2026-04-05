<script setup lang="ts">
import type { ChangeUserPassword } from "#shared/auth.validation";
import { Method } from "#shared/method.model";

definePageMeta({
  middleware: "authentication",
});

const { data: user } = await useFetch("/api/auth/me");
const { fetcher } = useApiClient();

const changeUserPasswordForm = ref<ChangeUserPassword>({
  email: user?.value?.email || "",
  password: "",
  newPassword: "",
  confirmPassword: "",
});

const submitChangePassword = async (changeUserPassword: ChangeUserPassword) => {
  await fetcher<ResponseMessage>(
    "/api/auth/change-password",
    Method.PATCH,
    changeUserPassword,
  );
  navigateTo("/");
};

const backToList = () => {
  navigateTo("/");
};
</script>

<template>
  <AuthChangePasswordForm
    v-model:change-user-password-form="changeUserPasswordForm"
    @onSubmit="submitChangePassword"
    @onBack="backToList"
  />
</template>
