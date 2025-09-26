<template>
  <v-app>
    <v-app-bar app>
      <v-app-bar-nav-icon @click="isDraw = !isDraw" />
      <v-toolbar-title>Component library</v-toolbar-title>
    </v-app-bar>

    <v-navigation-drawer v-model="isDraw" app>
      <v-list>
        <v-list-item v-for="(item, index) in menuItems" :key="index" :to="item.path" link>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';

const isDraw = ref(false);

const demoModules = import.meta.glob('./demos/*.vue');

const menuItems = computed(() =>
  Object.keys(demoModules).map(filePath => {
    const componentName = filePath.split('/').pop()?.replace('.vue', '');

    return {
      title: componentName,
      path: `/demos/${componentName?.toLowerCase()}`,
    };
  })
);
</script>
