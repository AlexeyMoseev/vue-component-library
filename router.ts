import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const demoModules = import.meta.glob('./demos/*.vue');

const routes: RouteRecordRaw[] = Object.keys(demoModules).map(filePath => {
  const componentName = filePath.split('/').pop()?.replace('.vue', '');

  return {
    path: `/demos/${componentName?.toLowerCase()}`,
    name: componentName,
    component: demoModules[filePath],
  };
});

routes.push({
  path: '/',
  redirect: routes[0].path,
});

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
