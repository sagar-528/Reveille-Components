import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Container, Stack, Grid, GridItem } from './Layout';
import './Layout.css';

const meta: Meta = {
  title: 'Components/Layout/Features',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ResponsiveLayout: Story = {
  render: () => (
    <Container type="standard">
      <Stack gap={4}>
        <h1>Responsive Layout Features</h1>
        <p>Demonstrating responsive layout capabilities</p>
        
        <Grid rowGap={2}>
          <GridItem span={12}>
            <div style={{ background: '#f8f9fa', padding: '2rem', textAlign: 'center' }}>
              <h2>Full Width Header</h2>
              <p>This spans the full width of the container</p>
            </div>
          </GridItem>
          <GridItem span={6}>
            <div style={{ background: '#e9ecef', padding: '1rem' }}>
              <h3>Left Column</h3>
              <p>This takes up half the width</p>
            </div>
          </GridItem>
          <GridItem span={6}>
            <div style={{ background: '#dee2e6', padding: '1rem' }}>
              <h3>Right Column</h3>
              <p>This also takes up half the width</p>
            </div>
          </GridItem>
        </Grid>
      </Stack>
    </Container>
  ),
};

export const StackAlignment: Story = {
  render: () => (
    <Container type="narrow">
      <Stack gap={3}>
        <h1>Stack Alignment Features</h1>
        
        <div>
          <h3>Start Alignment</h3>
          <Stack gap={2} align="start">
            <div style={{ background: '#f8f9fa', padding: '1rem', width: '200px' }}>Item 1</div>
            <div style={{ background: '#e9ecef', padding: '1rem', width: '150px' }}>Item 2</div>
            <div style={{ background: '#dee2e6', padding: '1rem', width: '250px' }}>Item 3</div>
          </Stack>
        </div>
        
        <div>
          <h3>Center Alignment</h3>
          <Stack gap={2} align="center">
            <div style={{ background: '#f8f9fa', padding: '1rem', width: '200px' }}>Item 1</div>
            <div style={{ background: '#e9ecef', padding: '1rem', width: '150px' }}>Item 2</div>
            <div style={{ background: '#dee2e6', padding: '1rem', width: '250px' }}>Item 3</div>
          </Stack>
        </div>
      </Stack>
    </Container>
  ),
}; 