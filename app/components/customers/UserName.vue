<script setup lang="ts">
import { User } from '~~/shared/User';


const props = defineProps<{
  id: string;

}>();

const {data: user} = useFetch(`/api/users/${props.id}`)




</script>

<template>
  <td class="px-2 align-top">{{ user?.name }}</td>
</template>
