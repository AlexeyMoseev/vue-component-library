import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it } from 'vitest';

import { baseProps, type LocalTestContext } from '~/components/Button/__tests__/testData';
import Button from '~/components/Button/Button.vue';

describe('ButtonBase', () => {
  beforeEach<LocalTestContext>(context => {
    context.wrapper = mount(Button, {
      props: baseProps,
      global: { components: { Button } },
    });
  });

  it<LocalTestContext>('renders properly', ({ wrapper }) => {
    expect(wrapper.vm).toBeTruthy();
  });

  it<LocalTestContext>('has text from props', ({ wrapper }) => {
    expect(wrapper.text()).toContain(baseProps.text);
  });
});
