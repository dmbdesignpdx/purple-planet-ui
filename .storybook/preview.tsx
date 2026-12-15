import { definePreview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import type { Decorator, ReactRenderer } from "@storybook/react-vite";
import { useEffect } from "react";
import { css } from "../styled-system/css";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import "../src/global.css";

const canvasClass = css({ bg: "background", color: "background.text" });

const withCanvasTokens: Decorator = (Story) => {
  useEffect(() => {
    const classes = canvasClass.split(" ");
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, []);
  return <Story />;
};

export default definePreview({
  parameters: {
    layout: "centered",
    a11y: { test: "error" },
  },
  decorators: [
    withCanvasTokens,
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: "",
        dark: "dark",
      },
      defaultTheme: "light",
    }),
  ],
  addons: [addonDocs(), addonA11y()],
});
