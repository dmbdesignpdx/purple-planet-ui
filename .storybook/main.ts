import { defineMain } from "@storybook/react-vite/node";
export default defineMain({
  stories: ["../src/components/**/*.stories.@(ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-mcp",
    "@storybook/addon-themes",
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
  ],
  framework: "@storybook/react-vite",
  features: {
    experimentalTestSyntax: true,
  },
});