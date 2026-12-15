import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Checkbox } from "./checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox.Root,
  tags: ["autodocs"],
  argTypes: {
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    variant: {
      control: "inline-radio",
      options: ["default", "outline"],
    },
  },
  parameters: {
    controls: { include: ["disabled", "required", "variant"] },
  },
} satisfies Meta<typeof Checkbox.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    disabled: false,
    required: false,
    variant: "default",
  },

  render: (args) => (
    <Checkbox.Root {...args}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Checkbox.CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Default Checkbox</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
};

export const Outlined: Story = {
  args: {
    disabled: false,
    required: false,
  },

  render: (args) => (
    <Checkbox.Root variant="outline" {...args}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Checkbox.CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Outlined Checkbox</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    required: false,
  },

  render: (args) => (
    <Checkbox.Root {...args}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Checkbox.CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Disabled Checkbox</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),

  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox", { name: "Disabled Checkbox" });
    await expect(checkbox).toBeDisabled();
  },
};
