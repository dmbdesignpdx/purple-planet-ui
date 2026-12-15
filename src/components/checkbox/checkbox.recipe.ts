import { defineSlotRecipe } from "../../utils/define-recipe";

export const checkbox = defineSlotRecipe({
  className: "checkbox",
  slots: ["root", "control", "label", "check", "indicator", "hidden"],
  description: "Styles for the Checkbox component",
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      verticalAlign: "top",
      gap: "sm",
      position: "relative",

      _disabled: {
        opacity: 0.5,
        filter: "grayscale(1)",
      },
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      width: "20",
      height: "20",
      border: "1px solid",
      borderColor: "surface.text",
      rounded: "sm",
      bg: "transparent",
      color: "surface",

      "& svg": {
        width: "85%",
        height: "85%",
      },

      _groupHover: {
        borderColor: "primary",
      },

      _checked: {
        bg: "primary",
        borderColor: "primary",
      },

      _focusVisible: {
        outline: "3px solid {colors.outline}",
        outlineOffset: "3px",
      },

      _invalid: {
        borderColor: "rose.500",
      },
    },
    label: {
      fontSize: "md",
      fontWeight: "medium",
      lineHeight: "md",
      userSelect: "none",
      color: "surface.text",

      _groupHover: {
        color: "primary",
      },
    },
    indicator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  variants: {
    variant: {
      default: {
        root: {
          px: "sm",
          py: "sm",
        },
      },
      outline: {
        root: {
          border: "1px solid {colors.border}",
          rounded: "lg",
          px: "base",
          py: "base",

          _hover: {
            borderColor: "primary",
          },
        },
      },
    },
  },
  defaultVariants: {
    variant: "default",
  },
  staticCss: [{ variant: ["*"] }],
});
