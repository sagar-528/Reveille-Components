import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Components/Layout/Divider',
  component: Divider,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the divider',
    },
    size: {
      control: { type: 'select' },
      options: ['thin', 'medium', 'thick'],
      description: 'The thickness of the divider',
    },
    color: {
      control: { type: 'select' },
      options: ['gray', 'blue', 'green', 'red', 'yellow'],
      description: 'The color of the divider',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type DividerStory = StoryObj<typeof meta>;

export const Default: DividerStory = {
  args: {
    orientation: 'horizontal',
    size: 'thin',
    color: 'gray',
  },
};

export const HorizontalThick: DividerStory = {
  args: {
    orientation: 'horizontal',
    size: 'thick',
    color: 'blue',
  },
};

export const Vertical: DividerStory = {
  args: {
    orientation: 'vertical',
    size: 'medium',
    color: 'green',
  },
  render: (args) => (
    <div style={{ display: 'flex', height: '100px', alignItems: 'center', gap: '1rem' }}>
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
        Content 1
      </div>
      <Divider {...args} />
      <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6' }}>
        Content 2
      </div>
    </div>
  ),
};

export const ColoredDividers: DividerStory = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <h3>Different Colors</h3>
      <div style={{ marginBottom: '1rem' }}>
        <Divider color="gray" />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <Divider color="blue" />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <Divider color="green" />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <Divider color="red" />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <Divider color="yellow" />
      </div>
    </div>
  ),
}; 