import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';

import { defaults } from '~/plugins/vuetify/defaults';
import { customDark } from '~/plugins/vuetify/themes';

const vuetify = createVuetify({
  ssr: true,
  // to avoid a hydration warning, need to add this line. If the application is not srr, remove this line, and
  // add in nuxt.config ssr:false https://github.com/vuetifyjs/vuetify/issues/19015
  components,
  directives,
  defaults,
  theme: {
    defaultTheme: 'custom-dark',
    themes: {
      'custom-dark': customDark,
    },
  },
});

export default vuetify;
