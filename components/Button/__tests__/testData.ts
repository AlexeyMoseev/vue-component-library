import type { VueWrapper } from '@vue/test-utils';

import { EButtonTheme } from '~/components/Button/models';

export interface LocalTestContext {
  wrapper: VueWrapper;
}

export const baseProps = { text: 'Click me', theme: EButtonTheme.SUCCESS };
