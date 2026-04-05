<script setup lang="ts">
import type { CustomerEdit } from '~~/shared/customer.validation';
import type { TicketEdit } from '~~/shared/ticket.validation';



 const props = defineProps<{
   ticket: TicketEdit
 }>()

 const {data: customer} = useFetch<CustomerEdit>(`/api/customers/${props.ticket.customerId}`)
  
</script>

<template>
  <td class="px-2 align-top">{{ customer?.name }}</td>
</template>
