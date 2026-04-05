<script setup lang="ts">
import {Gender} from "~/generated/prisma/enums";
import type {EditUserProfile} from "#shared/auth.validation";
import {Method} from "#shared/method.model";

definePageMeta({
  middleware: 'authentication'
});

const {fetcher} = useApiClient();
  const {data: user} = await useFetch('/api/auth/me');

  const editUserProfileForm = ref<EditUserProfile>({
    name: user?.value?.name || '',
    email: user?.value?.email || '',
    phone: user?.value?.phone || '',
    password: "",
    image: user?.value?.image || '',
    gender: user?.value?.gender || Gender.Male,
  });

  const submitEditForm = async (editUserProfile: EditUserProfile) => {
    console.log("In edit-profile-page, editUserProfile", editUserProfile);
    await fetcher<ResponseMessage>("/api/auth/edit-profile", Method.PATCH, editUserProfile);
    navigateTo('/')
  }

  const backToList = () => {
    navigateTo('/')
  }

</script>

<template>
  <AuthEditProfileForm
      v-model:edit-user-profile-form="editUserProfileForm"
      @onSubmit="submitEditForm($event)"
      @onBack="backToList"
  />
</template>
