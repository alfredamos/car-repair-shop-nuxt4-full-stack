<script setup lang="ts"></script>

<template>
  <div class="relative group">
    <!-- Dropdown Trigger (e.g., a button or link) -->
    <button
        class="py-4 px-2 text-gray-500 font-semibold hover:text-green-500 transition duration-300"
    >
      Admin
    </button>
    <!--
    export const adminItems = [
      { href: '/customers', label: 'Customers' },
      { href: '/customers/all-active/get-all-active-customers', label: 'Active Customers' },
      { href: '/customers/all-in-active/get-all-in-active-customers', label: 'Inactive Customers' },
      { href: '/users', label: 'Users' },
      { href: '/tickets/completed-tickets', label: 'CompletedTickets' },
      { href: '/tickets/uncompleted-tickets', label: 'InCompletedTickets' },
      { href: '/tickets/by-customer', label: 'TicketsByCustomer' },
      { href: '/tickets', label: 'Tickets' },
    ];
    -->

    <!-- Dropdown Menu (hidden by default) -->
    <div
        class="absolute hidden group-hover:block w-48 bg-white shadow-lg rounded-b border-t-0 z-10"
    >
      <NuxtLink to="/customers" class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >Customers</NuxtLink
      >
      <NuxtLink
          to="/customers/all-active/get-all-active-customers"
          class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >Active Customers</NuxtLink
      >
      <NuxtLink
          to="/customers/all-in-active/get-all-in-active-customers"
          class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >Inactive Customers</NuxtLink
      >
      <NuxtLink to="/tickets" class="block px-4 py-2 text-gray-800 hover:bg-gray-200">Tickets</NuxtLink>
      <NuxtLink
          to="/tickets/completed-tickets"
          class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >Completed Tickets</NuxtLink
      >
      <NuxtLink
          to="/tickets/incomplete-tickets"
          class="block px-4 py-2 text-gray-800 hover:bg-gray-200"
      >Incomplete Tickets</NuxtLink
      >
      <NuxtLink to="/users" class="block px-4 py-2 text-gray-800 hover:bg-gray-200">Users</NuxtLink>
    </div>
  </div>
</template>
