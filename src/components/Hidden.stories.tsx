import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Hidden } from './Hidden';

const meta: Meta<typeof Hidden> = {
  title: 'Components/Layout/Hidden',
  component: Hidden,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    breakpoint: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl', '2xl'],
      description: 'The breakpoint at which the element becomes visible',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type HiddenStory = StoryObj<typeof meta>;

export const Default: HiddenStory = {
  args: {
    breakpoint: 'md',
    children: (
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
        This content is hidden on small screens and visible on medium screens and up
      </div>
    ),
  },
};

export const LargeBreakpoint: HiddenStory = {
  args: {
    breakpoint: 'lg',
    children: (
      <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
        This content is hidden on small and medium screens, visible on large screens and up
      </div>
    ),
  },
};

export const SmallBreakpoint: HiddenStory = {
  args: {
    breakpoint: 'sm',
    children: (
      <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
        This content is visible on small screens and up
      </div>
    ),
  },
}; 