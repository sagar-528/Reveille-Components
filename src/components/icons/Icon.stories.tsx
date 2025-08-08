import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Components/Icons/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: { type: 'text' },
      description: 'The name of the icon to display',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'The size of the icon',
    },
    color: {
      control: { type: 'color' },
      description: 'The color of the icon',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type IconStory = StoryObj<typeof meta>;

export const Default: IconStory = {
  args: {
    name: 'star',
    size: 'medium',
    color: '#000000',
  },
};

export const Small: IconStory = {
  args: {
    name: 'heart',
    size: 'small',
    color: '#ff0000',
  },
};

export const Large: IconStory = {
  args: {
    name: 'check',
    size: 'large',
    color: '#00ff00',
  },
};

export const DifferentColors: IconStory = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Icon name="star" color="#ffd700" />
      <Icon name="heart" color="#ff6b6b" />
      <Icon name="check" color="#51cf66" />
      <Icon name="info" color="#339af0" />
      <Icon name="warning" color="#ffd43b" />
    </div>
  ),
}; 