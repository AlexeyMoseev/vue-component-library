## Button

### Props

| Property | Description                  | Value type | Options            | Default value | Required |
| :------- | :--------------------------- | :--------- | :----------------- | :------------ | :------- |
| `text`   | Sets the text of the button  | String     | -                  | -             | yes      |
| `theme`  | Sets the theme of the button | String     | `success`, `error` | -             | yes      |

### Emits

- click: Triggers when the button is pressed.

### Example

    <template>
      <ButtonBase theme="success" text="Click me" @click="handleClick" />
    </template>

    <script setup lang="ts">
    import { ButtonBase } from 'my-component-library';

    const handleClick = () => {
      console.log('Button clicked');
    };
    </script>
