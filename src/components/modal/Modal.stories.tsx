import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
      description: 'Whether the modal is open',
    },
    title: {
      control: { type: 'text' },
      description: 'The text of the title in the header',
    },
    subtitle: {
      control: { type: 'text' },
      description: 'The text of the subtitle in the header',
    },
    body: {
      control: { type: 'text' },
      description: 'The content in the body',
    },
    placement: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'The placement of the modal relative to the window',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'The size of the modal',
    },
    excludeDismissButton: {
      control: { type: 'boolean' },
      description: 'Prevent the dismiss button within the header from being rendered',
    },
    clickOutsideToClose: {
      control: { type: 'boolean' },
      description: 'Closes the modal when clicked outside its content',
    },
    pressEscapeToClose: {
      control: { type: 'boolean' },
      description: 'Closes the modal when the escape key is pressed',
    },
    includeHiddenCloseButton: {
      control: { type: 'boolean' },
      description: 'Include a visually hidden button with the content of the modal',
    },
    excludeHeader: {
      control: { type: 'boolean' },
      description: 'Exclude the header from the Modal',
    },
    unpaddedBody: {
      control: { type: 'boolean' },
      description: 'Removes padding from the body',
    },
    onClose: {
      action: 'closed',
      description: 'Callback function to close the modal',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes',
    },
  },
};

export default meta;
type ModalStory = StoryObj<typeof meta>;

export const Default: ModalStory = {
  args: {
    isOpen: true,
    title: 'Title',
    subtitle: 'Subtitle',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    placement: 'center',
    size: 'medium',
    excludeDismissButton: false,
    clickOutsideToClose: true,
    pressEscapeToClose: true,
    includeHiddenCloseButton: false,
    excludeHeader: false,
    unpaddedBody: false,
  },
};

export const Small: ModalStory = {
  args: {
    isOpen: true,
    title: 'Small Modal',
    subtitle: 'This is a small modal',
    body: 'This modal has a smaller size.',
    size: 'small',
  },
};

export const Large: ModalStory = {
  args: {
    isOpen: true,
    title: 'Large Modal',
    subtitle: 'This is a large modal',
    body: 'This modal has a larger size and can accommodate more content.',
    size: 'large',
  },
};

export const LeftPlacement: ModalStory = {
  args: {
    isOpen: true,
    title: 'Left Aligned',
    subtitle: 'Modal positioned to the left',
    body: 'This modal is positioned to the left of the screen.',
    placement: 'left',
  },
};

export const RightPlacement: ModalStory = {
  args: {
    isOpen: true,
    title: 'Right Aligned',
    subtitle: 'Modal positioned to the right',
    body: 'This modal is positioned to the right of the screen.',
    placement: 'right',
  },
};

export const NoDismissButton: ModalStory = {
  args: {
    isOpen: true,
    title: 'No Dismiss Button',
    subtitle: 'This modal has no close button',
    body: 'You cannot close this modal using the X button.',
    excludeDismissButton: true,
  },
};

export const NoHeader: ModalStory = {
  args: {
    isOpen: true,
    body: 'This modal has no header section.',
    excludeHeader: true,
  },
};

export const UnpaddedBody: ModalStory = {
  args: {
    isOpen: true,
    title: 'Unpadded Body',
    subtitle: 'No padding in the body',
    body: 'This modal has no padding in the body section.',
    unpaddedBody: true,
  },
};

export const NoClickOutside: ModalStory = {
  args: {
    isOpen: true,
    title: 'No Click Outside',
    subtitle: 'Cannot close by clicking outside',
    body: 'This modal cannot be closed by clicking outside.',
    clickOutsideToClose: false,
  },
};

export const NoEscapeKey: ModalStory = {
  args: {
    isOpen: true,
    title: 'No Escape Key',
    subtitle: 'Cannot close with Escape key',
    body: 'This modal cannot be closed by pressing the Escape key.',
    pressEscapeToClose: false,
  },
};

export const HiddenCloseButton: ModalStory = {
  args: {
    isOpen: true,
    title: 'Hidden Close Button',
    subtitle: 'Includes hidden accessibility button',
    body: 'This modal includes a visually hidden close button for accessibility.',
    includeHiddenCloseButton: true,
  },
};

export const Closed: ModalStory = {
  args: {
    isOpen: false,
    title: 'Closed Modal',
    body: 'This modal is closed and should not be visible.',
  },
}; 