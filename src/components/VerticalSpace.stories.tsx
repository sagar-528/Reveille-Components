import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { VerticalSpace } from './VerticalSpace';

const meta: Meta<typeof VerticalSpace> = {
  title: 'Components/Layout/VerticalSpace',
  component: VerticalSpace,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: 'The size of the vertical space',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type VerticalSpaceStory = StoryObj<typeof meta>;

export const Default: VerticalSpaceStory = {
  args: {
    size: 'md',
  },
};

export const Small: VerticalSpaceStory = {
  args: {
    size: 'sm',
  },
};

export const Large: VerticalSpaceStory = {
  args: {
    size: 'lg',
  },
};

export const AllSizes: VerticalSpaceStory = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <h3>Vertical Space Sizes</h3>
      
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
        Content above
      </div>
      <VerticalSpace size="xs" />
      <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6' }}>
        Extra Small Space
      </div>
      
      <VerticalSpace size="sm" />
      <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6' }}>
        Small Space
      </div>
      
      <VerticalSpace size="md" />
      <div style={{ background: '#ced4da', padding: '1rem', border: '1px solid #dee2e6' }}>
        Medium Space
      </div>
      
      <VerticalSpace size="lg" />
      <div style={{ background: '#adb5bd', padding: '1rem', border: '1px solid #dee2e6' }}>
        Large Space
      </div>
      
      <VerticalSpace size="xl" />
      <div style={{ background: '#6c757d', padding: '1rem', border: '1px solid #dee2e6', color: 'white' }}>
        Extra Large Space
      </div>
      
      <VerticalSpace size="2xl" />
      <div style={{ background: '#495057', padding: '1rem', border: '1px solid #dee2e6', color: 'white' }}>
        Double Extra Large Space
      </div>
      
      <VerticalSpace size="md" />
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
        Content below
      </div>
    </div>
  ),
}; 