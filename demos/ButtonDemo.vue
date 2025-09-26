<template>
  <div class="container">
    <v-card>
      <v-card-title>Success theme</v-card-title>
      <v-card-text>
        <ButtonExample
          text="Success"
          :theme="EButtonTheme.SUCCESS"
          @click="handleClick('Success Button')"
        />
      </v-card-text>
    </v-card>

    <v-card>
      <v-card-title>Error theme</v-card-title>
      <v-card-text>
        <ButtonExample
          text="Error"
          :theme="EButtonTheme.ERROR"
          @click="handleClick('Error Button')"
        />
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
import ButtonExample from '~/components/Button/Button.vue';
import { EButtonTheme } from '~/components/Button/models';

const handleClick = (buttonName: string) => {
  console.log(`${buttonName} clicked!`);
};
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  row-gap: 16px;
}
</style>
