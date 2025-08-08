import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Container, Stack, Grid, GridItem, Divider, VerticalSpace } from './Layout';
import './Layout.css';

const meta: Meta = {
  title: 'Components/Layout/InContext',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DashboardLayout: Story = {
  render: () => (
    <Container type="standard">
      <Stack gap={4}>
        <div style={{ background: '#f8f9fa', padding: '2rem', textAlign: 'center' }}>
          <h1>Dashboard Layout</h1>
          <p>Real-world example of layout components in context</p>
        </div>
        
        <Grid rowGap={3}>
          <GridItem span={8}>
            <div style={{ background: '#e9ecef', padding: '2rem', height: '300px' }}>
              <h2>Main Content Area</h2>
              <p>This is the primary content area using 8 columns</p>
              <VerticalSpace top={2}>
                <p>Additional content with vertical spacing</p>
              </VerticalSpace>
            </div>
          </GridItem>
          <GridItem span={4}>
            <Stack gap={2}>
              <div style={{ background: '#dee2e6', padding: '1rem', height: '140px' }}>
                <h3>Sidebar Widget 1</h3>
                <p>Quick stats or navigation</p>
              </div>
              <div style={{ background: '#ced4da', padding: '1rem', height: '140px' }}>
                <h3>Sidebar Widget 2</h3>
                <p>Additional information</p>
              </div>
            </Stack>
          </GridItem>
        </Grid>
        
        <Divider htmlTag="hr" />
        
        <Grid rowGap={2}>
          <GridItem span={4}>
            <div style={{ background: '#f8f9fa', padding: '1rem' }}>
              <h3>Footer Section 1</h3>
            </div>
          </GridItem>
          <GridItem span={4}>
            <div style={{ background: '#e9ecef', padding: '1rem' }}>
              <h3>Footer Section 2</h3>
            </div>
          </GridItem>
          <GridItem span={4}>
            <div style={{ background: '#dee2e6', padding: '1rem' }}>
              <h3>Footer Section 3</h3>
            </div>
          </GridItem>
        </Grid>
      </Stack>
    </Container>
  ),
};

export const CardLayout: Story = {
  render: () => (
    <Container type="narrow">
      <Stack gap={3}>
        <h1>Card Layout Example</h1>
        <p>Demonstrating layout components in a card-based design</p>
        
        <Grid rowGap={2}>
          <GridItem span={6}>
            <div style={{ background: '#fff', border: '1px solid #dee2e6', borderRadius: '8px', padding: '1.5rem' }}>
              <h3>Card 1</h3>
              <p>This card demonstrates the grid system with proper spacing.</p>
              <VerticalSpace top={2}>
                <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                  Action Button
                </button>
              </VerticalSpace>
            </div>
          </GridItem>
          <GridItem span={6}>
            <div style={{ background: '#fff', border: '1px solid #dee2e6', borderRadius: '8px', padding: '1.5rem' }}>
              <h3>Card 2</h3>
              <p>Another card showing consistent layout patterns.</p>
              <VerticalSpace top={2}>
                <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                  Success Button
                </button>
              </VerticalSpace>
            </div>
          </GridItem>
        </Grid>
      </Stack>
    </Container>
  ),
}; 