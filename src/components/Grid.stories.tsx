import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Grid, GridItem } from './Grid';

const meta: Meta<typeof Grid> = {
  title: 'Components/Layout/Grid',
  component: Grid,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    cols: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5, 6, 12],
      description: 'Number of columns in the grid',
    },
    gap: {
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large'],
      description: 'Gap between grid items',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type GridStory = StoryObj<typeof meta>;

export const Default: GridStory = {
  args: {
    cols: 3,
    gap: 'medium',
    children: (
      <>
        <GridItem>
          <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
            Grid Item 1
          </div>
        </GridItem>
        <GridItem>
          <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
            Grid Item 2
          </div>
        </GridItem>
        <GridItem>
          <div style={{ background: '#dee2e6', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
            Grid Item 3
          </div>
        </GridItem>
      </>
    ),
  },
};

export const TwoColumns: GridStory = {
  args: {
    cols: 2,
    gap: 'large',
    children: (
      <>
        <GridItem>
          <div style={{ background: '#f8f9fa', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
            Column 1
          </div>
        </GridItem>
        <GridItem>
          <div style={{ background: '#e9ecef', padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
            Column 2
          </div>
        </GridItem>
      </>
    ),
  },
};

export const TwelveColumns: GridStory = {
  args: {
    cols: 12,
    gap: 'small',
    children: (
      <>
        <GridItem span={3}>
          <div style={{ background: '#f8f9fa', padding: '0.5rem', border: '1px solid #dee2e6', textAlign: 'center', fontSize: '0.875rem' }}>
            Span 3
          </div>
        </GridItem>
        <GridItem span={6}>
          <div style={{ background: '#e9ecef', padding: '0.5rem', border: '1px solid #dee2e6', textAlign: 'center', fontSize: '0.875rem' }}>
            Span 6
          </div>
        </GridItem>
        <GridItem span={3}>
          <div style={{ background: '#dee2e6', padding: '0.5rem', border: '1px solid #dee2e6', textAlign: 'center', fontSize: '0.875rem' }}>
            Span 3
          </div>
        </GridItem>
      </>
    ),
  },
}; 