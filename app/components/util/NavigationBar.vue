<script setup lang="ts">
import SettingsDropDown from "./SettingDropDown.vue";
import AdminDropDown from "./AdminDropDown.vue";
import type { UserSession } from "~~/shared/UserSession.model";
import { Method } from "#shared/method.model";

const isMenuOpen = useState("isMenuOpen", () => false);

const authStore = useAuthStore();
const { authSession } = toRefs(authStore);

authStore.initialAuthState();

const isAuthenticated = computed(() => authSession.value?.isLoggedIn);
const isAdmin = computed(() => authSession.value?.isAdmin);

const { fetcher } = useApiClient();

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen;
};

const onLogout = async () => {
  await fetcher<UserSession>("/api/auth/logout", Method.POST, {});
  authStore.removeUserSession();
};

const refreshUserToken = async () => {
  const session = await fetcher<UserSession>(
    "/api/auth/refresh",
    Method.POST,
    {},
  );
  authStore.setUserSession(session);
};
</script>

<template>
  <nav class="bg-gray-800 shadow-lg sticky top-0 bg-background z-10">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/" class="text-white text-2xl font-bold">Logo</NuxtLink>
        </div>

        <!-- Desktop Menu -->

        <div class="hidden md:flex md:gap-4 items-center space-x-1">
          <template v-if="isAuthenticated">
            <AdminDropDown v-if="isAdmin" />
            <SettingsDropDown @onRefreshUserToken="refreshUserToken" />
            <button
              @click="onLogout"
              type="button"
              class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300"
            >
              Logout
            </button>
          </template>
          <!--          <a routerLink="/logout" class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300">Logout</a>-->
          <template v-if="!isAuthenticated">
            <NuxtLink
              to="/login"
              class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300"
              >Login</NuxtLink
            >
            <NuxtLink
              to="/signup"
              class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300"
              >Signup</NuxtLink
            >
          </template>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button @click="toggleMenu()" class="mobile-menu-button">
            <svg
              class="w-6 h-6 text-gray-500 hover:text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu (toggled by JavaScript/TypeScript) -->
    <div class="md:hidden" :class="{ hidden: !isMenuOpen, block: isMenuOpen }">
      <NuxtLink
        to="#"
        class="block py-2 px-4 text-sm hover:bg-gray-700 text-white"
        >Home</NuxtLink
      >
      <NuxtLink
        to="#"
        class="block py-2 px-4 text-sm hover:bg-gray-700 text-white"
        >Attendees</NuxtLink
      >
      <NuxtLink
        to="#"
        class="block py-2 px-4 text-sm hover:bg-gray-700 text-white"
        >Events</NuxtLink
      >
      <NuxtLink
        to="#"
        class="block py-2 px-4 text-sm hover:bg-gray-700 text-white"
        >Users</NuxtLink
      >
    </div>
  </nav>
</template>
