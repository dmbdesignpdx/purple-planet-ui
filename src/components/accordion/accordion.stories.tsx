import { expect, fn, waitFor } from "storybook/test";
import preview from "#.storybook/preview";
import { Accordion } from "./accordion";

const ITEMS = [
  {
    value: "pp-ui",
    title: "What is Purple Planet UI?",
    content:
      "An opinionated component library for quickly building accessible web apps.",
  },
  {
    value: "getting-started",
    title: "How to get started?",
    content: "Install the package and import the components you need.",
  },
  {
    value: "maintainers",
    title: "Who maintains this project?",
    content: "Purple Planet UI is maintained by Daniel Blake.",
  },
];

const FIRST_TRIGGER = { name: /what is purple planet ui/i };
const FIRST_CONTENT = /opinionated component library/i;

const meta = preview.meta({
  title: "Components/Accordion",
  component: Accordion.Root,
  tags: ["autodocs"],
  args: {
    defaultValue: [],
    collapsible: false,
    onValueChange: fn(),
  },
  argTypes: {
    collapsible: { control: "boolean" },
  },
  parameters: {
    controls: { include: ["collapsible"] },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: "40rem", maxInlineSize: "100vw" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Accordion.Root {...args}>
      {ITEMS.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.ItemTrigger>
            {item.title}
            <Accordion.ItemIndicator aria-hidden>
              <Accordion.ArrowIcon />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>{item.content}</Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
});

/**
 * Stories
 */

export const Default = meta.story();

export const Collapsible = meta.story({
  args: { defaultValue: ["pp-ui"], collapsible: true },
});

export const NotCollapsible = meta.story({
  args: { defaultValue: ["pp-ui"], collapsible: false },
});

/**
 * Tests
 */

Default.test("Opens on click", async ({ args, canvas, userEvent, step }) => {
  const trigger = canvas.getByRole("button", FIRST_TRIGGER);

  await step("Starts closed", async () => {
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  await step("Opens on click", async () => {
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(canvas.getByText(FIRST_CONTENT)).toBeVisible());
    await expect(args.onValueChange).toHaveBeenCalledOnce();
  });
});

Default.test("Keyboard navigation", async ({ canvas, userEvent, step }) => {
  const [first, second] = canvas.getAllByRole("button");

  await step("Move focus with ArrowDown", async () => {
    first.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(second).toHaveFocus();
  });

  await step("Open with Enter", async () => {
    await userEvent.keyboard("{Enter}");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  });
});

Collapsible.test(
  "Closes when collapsible",
  async ({ canvas, userEvent, step }) => {
    const trigger = canvas.getByRole("button", FIRST_TRIGGER);

    await step("Starts open", async () => {
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
    });

    await step("Closes on click", async () => {
      await userEvent.click(trigger);
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await waitFor(() =>
        expect(canvas.getByText(FIRST_CONTENT)).not.toBeVisible(),
      );
    });
  },
);

NotCollapsible.test(
  "Stays open when not collapsible",
  async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", FIRST_TRIGGER);

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
);
