import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Message } from './Message';

const meta: Meta<typeof Message> = {
  title: 'Components/Message',
  component: Message,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'error'],
      description: 'The type of message to display',
    },
    title: {
      control: { type: 'text' },
      description: 'The title of the message',
    },
    onClose: {
      action: 'closed',
      description: 'Optional callback when the close button is clicked',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
    // Exclude children from argTypes to prevent Symbol conversion error
    children: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;
type MessageStory = StoryObj<typeof meta>;

export const Default: MessageStory = {
  args: {
    type: 'info',
    title: 'Information',
    children: 'This is an informational message.',
  },
};

export const Success: MessageStory = {
  args: {
    type: 'success',
    title: 'Success',
    children: 'Your action was completed successfully!',
  },
};

export const Warning: MessageStory = {
  args: {
    type: 'warning',
    title: 'Warning',
    children: 'Please be careful with this action.',
  },
};

export const Error: MessageStory = {
  args: {
    type: 'error',
    title: 'Error',
    children: 'Something went wrong. Please try again.',
  },
};

export const WithoutTitle: MessageStory = {
  args: {
    type: 'info',
    children: 'This message has no title.',
  },
};

export const WithCloseButton: MessageStory = {
  args: {
    type: 'info',
    title: 'Dismissible Message',
    children: 'This message can be closed by clicking the X button.',
    onClose: () => console.log('Message closed'),
  },
}; 