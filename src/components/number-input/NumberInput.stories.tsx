import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Components/Number Input/NumberInput',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicNumberInput: Story = {
  render: () => (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Number Input Components</h1>
      <p>Number input components will be implemented here</p>
      <div style={{ 
        width: '200px', 
        margin: '1rem auto',
        textAlign: 'left'
      }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Amount:
        </label>
        <input 
          type="number" 
          placeholder="Enter number"
          style={{ 
            width: '100%', 
            padding: '0.5rem', 
            border: '1px solid #ced4da',
            borderRadius: '4px',
            fontSize: '1rem'
          }}
        />
      </div>
    </div>
  ),
}; 