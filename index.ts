import { App } from 'vue';
import KitButton from '~/components/Button/Button.vue';

import vuetify from '~/plugins/vuetify';
import { colors } from '~/plugins/vuetify/colors';
import { defaults } from '~/plugins/vuetify/defaults';
import { customDark } from '~/plugins/vuetify/themes';
import { variables } from '~/plugins/vuetify/variables';

import '~/style.css';

export { KitButton };
export { vuetify };

// if you want to customise vuetify in your project using settings from the library
export { colors, defaults, variables, customDark };

export default {
  install(app: App) {
    app.component('KitButton', KitButton);
  },
};
