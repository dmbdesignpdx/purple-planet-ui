import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    variant: "solid",
    size: "md",
    disabled: false,
    children: "Button",
    onClick: fn(),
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
  parameters: {
    controls: { include: ["variant", "size", "disabled", "children"] },
  },
});

/**
 * Stories
 */

export const Default = meta.story();

export const Outline = meta.story({
  args: { variant: "outline", children: "Outline" },
});

export const Ghost = meta.story({
  args: { variant: "ghost", children: "Ghost" },
});

export const Sizes = meta.story({
  parameters: { controls: { include: ["variant", "disabled"] } },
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
});

export const Disabled = meta.story({
  args: { disabled: true, children: "Button" },
  tags: ["!autodocs"],
});

export const IconOnly = meta.story({
  args: { children: undefined, "aria-label": "Close" },
  tags: ["!autodocs"],
  render: (args) => <Button {...args}>{null}</Button>,
});

/**
 * Tests
 */

Default.test("Clickable", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Button" }));
  await expect(args.onClick).toHaveBeenCalledOnce();
});

Default.test(
  "Keyboard actionable",
  async ({ args, canvas, userEvent, step }) => {
    const button = canvas.getByRole("button", { name: "Button" });

    await step("Focus with Tab", async () => {
      await userEvent.tab();
      await expect(button).toHaveFocus();
    });

    await step("Activate with Enter", async () => {
      await userEvent.keyboard("{Enter}");
      await expect(args.onClick).toHaveBeenCalledOnce();
    });
  },
);

Disabled.test(
  "Not clickable when disabled",
  async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Button" });

    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
);

IconOnly.test("Icon only", async ({ canvas }) => {
  await expect(
    canvas.getByRole("button", { name: "Close" }),
  ).toBeInTheDocument();
});
