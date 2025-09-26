# Vue-component-library

**Vue-component-library** — is a UI library based on Vuetify 3 with pre-built components, custom themes, and styles.

## Library customization and development

### Build Setup

```bash
# install dependencies
$ yarn install --frozen-lockfile

# serve with hot reload at localhost:5173
$ yarn dev

# build for production
$ yarn build

# run ESLint to check and correct errors
$ yarn lint

# run unit tests
$ yarn test
```

### Development

For development use [VS Code](https://code.visualstudio.com/).

### Linting

For correct work with linter in project you should:

1. Set up [ESLint extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) in VS Code.
2. Set up [Prettier extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) in VS Code.
3. Add to **setting.json** in your VS Code next fields:

```
"editor.codeActionsOnSave": {
  "source.fixAll.eslint": true
},
"editor.formatOnSave": true,
```

### Important Files

### 1. `App.vue`

Demo file that showcases how the components from the library can be used.

### 2. `index.ts`

Entry point for the library. This file imports and exports all the components for building the library. Make sure to export all components with the "Kit" prefix to maintain consistency and avoid naming conflicts.

### 3. `main.ts`

Configures the application, typically used for initializing plugins and setting up the app environment.

### 4. `style.css`

Contains global styles and custom CSS for the library.

### 5. `router.ts`

Configures the routing for the application. It automatically imports all example components and sets up routes for them.

### 6. `vitest.setup.ts`

Contains the configuration and setup for the Vitest testing environment.

## For projects using the library

### Installation

1. Install Vuetify version 3 or higher:

```bash
 yarn add vuetify@^3.0.0
```

2. Install the component library:

```bash
 yarn add vue-component-library
```

### Setup

1. You have two options:

- Use the pre-configured Vuetify plugin from the library:

```bash
 # main.ts
 import { createApp } from 'vue';
 import App from './App.vue';
 import { vuetify } from 'vue-component-library';

 const app = createApp(App);
 app.use(vuetify); # Use the configured Vuetify from the library
 app.mount('#app');
```

- Or use your config file if you already have vuetify installed (you can take colors, defaults, etc. from the library separately to customize your config)

You will also need to remember to import icons and vuetify styles:

```bash
 import { createVuetify } from 'vuetify';
 import * as components from 'vuetify/components';
 import * as directives from 'vuetify/directives';

 import '@mdi/font/css/materialdesignicons.css';
 import 'vuetify/styles';

 const vuetify = createVuetify({
    components,
    directives,
 });

 export default vuetify;
```

2. Import the custom styles from the library:

```bash
 import 'vue-component-library/dist/style.css';
```

3. Import of required types:

```bash
 import { EButtonTheme } from 'vue-component-library/types/components/Button';
```

### Exporting separate configuration options

The library also allows you to export individual configuration options to integrate with your own Vuetify setup. You can import and use these options separately:

- **Colors**: Import predefined color values from the library.

```bash
import { colors } from 'vue-component-library';
```

- **Variables**: Import customizable variables (e.g., transition durations, spacing values).

```bash
import { variables } from 'vue-component-library';
```

- **Defaults**: Import default component settings like global ripple settings.

```bash
import { defaults } from 'vue-component-library';
```

- **Themes**: Import predefined themes (e.g., customDark).

```bash
import { customDark } from 'vue-component-library';
```

**Usage Example:**

If you prefer to use your own Vuetify configuration but want to integrate parts of the library's settings:

```bash
import { createVuetify } from 'vuetify';
import { colors, variables, defaults, customDark } from 'vue-component-library';

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    themes: {
      custom: {
        ...customDark,
        colors: {
          ...customDark.colors,
          ...colors,
        },
        variables: {
          ...customDark.variables,
          ...variables,
        },
      },
    },
  },
  defaults,
});

export default vuetify;
```

### Components

- [Button component](components/Button/README.md)
