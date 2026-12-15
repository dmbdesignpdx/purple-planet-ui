import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Button, type ButtonProps } from "./button";

const DEFAULT_ARGS = {
  variant: "solid",
  size: "md",
  disabled: false,
  children: "Button",
} satisfies ButtonProps;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: { onClick: fn() },
  parameters: {
    controls: { include: ["variant", "size", "disabled", "children"] },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["solid", "outline", "ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const solid: Story = {
  args: DEFAULT_ARGS,

  render: (args) => <Button type="button" {...args} />,
};

export const outline: Story = {
  args: { ...DEFAULT_ARGS, variant: "outline", children: "Outline" },

  render: (args) => <Button variant="outline" {...args} />,
};

export const ghost: Story = {
  args: { ...DEFAULT_ARGS, variant: "ghost", children: "Ghost" },

  render: (args) => <Button variant="ghost" {...args} />,
};

export const sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const disabled: Story = {
  args: { disabled: true, children: "Button" },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");

    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const clickable: Story = {
  args: { children: "Button" },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button", { name: "Button" });

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const keyboardActivation: Story = {
  args: { children: "Button" },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");

    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
