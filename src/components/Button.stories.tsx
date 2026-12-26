import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Deploy Snapshot',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Compare Diff',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Delete Baseline',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: 'Uploading...',
  },
};
