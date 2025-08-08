import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { TextInput } from './TextInput';

const meta: Meta<typeof TextInput> = {
  title: 'Components/TextInput',
  component: TextInput,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: { type: 'text' },
      description: 'The placeholder text for the input',
    },
    value: {
      control: { type: 'text' },
      description: 'The value of the input',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the input is disabled',
    },
    invalid: {
      control: { type: 'boolean' },
      description: 'Whether the input is invalid',
    },
    includeVisibleToggle: {
      control: { type: 'boolean' },
      description: 'Whether to include a button to toggle the input visibility',
    },
    screenReaderText: {
      control: { type: 'text' },
      description: 'The text to include for screen readers',
    },
    onChange: {
      action: 'changed',
      description: 'Callback when the input value changes',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
    // Exclude complex props from controls
    prepend: {
      table: {
        disable: true,
      },
    },
    append: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;
type TextInputStory = StoryObj<typeof meta>;

export const Default: TextInputStory = {
  args: {
    placeholder: 'Enter text...',
    value: '',
  },
};

export const WithValue: TextInputStory = {
  args: {
    placeholder: 'Enter text...',
    value: 'Sample text',
  },
};

export const Disabled: TextInputStory = {
  args: {
    placeholder: 'Disabled input',
    value: 'Cannot edit',
    disabled: true,
  },
};

export const Invalid: TextInputStory = {
  args: {
    placeholder: 'Invalid input',
    value: 'Invalid value',
    invalid: true,
  },
};

export const WithVisibilityToggle: TextInputStory = {
  args: {
    placeholder: 'Enter password...',
    value: 'password123',
    includeVisibleToggle: true,
  },
};

export const WithScreenReaderText: TextInputStory = {
  args: {
    placeholder: 'Enter your name',
    value: '',
    screenReaderText: 'Please enter your full name as it appears on your ID',
  },
};

export const WithPrepend: TextInputStory = {
  render: (args) => (
    <TextInput
      {...args}
      prepend="$"
      placeholder="Enter amount"
    />
  ),
  args: {
    placeholder: 'Enter amount',
    value: '',
  },
};

export const WithAppend: TextInputStory = {
  render: (args) => (
    <TextInput
      {...args}
      append=".com"
      placeholder="Enter domain"
    />
  ),
  args: {
    placeholder: 'Enter domain',
    value: 'example',
  },
}; 