import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Components/Multiselect/Multiselect',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicMultiselect: Story = {
  render: () => (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Multiselect Components</h1>
      <p>Multiselect components will be implemented here</p>
      <div style={{ 
        width: '300px', 
        padding: '1rem', 
        background: '#fff', 
        border: '2px solid #dee2e6',
        borderRadius: '4px',
        margin: '1rem auto',
        textAlign: 'left'
      }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Select Options:
        </label>
        <div style={{ 
          padding: '0.5rem', 
          border: '1px solid #ced4da', 
          borderRadius: '4px',
          minHeight: '100px'
        }}>
          <div style={{ 
            display: 'inline-block',
            padding: '0.25rem 0.5rem', 
            background: '#007bff', 
            color: 'white',
            borderRadius: '4px',
            margin: '0.25rem',
            fontSize: '0.875rem'
          }}>
            Option 1 ✓
          </div>
          <div style={{ 
            display: 'inline-block',
            padding: '0.25rem 0.5rem', 
            background: '#28a745', 
            color: 'white',
            borderRadius: '4px',
            margin: '0.25rem',
            fontSize: '0.875rem'
          }}>
            Option 2 ✓
          </div>
        </div>
      </div>
    </div>
  ),
}; 