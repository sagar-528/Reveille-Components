import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta = {
  title: 'Components/Interstitial/Interstitial',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicInterstitial: Story = {
  render: () => (
    <div style={{ 
      padding: '4rem', 
      textAlign: 'center',
      background: '#f8f9fa',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1>Interstitial Components</h1>
      <p>Interstitial components will be implemented here</p>
      <div style={{ 
        width: '300px', 
        height: '200px', 
        background: '#fff', 
        border: '2px solid #dee2e6',
        borderRadius: '8px',
        margin: '2rem auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        Interstitial
      </div>
    </div>
  ),
}; 