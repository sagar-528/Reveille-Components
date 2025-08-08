import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Components/Input Chips/InputChip',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicInputChip: Story = {
  render: () => (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Input Chip Components</h1>
      <p>Input chip components will be implemented here</p>
      <div style={{ 
        display: 'inline-block',
        padding: '0.5rem 1rem', 
        background: '#007bff', 
        color: 'white',
        borderRadius: '20px',
        margin: '0.5rem'
      }}>
        Input Chip
      </div>
    </div>
  ),
}; 