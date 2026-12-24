import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";
import { Checkbox } from "./checkbox";

const meta = preview.meta({
  title: "Components/Checkbox",
  component: Checkbox.Root,
  tags: ["autodocs"],
  args: {
    variant: "default",
    disabled: false,
    required: false,
    onCheckedChange: fn(),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "outline"],
    },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    controls: { include: ["variant", "disabled", "required"] },
  },
  render: (args) => (
    <Checkbox.Root {...args}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Checkbox.CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Checkbox</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
});

/**
 * Stories
 */

export const Default = meta.story();

export const Outline = meta.story({
  args: { variant: "outline" },
});

export const Disabled = meta.story({
  args: { disabled: true },
  tags: ["!autodocs"],
});

/**
 * Tests
 */

Default.test("Toggles on click", async ({ args, canvas, userEvent, step }) => {
  const checkbox = canvas.getByRole("checkbox", { name: "Checkbox" });

  await step("Check", async () => {
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(checkbox).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ checked: true }),
    );
  });

  await step("Uncheck", async () => {
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(checkbox).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ checked: false }),
    );
  });
});

Default.test("Keyboard can toggle", async ({ canvas, userEvent, step }) => {
  const checkbox = canvas.getByRole("checkbox", { name: "Checkbox" });

  await step("Focus with Tab", async () => {
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();
  });

  await step("Toggle with Space", async () => {
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
  });
});

Disabled.test(
  "Can not be clicked when disabled",
  async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Checkbox" });

    await expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
);
