import preview from "#.storybook/preview";
import type { StoryObj } from "@storybook/react-vite";
import { Card } from "./card";

// A local placeholder keeps the story (and its test run) free of network requests.
const PLACEHOLDER_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="400" height="250" fill="url(#g)"/></svg>',
)}`;

const meta = preview.meta({
  title: "Components/Card",
  component: Card.Root,
  tags: ["autodocs"],
  parameters: {
    controls: { include: [] },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: "24rem", maxInlineSize: "100vw" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <h2>Card Component</h2>
      </Card.Header>
      <Card.Body>
        <img src={PLACEHOLDER_IMAGE} alt="" />
      </Card.Body>
      <Card.Footer>
        <p>Footer for the card.</p>
      </Card.Footer>
    </Card.Root>
  ),
});

export const Default = meta.story();
