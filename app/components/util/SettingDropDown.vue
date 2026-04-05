<script setup lang="ts">
import { Method } from "#shared/method.model";
import type { UserSession } from "~~/shared/UserSession.model";

const authStore = useAuthStore();

const email = computed(() => authStore.authSession.email);

const { fetcher } = useApiClient();

const refreshUserToken = async () => {
  const session = await fetcher<UserSession>(
    "/api/auth/refresh",
    Method.POST,
    {},
  );
  authStore.setUserSession(session);
  console.log("In refreshUserToken", session);
  navigateTo("/");
};
</script>

<template>
  <div class="relative group">
    <!-- Dropdown Trigger (e.g., a button or link) -->
    <button
      class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300"
    >
      Settings
    </button>

    <!-- Dropdown Menu (hidden by default) -->
    <div
      class="absolute hidden group-hover:block w-48 bg-white shadow-lg rounded-b border-t-0 z-10"
    >
      <NuxtLink
        to="/change-password"
        class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
        >Change Password</NuxtLink
      >
      <NuxtLink
        to="/edit-profile"
        class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
        >Edit profile</NuxtLink
      >
      <NuxtLink to="/" class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
        >Home</NuxtLink
      >
      <button
        @click="refreshUserToken"
        class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >
        Refresh
      </button>
      <NuxtLink
        :to="`/tickets/get-tickets-by-email/${email}`"
        class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
        >Tickets</NuxtLink
      >
    </div>
  </div>
</template>
