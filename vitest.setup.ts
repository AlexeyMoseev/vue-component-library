import { config } from '@vue/test-utils';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

import { customDark } from '~/plugins/vuetify/themes';

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'custom-dark',
    themes: {
      'custom-dark': customDark,
    },
  },
  components,
  directives,
});

config.global.plugins = [vuetify];
