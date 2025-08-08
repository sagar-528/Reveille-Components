import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Display } from './Display';

const meta: Meta<typeof Display> = {
  title: 'Components/Layout/Display',
  component: Display,
  parameters: {
    layout: 'fullscreen',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid', 'inline-grid'],
      description: 'The display variant to apply',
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
type DisplayStory = StoryObj<typeof meta>;

export const Default: DisplayStory = {
  args: {
    variant: 'block',
    children: (
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
        Block Display
      </div>
    ),
  },
};

export const Inline: DisplayStory = {
  args: {
    variant: 'inline',
    children: (
      <span style={{ background: '#e9ecef', padding: '0.5rem', border: '1px solid #dee2e6' }}>
        Inline Display
      </span>
    ),
  },
};

export const Flex: DisplayStory = {
  args: {
    variant: 'flex',
    children: (
      <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6' }}>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Flex Item 1
        </div>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Flex Item 2
        </div>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Flex Item 3
        </div>
      </div>
    ),
  },
};

export const Grid: DisplayStory = {
  args: {
    variant: 'grid',
    children: (
      <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6' }}>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Grid Item 1
        </div>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Grid Item 2
        </div>
        <div style={{ background: '#f8f9fa', padding: '0.5rem', margin: '0.25rem', border: '1px solid #dee2e6' }}>
          Grid Item 3
        </div>
      </div>
    ),
  },
}; 