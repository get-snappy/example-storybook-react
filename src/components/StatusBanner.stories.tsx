import type { Meta, StoryObj } from '@storybook/react';
import { StatusBanner } from './StatusBanner';

const meta: Meta<typeof StatusBanner> = {
  title: 'Components/StatusBanner',
  component: StatusBanner,
};

export default meta;
type Story = StoryObj<typeof StatusBanner>;

export const Success: Story = {
  args: {
    tone: 'success',
    title: 'All snapshots approved',
    message: 'Zero visual regressions detected across 14 stories.',
  },
};

export const WarningWithMaskedTimestamp: Story = {
  args: {
    tone: 'warning',
    title: 'Build in progress',
    message: 'Comparing candidate screenshots against main baseline.',
    showTimestamp: true,
  },
  parameters: {
    snappy: {
      mask: ['[data-testid="live-timestamp"]'],
    },
  },
};
