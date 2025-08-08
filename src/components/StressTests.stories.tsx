import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Container, Stack, Grid, GridItem, Display, Hidden } from './Layout';
import './Layout.css';

const meta: Meta = {
  title: 'Components/Layout/StressTests',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ManyGridItems: Story = {
  render: () => (
    <Container type="standard">
      <h1>Stress Test: Many Grid Items</h1>
      <p>Testing performance with many grid items</p>
      
      <Grid rowGap={1}>
        {Array.from({ length: 24 }, (_, i) => (
          <GridItem key={i} span={i % 4 === 0 ? 12 : i % 2 === 0 ? 6 : 4}>
            <div style={{ 
              background: `hsl(${i * 15}, 70%, 90%)`, 
              padding: '1rem', 
              height: '80px',
              border: '1px solid #dee2e6'
            }}>
              Grid Item {i + 1} (span: {i % 4 === 0 ? 12 : i % 2 === 0 ? 6 : 4})
            </div>
          </GridItem>
        ))}
      </Grid>
    </Container>
  ),
};

export const DeepNesting: Story = {
  render: () => (
    <Container type="fluid">
      <Stack gap={2}>
        <h1>Stress Test: Deep Nesting</h1>
        <p>Testing deeply nested layout components</p>
        
        <Grid rowGap={2}>
          <GridItem span={6}>
            <Stack gap={1}>
              <div style={{ background: '#f8f9fa', padding: '1rem' }}>
                <h3>Level 1</h3>
                <Grid rowGap={1}>
                  <GridItem span={6}>
                    <Stack gap={1}>
                      <div style={{ background: '#e9ecef', padding: '0.5rem' }}>
                        <h4>Level 2</h4>
                        <Grid rowGap={1}>
                          <GridItem span={12}>
                            <div style={{ background: '#dee2e6', padding: '0.5rem' }}>
                              <h5>Level 3</h5>
                              <p>Deeply nested content</p>
                            </div>
                          </GridItem>
                        </Grid>
                      </div>
                    </Stack>
                  </GridItem>
                  <GridItem span={6}>
                    <div style={{ background: '#ced4da', padding: '0.5rem' }}>
                      <h4>Level 2 - Right</h4>
                      <p>Another nested section</p>
                    </div>
                  </GridItem>
                </Grid>
              </div>
            </Stack>
          </GridItem>
          <GridItem span={6}>
            <div style={{ background: '#f8f9fa', padding: '1rem' }}>
              <h3>Level 1 - Right</h3>
              <Stack gap={1}>
                <div style={{ background: '#e9ecef', padding: '0.5rem' }}>
                  <h4>Nested Stack</h4>
                  <p>Testing stack within grid</p>
                </div>
                <div style={{ background: '#dee2e6', padding: '0.5rem' }}>
                  <h4>Another Nested Item</h4>
                  <p>More nested content</p>
                </div>
              </Stack>
            </div>
          </GridItem>
        </Grid>
      </Stack>
    </Container>
  ),
};

export const DisplayStressTest: Story = {
  render: () => (
    <Container type="standard">
      <h1>Stress Test: Display Properties</h1>
      <p>Testing various display properties</p>
      
      <Stack gap={2}>
        <Display displayType="flex">
          <div style={{ background: '#f8f9fa', padding: '1rem', margin: '0.25rem' }}>Flex Item 1</div>
          <div style={{ background: '#e9ecef', padding: '1rem', margin: '0.25rem' }}>Flex Item 2</div>
          <div style={{ background: '#dee2e6', padding: '1rem', margin: '0.25rem' }}>Flex Item 3</div>
        </Display>
        
        <Display displayType="grid">
          <div style={{ background: '#f8f9fa', padding: '1rem' }}>Grid Item 1</div>
          <div style={{ background: '#e9ecef', padding: '1rem' }}>Grid Item 2</div>
          <div style={{ background: '#dee2e6', padding: '1rem' }}>Grid Item 3</div>
        </Display>
        
        <Display displayType="block">
          <div style={{ background: '#f8f9fa', padding: '1rem', margin: '0.5rem 0' }}>Block Element 1</div>
          <div style={{ background: '#e9ecef', padding: '1rem', margin: '0.5rem 0' }}>Block Element 2</div>
        </Display>
      </Stack>
    </Container>
  ),
}; 