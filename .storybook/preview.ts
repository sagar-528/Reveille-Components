import type { Preview } from '@storybook/react-webpack5';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
      sort: 'requiredFirst',
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    layout: 'centered',
    docs: {
      source: {
        state: 'closed',
      },
      canvas: {
        sourceState: 'hidden',
      },
    },
  },
};

export default preview;