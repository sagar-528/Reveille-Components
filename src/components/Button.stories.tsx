import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    primary: {
      control: { type: 'boolean' },
      description: 'Is this the principal call to action on the page?',
    },
    backgroundColor: {
      control: { type: 'color' },
      description: 'What background color to use',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'How large should the button be?',
    },
    label: {
      control: { type: 'text' },
      description: 'Button contents',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the button is disabled',
    },
    onClick: {
      action: 'clicked',
      description: 'Optional click handler',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type ButtonStory = StoryObj<typeof meta>;

export const Primary: ButtonStory = {
  args: {
    primary: true,
    label: 'Button',
  },
};

export const Secondary: ButtonStory = {
  args: {
    label: 'Button',
  },
};

export const Large: ButtonStory = {
  args: {
    size: 'large',
    label: 'Button',
  },
};

export const Small: ButtonStory = {
  args: {
    size: 'small',
    label: 'Button',
  },
};

export const Disabled: ButtonStory = {
  args: {
    label: 'Disabled Button',
    disabled: true,
  },
};

export const CustomColor: ButtonStory = {
  args: {
    label: 'Custom Color',
    backgroundColor: '#ff6b6b',
  },
};

// ButtonGroup stories
export const ButtonGroup: StoryObj<typeof Button.Group> = {
  render: (args) => <Button.Group {...args} />,
  args: {
    vertical: false,
    align: 'center',
    leftButtons: [
      { label: 'Button 1', primary: true },
      { label: 'Button 2' },
    ],
    rightButtons: [
      { label: 'Button 3' },
      { label: 'Button 4' },
    ],
  },
  argTypes: {
    vertical: {
      control: { type: 'boolean' },
      description: 'Whether the buttons should be stacked vertically at all breakpoints',
    },
    align: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'The alignment of the tertiary buttons when stacked vertically',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
    // Exclude complex props from controls
    leftButtons: {
      table: {
        disable: true,
      },
    },
    rightButtons: {
      table: {
        disable: true,
      },
    },
  },
};

export const ButtonGroupVertical: StoryObj<typeof Button.Group> = {
  render: (args) => <Button.Group {...args} />,
  args: {
    vertical: true,
    align: 'center',
    leftButtons: [
      { label: 'Primary Action', primary: true },
      { label: 'Secondary Action' },
    ],
    rightButtons: [
      { label: 'Tertiary Action' },
      { label: 'Cancel' },
    ],
  },
};

export const ButtonGroupLeftAligned: StoryObj<typeof Button.Group> = {
  render: (args) => <Button.Group {...args} />,
  args: {
    vertical: false,
    align: 'left',
    leftButtons: [
      { label: 'Save', primary: true },
      { label: 'Cancel' },
    ],
    rightButtons: [],
  },
};

export const ButtonGroupRightAligned: StoryObj<typeof Button.Group> = {
  render: (args) => <Button.Group {...args} />,
  args: {
    vertical: false,
    align: 'right',
    leftButtons: [],
    rightButtons: [
      { label: 'Previous' },
      { label: 'Next', primary: true },
    ],
  },
}; 