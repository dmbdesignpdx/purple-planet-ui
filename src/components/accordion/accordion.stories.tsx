import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Accordion } from "./accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion.Root,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["collapsible"] },
  },
  argTypes: {
    collapsible: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: "40rem", maxInlineSize: "100vw" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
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

export const Default: Story = {
  args: { defaultValue: [], collapsible: false },

  render: (args) => (
    <Accordion.Root {...args}>
      {items.map((item) => (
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
};

export const OpensOnClick: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: /what is purple planet ui/i,
    });

    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);

    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() =>
      expect(canvas.getByText(/opinionated component library/i)).toBeVisible(),
    );
  },
};

export const ClosesWhenCollapsible: Story = {
  ...Default,
  args: { defaultValue: ["pp-ui"], collapsible: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: /what is purple planet ui/i,
    });

    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);

    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await waitFor(() =>
      expect(
        canvas.getByText(/opinionated component library/i),
      ).not.toBeVisible(),
    );
  },
};

export const StaysOpenWhenNotCollapsible: Story = {
  ...Default,
  args: { defaultValue: ["pp-ui"], collapsible: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: /what is purple planet ui/i,
    });

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

export const KeyboardNavigation: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [first, second] = canvas.getAllByRole("button");

    first.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(second).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  },
};
