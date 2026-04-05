<script setup lang="ts">
  import type {LoginUser} from "#shared/auth.validation";
  import {Method} from "#shared/method.model";
import type { UserSession } from "~~/shared/UserSession.model";

  const {fetcher} = useApiClient();
  const authStore = useAuthStore();

  const loginForm = ref<LoginUser>({
    email: '',
    password: '',
  });

  const loginSubmitForm = async (loginUser: LoginUser) => {
    console.log("In login-page", loginUser);
    const session = await fetcher<UserSession>('/api/auth/login', Method.POST, loginUser);
    authStore.setUserSession(session);
    console.log("In login-page", session);

    navigateTo('/')

  }

  const backToList = () => {
    navigateTo('/')
  }
</script>

<template>
  <AuthLoginForm
      v-model:loginUser="loginForm"
      @onSubmit="loginSubmitForm( $event)"
      @nBack="backToList"
  />
</template>