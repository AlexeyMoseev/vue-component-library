<template>
  <v-btn class="btn" :color="props.theme" @click="emit('click')">
    {{ props.text }}
  </v-btn>
</template>

<script lang="ts" setup>
import type { TComponentEmits, TComponentProps } from '~/components/Button/models';

const props = defineProps<TComponentProps>();
const emit = defineEmits<TComponentEmits>();
</script>

<style scoped>
.btn {
  font-weight: 900;
}
</style>
