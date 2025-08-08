import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    align: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'The horizontal alignment of the content',
    },
    body: {
      control: { type: 'text' },
      description: 'The body content of the card',
    },
    image: {
      control: { type: 'text' },
      description: 'The URL of the image to display at the top of the card',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type CardStory = StoryObj<typeof meta>;

export const Default: CardStory = {
  args: {
    align: 'center',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
};

export const LeftAligned: CardStory = {
  args: {
    align: 'left',
    body: 'This card content is left-aligned.',
  },
};

export const RightAligned: CardStory = {
  args: {
    align: 'right',
    body: 'This card content is right-aligned.',
  },
};

export const WithImage: CardStory = {
  args: {
    align: 'center',
    body: 'This card has an image at the top.',
    image: 'https://via.placeholder.com/400x200',
  },
};

export const LongContent: CardStory = {
  args: {
    align: 'left',
    body: 'This is a longer piece of content that demonstrates how the card handles multiple lines of text. It should wrap properly and maintain good readability.',
  },
}; 