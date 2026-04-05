<script setup lang="ts">
import type { User } from "#shared/User";


  const props = defineProps<{
    user: User;
    isModalOpen: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'onDeleteUser', id: string): void;
    (e: 'onOpenModal', value: boolean): void;
    (e: 'onCloseModal', value: boolean): void;
  }>();

  const openModal = () => {
     emit('onOpenModal', true)
  }

  const onModalClose = () => {
    emit('onCloseModal', false)
  }

  const deleteUser = () => {
    console.log("At point 1, In user-detail, user : ", props.user?.id)
    emit('onDeleteUser', props.user?.id)
  }


</script>

<template>
  <div class="flex flex-col max-w-sm mx-auto my-auto mt-10 ring-2 ring-gray-300 dark:text-gray-400 dark:ring-gray-600 p-2 rounded-t-md mb-10 shadow-xl">
    <div class="flex flex-col items-center md:flex-row md:justify-between h-20 m-1">
      <div class="relative h-20">
        <img :src="props.user?.image" :alt="props.user?.name" class="h-20 w-20 object-cover rounded-full" sizes="(max-width: 768px) 100vw, 50vw"/>
      </div>

      <p>{{props.user?.name}}</p>
    </div>

    <hr class="h-px my-4 bg-gray-200 border-0"/>
    <div class="w-full">
      <div class="">
        <p class="text-sm mt-2 mb-2 flex items-center justify-between">
          <span>Email</span>
          <span class="text-start">{{props.user?.email}}</span>
        </p>
        <p class="text-sm mt-2 mb-2 flex items-center justify-between">
          <span>Phone</span>
          <span class="text-start">{{props.user?.phone}}</span>
        </p>
        <p class="text-sm mt-2 mb-2 flex items-center justify-between">
          <span>Gender</span>
          <span class="text-start">{{props.user?.gender}}</span>
        </p>
        <p class="text-sm mt-2 mb-2 flex items-center justify-between">
          <span>Role</span>
          <span class="text-start">{{props.user?.role}}</span>
        </p>
      </div>
      <hr class="h-px my-4 bg-gray-200 border-0"/>
      <div class="flex flex-col items-center gap-2 md:flex-row md:justify-between h-full mb-5 mt-5">
        <button class="px-2 py-1 bg-white text-indigo-900 border border-indigo-900 hover:bg-indigo-900 hover:text-white font-bold w-full md:w-1/2 text-center rounded-md">
          <NuxtLink to="/users" >Back</NuxtLink>
        </button>

        <button @click="openModal" class="px-2 py-1 bg-white text-rose-900 border border-rose-900 hover:bg-rose-900 hover:text-white font-bold w-full md:w-1/2 text-center rounded-md">
          Delete
        </button>
      </div>

    </div>
  </div>

  <UtilModalDialog
      :isOpen="isModalOpen"
      :title="'Delete User Confirmation!'"
      @click="onModalClose"
  >
    <!-- Content passed into the modal's ng-content -->
    <p class="text-2xl leading-relaxed text-gray-500 dark:text-gray-400">
      Do you really want to delete {{props.user.name}}?
    </p>
    <button @click="deleteUser" class="mt-4 px-4 py-2 border border-rose-900 bg-rose-900 text-white hover:bg-white hover:text-rose-900 font-bold rounded">
      Confirm
    </button>
  </UtilModalDialog>
</template>

