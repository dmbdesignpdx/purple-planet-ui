import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["purpose"] },
  },
  argTypes: {
    purpose: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "error"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const neutral: Story = {
  args: {
    purpose: "neutral",
  },

  render: (args) => <Badge {...args}>Neutral</Badge>,
};

export const info: Story = {
  args: {
    purpose: "info",
  },

  render: (args) => <Badge {...args}>Info</Badge>,
};

export const success: Story = {
  args: {
    purpose: "success",
  },

  render: (args) => <Badge {...args}>Success</Badge>,
};

export const warning: Story = {
  args: {
    purpose: "warning",
  },

  render: (args) => <Badge {...args}>Warning</Badge>,
};

export const error: Story = {
  args: {
    purpose: "error",
  },

  render: (args) => <Badge {...args}>Error</Badge>,
};
