import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'The label for the radio button',
    },
    sublabel: {
      control: { type: 'text' },
      description: 'The sublabel for the radio button',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the radio button is disabled',
    },
    expressive: {
      control: { type: 'boolean' },
      description: 'Whether the radio button should be expressive',
    },
    checked: {
      control: { type: 'boolean' },
      description: 'Whether the radio button is checked',
    },
    onChange: {
      action: 'changed',
      description: 'Callback when the radio button is changed',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type RadioStory = StoryObj<typeof meta>;

export const Default: RadioStory = {
  args: {
    label: 'Label',
    checked: false,
  },
};

export const Checked: RadioStory = {
  args: {
    label: 'Selected Option',
    checked: true,
  },
};

export const WithSublabel: RadioStory = {
  args: {
    label: 'Main Label',
    sublabel: 'This is additional information about this option',
    checked: false,
  },
};

export const Disabled: RadioStory = {
  args: {
    label: 'Disabled Option',
    disabled: true,
    checked: false,
  },
};

export const Expressive: RadioStory = {
  args: {
    label: 'Expressive Option',
    expressive: true,
    checked: false,
  },
};

export const ExpressiveChecked: RadioStory = {
  args: {
    label: 'Expressive Selected',
    expressive: true,
    checked: true,
  },
}; 