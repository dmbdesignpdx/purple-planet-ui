import { darker, lighter } from "../../utils/color-mix";
import { defineRecipe } from "../../utils/define-recipe";

const solidHover = darker("colors.primary", 15);
const outlineRest = lighter("colors.primary", 90);
const outlineHover = lighter("colors.primary", 84);
const ghostHover = darker("colors.neutral.100", 3);

export const button = defineRecipe({
  className: "button",
  description: "Styles for the Button component",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minBlockSize: "ui",
    py: "1.25ex",
    px: "2ch",
    rounded: "2xl",
    fontWeight: "semibold",
    letterSpacing: "loose",
    lineHeight: "flat",
    fontFamily: "inter",
    userSelect: "none",
    borderWidth: "2px",
    borderStyle: "solid",
    borderColor: "transparent",
    outline: "none",
    _focusVisible: {
      outline: "3px solid {colors.outline}",
      outlineOffset: "3px",
    },
    _disabled: { opacity: 0.5, cursor: "not-allowed", filter: "grayscale(1)" },
  },
  variants: {
    variant: {
      solid: {
        bg: "primary",
        color: "primary.text",
        _hover: { bg: solidHover },
        _active: {
          bg: solidHover,
          scale: 0.95,
        },
      },
      outline: {
        bg: outlineRest,
        borderColor: "primary",
        borderWidth: "2px",
        color: "primary",
        _hover: { bg: outlineHover },
        _active: {
          bg: outlineHover,
          scale: 0.95,
        },
      },
      ghost: {
        color: "neutral.700",
        _hover: { bg: ghostHover },
        _active: {
          bg: ghostHover,
          scale: 0.95,
        },
      },
    },
    size: {
      sm: { fontSize: "sm" },
      md: { fontSize: "md" },
      lg: { fontSize: "lg" },
    },
  },
  defaultVariants: { variant: "solid", size: "md" },
  staticCss: [{ variant: ["*"], size: ["*"] }],
});
