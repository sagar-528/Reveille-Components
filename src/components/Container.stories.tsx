import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Container } from './Container';

const meta: Meta<typeof Container> = {
  title: 'Components/Layout/Container',
  component: Container,
  parameters: {
    layout: 'fullscreen',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    maxWidth: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl', '2xl', 'full'],
      description: 'Maximum width of the container',
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large'],
      description: 'Horizontal padding of the container',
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
type ContainerStory = StoryObj<typeof meta>;

export const Default: ContainerStory = {
  args: {
    maxWidth: 'lg',
    padding: 'medium',
    children: (
      <div style={{ background: '#f8f9fa', padding: '2rem', textAlign: 'center', border: '1px solid #dee2e6' }}>
        <h2>Container Component</h2>
        <p>This is a container with configurable max-width and padding</p>
        <p>Use the controls above to see different configurations</p>
      </div>
    ),
  },
};

export const SmallContainer: ContainerStory = {
  args: {
    maxWidth: 'sm',
    padding: 'small',
    children: (
      <div style={{ background: '#e9ecef', padding: '2rem', textAlign: 'center', border: '1px solid #dee2e6' }}>
        <h2>Small Container</h2>
        <p>This is a small container with narrow max-width</p>
      </div>
    ),
  },
};

export const LargeContainer: ContainerStory = {
  args: {
    maxWidth: '2xl',
    padding: 'large',
    children: (
      <div style={{ background: '#dee2e6', padding: '2rem', textAlign: 'center', border: '1px solid #dee2e6' }}>
        <h2>Large Container</h2>
        <p>This is a large container with wide max-width</p>
      </div>
    ),
  },
}; 