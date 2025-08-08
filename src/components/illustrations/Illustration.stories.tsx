import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Components/Illustrations/Illustration',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicIllustration: Story = {
  render: () => (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Illustration Components</h1>
      <p>Illustration components will be implemented here</p>
      <div style={{ 
        width: '200px', 
        height: '150px', 
        background: '#f8f9fa', 
        border: '2px solid #dee2e6',
        borderRadius: '8px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        Illustration
      </div>
    </div>
  ),
}; 