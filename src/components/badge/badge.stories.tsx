import preview from "#.storybook/preview";
import { Badge } from "./badge";

const PURPOSES = ["neutral", "info", "success", "warning", "error"] as const;

const meta = preview.meta({
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { purpose: "neutral", children: "Badge" },
  argTypes: {
    purpose: { control: "select", options: PURPOSES },
    children: { control: "text" },
  },
  parameters: {
    controls: { include: ["purpose", "children"] },
  },
});

export const Default = meta.story();

export const Purposes = meta.story({
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      {PURPOSES.map((purpose) => (
        <Badge key={purpose} purpose={purpose}>
          {purpose}
        </Badge>
      ))}
    </>
  ),
});
