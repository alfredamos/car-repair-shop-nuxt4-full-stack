<script setup lang="ts">
  import {Method} from "#shared/method.model";
  import type {ChangeUserRole} from "#shared/auth.validation"
import type { User } from "~~/shared/User";

  definePageMeta({
    middleware: 'admin-authorization'
  });

  const {data: users, refresh} = await useFetch<User[]>("/api/users");
  const {fetcher} = useApiClient();

  const changeUserRole = async (user: User) => {
  console.log("At point 2, in user-list-page, user : ", user)
  const changeUserRole: ChangeUserRole = {email: user.email}
  await fetcher<ResponseMessage>("/api/auth/change-role", Method.PATCH, changeUserRole);
  await refresh();
}

</script>

<template>
  <UsersTable :users="users || []"
       @onChangeRole="changeUserRole($event)"
  />
</template>

<style scoped>

</style>