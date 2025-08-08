import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Stack } from './Stack';

const meta: Meta<typeof Stack> = {
  title: 'Components/Layout/Stack',
  component: Stack,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    direction: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'The direction of the stack',
    },
    spacing: {
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large'],
      description: 'The spacing between stack items',
    },
    alignment: {
      control: { type: 'select' },
      options: ['start', 'center', 'end', 'stretch'],
      description: 'The alignment of stack items',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type StackStory = StoryObj<typeof meta>;

export const Default: StackStory = {
  args: {
    direction: 'vertical',
    spacing: 'medium',
    alignment: 'start',
    children: (
      <>
        <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stack Item 1
        </div>
        <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stack Item 2
        </div>
        <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stack Item 3
        </div>
      </>
    ),
  },
};

export const Horizontal: StackStory = {
  args: {
    direction: 'horizontal',
    spacing: 'large',
    alignment: 'center',
    children: (
      <>
        <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6', minWidth: '100px', textAlign: 'center' }}>
          Item 1
        </div>
        <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6', minWidth: '100px', textAlign: 'center' }}>
          Item 2
        </div>
        <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6', minWidth: '100px', textAlign: 'center' }}>
          Item 3
        </div>
      </>
    ),
  },
};

export const Stretched: StackStory = {
  args: {
    direction: 'vertical',
    spacing: 'small',
    alignment: 'stretch',
    children: (
      <>
        <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stretched Item 1
        </div>
        <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stretched Item 2
        </div>
        <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6' }}>
          Stretched Item 3
        </div>
      </>
    ),
  },
}; 