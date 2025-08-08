import React from 'react';
import './App.css';
import { 
  Layout, 
  Container, 
  Display, 
  Divider, 
  Grid, 
  GridItem, 
  Hidden, 
  Stack, 
  VerticalSpace 
} from './components/Layout';

function App() {
  return (
    <Layout>
      <Container type="standard">
        <VerticalSpace top={4} bottom={4}>
          <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>
            React Layout Component Library
          </h1>
          
          {/* Container Demo */}
          <section>
            <h2>Container Components</h2>
            <Container type="narrow">
              <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '4px' }}>
                <h3>Narrow Container</h3>
                <p>This demonstrates the narrow container with max-width of 800px.</p>
              </div>
            </Container>
          </section>

          <Divider htmlTag="hr" />

          {/* Display Demo */}
          <section>
            <h2>Display Components</h2>
            <Display displayType="flex">
              <div style={{ background: '#e9ecef', padding: '0.5rem', margin: '0.25rem' }}>
                Flex Item 1
              </div>
              <div style={{ background: '#e9ecef', padding: '0.5rem', margin: '0.25rem' }}>
                Flex Item 2
              </div>
              <div style={{ background: '#e9ecef', padding: '0.5rem', margin: '0.25rem' }}>
                Flex Item 3
              </div>
            </Display>
          </section>

          <Divider />

          {/* Grid Demo */}
          <section>
            <h2>Grid Components</h2>
            <Grid rowGap={2}>
              <GridItem span={6}>
                <div style={{ background: '#f8f9fa', padding: '1rem', height: '80px' }}>
                  Grid Item 1 (span 6)
                </div>
              </GridItem>
              <GridItem span={6}>
                <div style={{ background: '#e9ecef', padding: '1rem', height: '80px' }}>
                  Grid Item 2 (span 6)
                </div>
              </GridItem>
              <GridItem span={4}>
                <div style={{ background: '#dee2e6', padding: '1rem', height: '80px' }}>
                  Grid Item 3 (span 4)
                </div>
              </GridItem>
              <GridItem span={4}>
                <div style={{ background: '#ced4da', padding: '1rem', height: '80px' }}>
                  Grid Item 4 (span 4)
                </div>
              </GridItem>
              <GridItem span={4}>
                <div style={{ background: '#adb5bd', padding: '1rem', height: '80px' }}>
                  Grid Item 5 (span 4)
                </div>
              </GridItem>
            </Grid>
          </section>

          <Divider />

          {/* Stack Demo */}
          <section>
            <h2>Stack Components</h2>
            <Stack gap={2} align="center">
              <div style={{ background: '#f8f9fa', padding: '1rem', width: '200px' }}>
                Stack Item 1
              </div>
              <div style={{ background: '#e9ecef', padding: '1rem', width: '200px' }}>
                Stack Item 2
              </div>
              <div style={{ background: '#dee2e6', padding: '1rem', width: '200px' }}>
                Stack Item 3
              </div>
            </Stack>
          </section>

          <Divider />

          {/* Hidden Demo */}
          <section>
            <h2>Hidden Component</h2>
            <p>Content that's always visible</p>
            <Hidden visibleBelow="md">
              <div style={{ background: '#f8f9fa', padding: '1rem', textAlign: 'center' }}>
                This content is hidden below medium breakpoint
              </div>
            </Hidden>
            <p>More content that's always visible</p>
          </section>

          <Divider />

          {/* VerticalSpace Demo */}
          <section>
            <h2>VerticalSpace Component</h2>
            <div style={{ background: '#e9ecef', padding: '1rem' }}>
              Content above
            </div>
            <VerticalSpace top={3} bottom={3}>
              <div style={{ background: '#f8f9fa', padding: '1rem', textAlign: 'center' }}>
                Content with vertical spacing
              </div>
            </VerticalSpace>
            <div style={{ background: '#dee2e6', padding: '1rem' }}>
              Content below
            </div>
          </section>
        </VerticalSpace>
      </Container>
    </Layout>
  );
}

export default App;
