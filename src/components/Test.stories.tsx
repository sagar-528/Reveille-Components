import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Test/Simple',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const SimpleTest: Story = {
  render: () => (
    <div style={{ padding: '2rem', background: '#f0f0f0' }}>
      <h1>Simple Test Component</h1>
      <p>This is a simple test to verify Storybook is working.</p>
    </div>
  ),
}; 