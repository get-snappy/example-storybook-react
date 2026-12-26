import type { Meta, StoryObj } from '@storybook/react';
import { PricingCard } from './PricingCard';

const meta: Meta<typeof PricingCard> = {
  title: 'Components/PricingCard',
  component: PricingCard,
};

export default meta;
type Story = StoryObj<typeof PricingCard>;

export const Starter: Story = {
  args: {
    tier: 'Starter',
    price: '$29',
    description: 'Essential visual regression testing for small teams.',
    features: ['5,000 snapshots / month', 'Chrome & Firefox', 'GitHub PR checks'],
  },
};

export const ProHighlighted: Story = {
  args: {
    tier: 'Pro',
    price: '$99',
    description: 'Cross-browser coverage and parallel CI sharding.',
    features: ['25,000 snapshots / month', 'Chrome, Firefox & WebKit', 'Flaky diff detection'],
    highlighted: true,
  },
};

export const MobileDark: Story = {
  args: {
    ...ProHighlighted.args,
  },
  parameters: {
    snappy: {
      dimensions: [{ width: 375, height: 812 }],
      dark_mode: true,
      full_page: true,
    },
  },
};

export const SkippedLegacyVariant: Story = {
  args: {
    ...Starter.args,
    tier: 'Legacy',
  },
  parameters: {
    snappy: {
      skip: true,
    },
  },
};
