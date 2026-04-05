<script setup lang="ts">
  import {Method} from "#shared/method.model";
  import type {User} from "#shared/User";


  definePageMeta({
    middleware: 'authentication'
  });

  const id = useRoute()?.params?.id;

  const userStore = useUserStore();
  const {fetcher} = useApiClient()

  const isModalOpen = ref<boolean>(false)

  const {data: user} = await useFetch<User>(`/api/users/${id}`)

  const openModal = (value: boolean) => {
    isModalOpen.value = value;
  }

  const closeModal = (value: boolean) => {
    isModalOpen.value = value;
  }

  const deleteUser = async (id: string) => {
     const userResp = await fetcher<User>(`/api/users/${id}`, Method.DELETE, {});
     userStore.updateUsersAfterDelete(userResp);

     navigateTo("/users")
  }

</script>

<template>
 <UsersDetail
     :user="user!"
     :isModalOpen="isModalOpen"
     @onCloseModal="closeModal($event)"
     @onDeleteUser="deleteUser($event)"
     @onOpenModal="openModal($event)"
 />

</template>